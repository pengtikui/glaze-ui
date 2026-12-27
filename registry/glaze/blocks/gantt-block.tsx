import * as React from 'react'
import {
  addDays,
  addMonths,
  addQuarters,
  addWeeks,
  addYears,
  differenceInCalendarDays,
  format,
  startOfDay,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  startOfYear,
} from 'date-fns'
import { zhCN } from 'date-fns/locale'
import {
  ArrowCounterClockwiseIcon,
  ArrowLineRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CheckIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button, ButtonGroup } from '@/components/ui/button'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'
import { Popover, PopoverContent, PopoverHeader, PopoverTitle } from '@/components/ui/popover'
import { ScrubSlider, ScrubSliderInput, ScrubSliderLabel } from '@/components/ui/scrub-slider'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface GanttTask {
  /** Unique task ID */
  id: string
  /** Task name */
  name: string
  /** First day */
  start: Date
  /** Last day, included */
  end: Date
  /** Completion, 0–100 */
  progress?: number
  /** A milestone is a single day drawn as a diamond */
  type?: 'task' | 'milestone'
  /** ID of the group the task belongs to; a group takes its dates and progress from its tasks */
  parentId?: string
  /** IDs of the tasks that have to end before this one starts */
  dependsOn?: string[]
  /** Bar color; tasks take the color of their group by default */
  hue?: Hue
  /** Person in charge */
  assignee?: { name: string; avatar?: string; hue?: Hue }
}

export type GanttScale = 'day' | 'week' | 'month' | 'quarter'

export type GanttBlockChangeEventDetails = ChangeEventDetails<
  'item-press' | 'drag' | 'track-press' | 'keyboard' | 'input-change' | 'none'
>

export interface GanttBlockProps extends Omit<React.ComponentProps<'section'>, 'title' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle; a count of tasks, finished tasks and conflicts by default */
  subtitle?: string
  /** Tasks in the order of the rows; pass it together with onTasksChange to control the list */
  tasks?: GanttTask[]
  /** Tasks the chart starts with when it manages the list itself */
  defaultTasks?: GanttTask[]
  /** Called with every task after one is moved, resized or edited, or a change is undone */
  onTasksChange?: (tasks: GanttTask[], eventDetails: GanttBlockChangeEventDetails) => void
  /** Initial time scale */
  defaultScale?: GanttScale
  /** Day marked as today; the current date by default */
  today?: Date
  /** Days shaded as time off, 0 for Sunday */
  offDays?: readonly number[]
  /** Turns off moving, resizing and editing */
  readOnly?: boolean
}

const DEFAULT_TASKS: GanttTask[] = [
  { id: 'design', name: '需求与设计', start: new Date(2026, 10, 2), end: new Date(2026, 10, 18), hue: 'lilac' },
  {
    id: 'interview',
    name: '店长访谈',
    parentId: 'design',
    start: new Date(2026, 10, 2),
    end: new Date(2026, 10, 6),
    progress: 100,
    assignee: { name: '许清禾', hue: 'rose' },
  },
  {
    id: 'prototype',
    name: '交互设计',
    parentId: 'design',
    start: new Date(2026, 10, 9),
    end: new Date(2026, 10, 17),
    progress: 80,
    dependsOn: ['interview'],
    assignee: { name: '林知夏', hue: 'lilac' },
  },
  {
    id: 'review',
    name: '设计评审',
    parentId: 'design',
    type: 'milestone',
    start: new Date(2026, 10, 18),
    end: new Date(2026, 10, 18),
    dependsOn: ['prototype'],
  },
  { id: 'build', name: '开发', start: new Date(2026, 10, 11), end: new Date(2026, 11, 8), hue: 'accent' },
  {
    id: 'stock-api',
    name: '商品与库存接口',
    parentId: 'build',
    start: new Date(2026, 10, 11),
    end: new Date(2026, 10, 25),
    progress: 45,
    assignee: { name: '陈思远', hue: 'sky' },
  },
  {
    id: 'product-page',
    name: '商品页',
    parentId: 'build',
    start: new Date(2026, 10, 19),
    end: new Date(2026, 11, 1),
    progress: 10,
    dependsOn: ['review'],
    assignee: { name: '周明哲', hue: 'mint' },
  },
  {
    id: 'checkout',
    name: '结算与支付',
    parentId: 'build',
    start: new Date(2026, 10, 24),
    end: new Date(2026, 11, 8),
    dependsOn: ['stock-api'],
    assignee: { name: '陈思远', hue: 'sky' },
  },
  { id: 'launch', name: '上线', start: new Date(2026, 11, 9), end: new Date(2026, 11, 21), hue: 'mint' },
  {
    id: 'testing',
    name: '联调测试',
    parentId: 'launch',
    start: new Date(2026, 11, 9),
    end: new Date(2026, 11, 15),
    dependsOn: ['product-page', 'checkout'],
    assignee: { name: '周明哲', hue: 'mint' },
  },
  {
    id: 'pilot',
    name: '三家门店试用',
    parentId: 'launch',
    start: new Date(2026, 11, 16),
    end: new Date(2026, 11, 18),
    dependsOn: ['testing'],
    assignee: { name: '许清禾', hue: 'rose' },
  },
  {
    id: 'release',
    name: '全部门店上线',
    parentId: 'launch',
    type: 'milestone',
    start: new Date(2026, 11, 21),
    end: new Date(2026, 11, 21),
    dependsOn: ['pilot'],
  },
]

type Unit = 'day' | 'week' | 'month' | 'quarter' | 'year'

const UNITS: Record<Unit, { startOf: (date: Date) => Date; next: (date: Date) => Date }> = {
  day: { startOf: startOfDay, next: (date) => addDays(date, 1) },
  week: { startOf: (date) => startOfWeek(date, { weekStartsOn: 1 }), next: (date) => addWeeks(date, 1) },
  month: { startOf: startOfMonth, next: (date) => addMonths(date, 1) },
  quarter: { startOf: startOfQuarter, next: (date) => addQuarters(date, 1) },
  year: { startOf: startOfYear, next: (date) => addYears(date, 1) },
}

interface ScaleConfig {
  label: string
  /** Width of a day (px) */
  pixels: number
  /** Days a drag snaps to */
  snap: number
  /** Empty days kept around the tasks */
  margin: number
  /** The two header rows, with their date-fns formats */
  upper: readonly [Unit, string]
  lower: readonly [Unit, string]
  showOffDays: boolean
}

const SCALES: Record<GanttScale, ScaleConfig> = {
  day: {
    label: '日',
    pixels: 40,
    snap: 1,
    margin: 14,
    upper: ['month', 'yyyy 年 M 月'],
    lower: ['day', 'd'],
    showOffDays: true,
  },
  week: {
    label: '周',
    pixels: 18,
    snap: 1,
    margin: 28,
    upper: ['month', 'yyyy 年 M 月'],
    lower: ['week', 'M/d'],
    showOffDays: true,
  },
  month: {
    label: '月',
    pixels: 6,
    snap: 1,
    margin: 62,
    upper: ['year', 'yyyy 年'],
    lower: ['month', 'M 月'],
    showOffDays: false,
  },
  quarter: {
    label: '季度',
    pixels: 2.5,
    snap: 7,
    margin: 184,
    upper: ['year', 'yyyy 年'],
    lower: ['quarter', 'QQQQ'],
    showOffDays: false,
  },
}

const SCALE_OPTIONS = (Object.keys(SCALES) as GanttScale[]).map((value) => ({
  value,
  label: SCALES[value].label,
}))

/** Row height (px); the bars and the dependency lines are placed with it */
const ROW = 44
const MILESTONE = 16
/** The timeline is at least this wide, so it fills large screens (px) */
const MIN_TIMELINE = 1600

const formatDate = (date: Date) => format(date, 'M 月 d 日', { locale: zhCN })
const formatDates = (task: GanttTask) =>
  task.type === 'milestone' ? formatDate(task.start) : `${formatDate(task.start)} – ${formatDate(task.end)}`

/** Whole days since a fixed date; every position on the timeline is counted in these */
const EPOCH = new Date(2000, 0, 1)
const toDay = (date: Date) => differenceInCalendarDays(date, EPOCH)
const fromDay = (day: number) => addDays(EPOCH, day)
const getDuration = (task: GanttTask) => differenceInCalendarDays(task.end, task.start) + 1

type ChangeMode = 'move' | 'start' | 'end'

interface TaskChange {
  id: string
  mode: ChangeMode
  days: number
}

function shiftTask(task: GanttTask, days: number): GanttTask {
  return { ...task, start: addDays(task.start, days), end: addDays(task.end, days) }
}

/** The task and everything inside it */
function collectIds(tasks: GanttTask[], id: string): Set<string> {
  const ids = new Set([id])
  let size = 0
  while (size !== ids.size) {
    size = ids.size
    for (const task of tasks) if (task.parentId && ids.has(task.parentId)) ids.add(task.id)
  }
  return ids
}

/** Moving a group moves its tasks; resizing stops at one day */
function applyChange(tasks: GanttTask[], { id, mode, days }: TaskChange): GanttTask[] {
  const ids = mode === 'move' ? collectIds(tasks, id) : new Set([id])
  return tasks.map((task) => {
    if (!ids.has(task.id)) return task
    if (mode === 'move') return shiftTask(task, days)
    const room = getDuration(task) - 1
    return mode === 'start'
      ? { ...task, start: addDays(task.start, Math.min(days, room)) }
      : { ...task, end: addDays(task.end, Math.max(days, -room)) }
  })
}

function withProgress(tasks: GanttTask[], id: string, progress: number): GanttTask[] {
  return tasks.map((task) => (task.id === id ? { ...task, progress } : task))
}

/** Gives every group the dates and progress of what it holds */
function summarize(tasks: GanttTask[]): GanttTask[] {
  const children = new Map<string, GanttTask[]>()
  for (const task of tasks) {
    if (task.parentId) children.set(task.parentId, [...(children.get(task.parentId) ?? []), task])
  }
  const resolve = (task: GanttTask): GanttTask => {
    const inside = children.get(task.id)?.map(resolve)
    if (!inside) return task
    const work = inside.filter((item) => item.type !== 'milestone')
    const total = work.reduce((sum, item) => sum + getDuration(item), 0)
    const done = work.reduce((sum, item) => sum + getDuration(item) * (item.progress ?? 0), 0)
    return {
      ...task,
      start: new Date(Math.min(...inside.map((item) => item.start.getTime()))),
      end: new Date(Math.max(...inside.map((item) => item.end.getTime()))),
      progress: total ? Math.round(done / total) : 0,
    }
  }
  return tasks.map(resolve)
}

/** Tasks that have to end first but don't */
const findBlockers = (task: GanttTask, byId: Map<string, GanttTask>) =>
  (task.dependsOn ?? [])
    .map((id) => byId.get(id))
    .filter((other): other is GanttTask => !!other && toDay(other.end) >= toDay(task.start))

/** Moves a task behind everything it waits for, then does the same for the tasks waiting for it */
function resolveConflicts(tasks: GanttTask[], id: string): GanttTask[] {
  let next = tasks
  const queue = [id]
  // Each task can be pushed by each other task once; anything beyond that is a circular dependency
  for (let steps = 0; queue.length > 0 && steps < tasks.length ** 2; steps++) {
    const current = queue.shift()!
    const byId = new Map(summarize(next).map((task) => [task.id, task]))
    const task = byId.get(current)
    if (!task) continue
    const blockers = findBlockers(task, byId)
    if (blockers.length > 0) {
      const days = Math.max(...blockers.map((other) => toDay(other.end))) + 1 - toDay(task.start)
      next = applyChange(next, { id: current, mode: 'move', days })
    }
    queue.push(...next.filter((other) => other.dependsOn?.includes(current)).map((other) => other.id))
  }
  return next
}

/** Lines with rounded corners, ending in an arrow that points right */
function drawLink(x1: number, y1: number, x2: number, y2: number) {
  const gap = 10
  const points: [number, number][] =
    x2 - x1 >= gap * 2
      ? [[x1, y1], [x1 + gap, y1], [x1 + gap, y2], [x2, y2]]
      : [
          [x1, y1],
          [x1 + gap, y1],
          [x1 + gap, y2 - Math.sign(y2 - y1) * (ROW / 2)],
          [x2 - gap, y2 - Math.sign(y2 - y1) * (ROW / 2)],
          [x2 - gap, y2],
          [x2, y2],
        ]
  let path = `M${x1} ${y1}`
  for (let index = 1; index < points.length - 1; index++) {
    const [px, py] = points[index - 1]
    const [x, y] = points[index]
    const [nx, ny] = points[index + 1]
    const before = Math.hypot(x - px, y - py)
    const after = Math.hypot(nx - x, ny - y)
    const radius = Math.min(6, before / 2, after / 2)
    if (!radius) continue
    path += `L${x - ((x - px) / before) * radius} ${y - ((y - py) / before) * radius}`
    path += `Q${x} ${y} ${x + ((nx - x) / after) * radius} ${y + ((ny - y) / after) * radius}`
  }
  return `${path}L${x2} ${y2}M${x2 - 4} ${y2 - 4}L${x2} ${y2}L${x2 - 4} ${y2 + 4}`
}

/** Rough width of a 14px label; Chinese characters are twice as wide as Latin letters */
const measureLabel = (text: string) =>
  Array.from(text).reduce((sum, letter) => sum + (letter.charCodeAt(0) > 255 ? 14 : 8), 0) + 24

/** Splits the timeline into the cells of a header row */
function getCells(from: number, to: number, [unit, pattern]: readonly [Unit, string]) {
  const cells: { day: number; days: number; label: string }[] = []
  let date = UNITS[unit].startOf(fromDay(from))
  while (toDay(date) < to) {
    const next = UNITS[unit].next(date)
    const day = Math.max(toDay(date), from)
    cells.push({
      day,
      days: Math.min(toDay(next), to) - day,
      label: format(date, pattern, { locale: zhCN }),
    })
    date = next
  }
  return cells
}

const isReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function GanttBlock({
  title = '门店小程序改版',
  subtitle,
  tasks: tasksProp,
  defaultTasks = DEFAULT_TASKS,
  onTasksChange,
  defaultScale = 'week',
  today: todayProp,
  offDays = [0, 6],
  readOnly = false,
  className,
  ...props
}: GanttBlockProps) {
  const [tasks, setTasks] = useControllableState<GanttTask[], GanttBlockChangeEventDetails>(
    tasksProp,
    defaultTasks,
    onTasksChange,
  )
  const [history, setHistory] = React.useState<GanttTask[][]>([])
  const [scale, setScale] = React.useState<GanttScale>(defaultScale)
  const [collapsed, setCollapsed] = React.useState<ReadonlySet<string>>(new Set())
  const [draft, setDraft] = React.useState<TaskChange | null>(null)
  // Progress shown while its slider moves; the list is written once, when the slider is let go
  const [progressDraft, setProgressDraft] = React.useState<{ id: string; progress: number } | null>(null)
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const [editing, setEditing] = React.useState<{ id: string; open: boolean } | null>(null)
  const [message, setMessage] = React.useState('')
  // Unknown while the page is rendered ahead of time, so it is filled in on the client
  const [now, setNow] = React.useState<Date | null>(null)
  React.useEffect(() => setNow(new Date()), [])

  const scrollerRef = React.useRef<HTMLDivElement>(null)
  const paneRef = React.useRef<HTMLDivElement>(null)
  const barRefs = React.useRef(new Map<string, HTMLButtonElement>())
  /** Day in the middle of the view; it stays there when the scale or the range changes */
  const centerRef = React.useRef<number | null>(null)
  const draggedRef = React.useRef(false)

  const { pixels, snap, margin, upper, lower, showOffDays } = SCALES[scale]

  const pending = progressDraft ? withProgress(tasks, progressDraft.id, progressDraft.progress) : tasks
  const shown = summarize(draft ? applyChange(pending, draft) : pending)
  const byId = new Map(shown.map((task) => [task.id, task]))
  const parentIds = new Set(shown.map((task) => task.parentId))
  const getDepth = (task: GanttTask): number => {
    const parent = task.parentId ? byId.get(task.parentId) : undefined
    return parent ? getDepth(parent) + 1 : 0
  }
  const isHidden = (task: GanttTask): boolean => {
    const parent = task.parentId ? byId.get(task.parentId) : undefined
    return !!parent && (collapsed.has(parent.id) || isHidden(parent))
  }
  const getHue = (task: GanttTask): Hue => {
    const parent = task.parentId ? byId.get(task.parentId) : undefined
    return task.hue ?? (parent ? getHue(parent) : 'accent')
  }
  const rows = shown.filter((task) => !isHidden(task))
  const conflicts = shown.filter((task) => findBlockers(task, byId).length > 0)

  // A drag doesn't resize the timeline under the pointer; the range follows once it ends
  const committed = summarize(tasks)
  const firstTaskDay = Math.min(...committed.map((task) => toDay(task.start)))
  const lastTaskDay = Math.max(...committed.map((task) => toDay(task.end)))
  const today = todayProp ?? now
  const todayDay = today && Math.abs(toDay(today) - firstTaskDay) < 730 ? toDay(today) : null
  const from = toDay(UNITS[lower[0]].startOf(fromDay(Math.min(firstTaskDay, todayDay ?? firstTaskDay) - margin)))
  const to = Math.max(
    Math.max(lastTaskDay, todayDay ?? lastTaskDay) + margin,
    from + Math.ceil(MIN_TIMELINE / pixels),
  )
  const timelineWidth = (to - from) * pixels

  const upperCells = React.useMemo(() => getCells(from, to, upper), [from, to, upper])
  const lowerCells = React.useMemo(() => getCells(from, to, lower), [from, to, lower])
  const offCells = showOffDays
    ? Array.from({ length: to - from }, (_, index) => from + index).filter((day) =>
        offDays.includes(fromDay(day).getDay()),
      )
    : []

  /** Width of the timeline that isn't covered by the task list */
  const getViewWidth = () => (scrollerRef.current?.clientWidth ?? 0) - (paneRef.current?.offsetWidth ?? 0)

  function scrollToDay(day: number, behavior: ScrollBehavior = 'smooth') {
    scrollerRef.current?.scrollTo({
      left: (day - from) * pixels - getViewWidth() / 2,
      behavior: isReducedMotion() ? 'instant' : behavior,
    })
  }

  React.useLayoutEffect(() => {
    // Opens with the first task a little inside the left edge
    const opening = firstTaskDay - 1 + getViewWidth() / 2 / pixels
    centerRef.current ??= opening
    scrollToDay(centerRef.current, 'instant')
  }, [scale, from])

  React.useLayoutEffect(() => {
    if (todayDay !== null && todayDay <= lastTaskDay) scrollToDay(todayDay, 'instant')
  }, [todayDay])

  /** Writes the list, with every group carrying the dates and progress of its tasks */
  function commit(next: GanttTask[], announcement: string, eventDetails: GanttBlockChangeEventDetails) {
    if (!setTasks(summarize(next), eventDetails)) return
    setHistory((items) => [...items, tasks])
    setMessage(announcement)
  }

  function changeTask(change: TaskChange, eventDetails: GanttBlockChangeEventDetails) {
    const next = applyChange(tasks, change)
    const task = summarize(next).find((item) => item.id === change.id)
    if (task) commit(next, `${task.name}，${formatDates(task)}`, eventDetails)
  }

  function undo(event: React.MouseEvent) {
    const previous = history.at(-1)
    if (!previous) return
    if (!setTasks(summarize(previous), createChangeEventDetails('item-press', event))) return
    setHistory(history.slice(0, -1))
    setMessage('已撤销')
  }

  function toggleGroup(id: string) {
    const next = new Set(collapsed)
    if (!next.delete(id)) next.add(id)
    setCollapsed(next)
  }

  function startDrag(event: React.PointerEvent<HTMLElement>, id: string, mode: ChangeMode) {
    const scroller = scrollerRef.current
    if (readOnly || event.button !== 0 || !scroller) return
    event.stopPropagation()
    const target = event.currentTarget
    const { pointerId, clientX: startX } = event
    const startScroll = scroller.scrollLeft
    let pointerX = startX
    let days = 0
    let frame = 0
    draggedRef.current = false
    target.setPointerCapture(pointerId)

    const update = () => {
      const distance = pointerX - startX + scroller.scrollLeft - startScroll
      if (!draggedRef.current && Math.abs(distance) < 4) return
      draggedRef.current = true
      days = Math.round(distance / pixels / snap) * snap
      setDraft((previous) => (previous?.days === days ? previous : { id, mode, days }))
    }
    // Keeps scrolling while the pointer rests near an edge
    const scrollAtEdge = () => {
      const box = scroller.getBoundingClientRect()
      const direction =
        pointerX > box.right - 32 ? 1 : pointerX < box.right - getViewWidth() + 32 ? -1 : 0
      if (draggedRef.current && direction) {
        scroller.scrollLeft += direction * 8
        update()
      }
      frame = requestAnimationFrame(scrollAtEdge)
    }
    const move = (next: PointerEvent) => {
      pointerX = next.clientX
      update()
    }
    const finish = (save: boolean, last?: PointerEvent) => {
      cancelAnimationFrame(frame)
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerup', drop)
      target.removeEventListener('pointercancel', cancel)
      window.removeEventListener('keydown', cancelWithKey, true)
      setDraft(null)
      if (save && days) changeTask({ id, mode, days }, createChangeEventDetails('drag', last))
    }
    const drop = (last: PointerEvent) => finish(true, last)
    const cancel = () => finish(false)
    const cancelWithKey = (next: KeyboardEvent) => {
      if (next.key !== 'Escape') return
      next.stopPropagation()
      cancel()
    }
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerup', drop)
    target.addEventListener('pointercancel', cancel)
    window.addEventListener('keydown', cancelWithKey, true)
    frame = requestAnimationFrame(scrollAtEdge)
  }

  function handleBarKeyDown(event: React.KeyboardEvent, task: GanttTask) {
    if (event.altKey || event.metaKey || event.ctrlKey) return
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      const index = rows.findIndex((row) => row.id === task.id)
      const sibling = rows[index + (event.key === 'ArrowUp' ? -1 : 1)]
      if (!sibling) return
      event.preventDefault()
      barRefs.current.get(sibling.id)?.focus()
      return
    }
    if (readOnly || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
    event.preventDefault()
    const canResize = task.type !== 'milestone' && !parentIds.has(task.id)
    const days = event.key === 'ArrowLeft' ? -snap : snap
    const eventDetails = createChangeEventDetails('keyboard', event)
    if (event.shiftKey && canResize) changeTask({ id: task.id, mode: 'end', days }, eventDetails)
    else if (!event.shiftKey) changeTask({ id: task.id, mode: 'move', days }, eventDetails)
  }

  const activeId = draft?.id ?? (editing?.open ? editing.id : hoveredId)
  const rowIndex = new Map(rows.map((task, index) => [task.id, index]))
  const links = rows.flatMap((task) =>
    (task.dependsOn ?? []).flatMap((id) => {
      const other = byId.get(id)
      const fromRow = rowIndex.get(id)
      if (!other || fromRow === undefined) return []
      const half = (pixels + MILESTONE) / 2
      const x1 = (toDay(other.end) - from) * pixels + (other.type === 'milestone' ? half + 2 : pixels)
      const x2 = (toDay(task.start) - from) * pixels + (task.type === 'milestone' ? half - MILESTONE - 2 : 0)
      return {
        key: `${id}-${task.id}`,
        path: drawLink(x1, fromRow * ROW + ROW / 2, x2, rowIndex.get(task.id)! * ROW + ROW / 2),
        broken: toDay(other.end) >= toDay(task.start),
        active: activeId === id || activeId === task.id,
      }
    }),
  )

  const work = shown.filter((task) => !parentIds.has(task.id) && task.type !== 'milestone')
  const finished = work.filter((task) => task.progress === 100).length
  const summary = [
    `${work.length} 项任务`,
    `完成 ${finished} 项`,
    conflicts.length > 0 && `${conflicts.length} 处冲突`,
  ].filter(Boolean)

  const edited = editing ? byId.get(editing.id) : undefined
  const editedBlockers = edited ? findBlockers(edited, byId) : []

  return (
    <section data-slot="gantt-block" className={cn('w-full', className)} {...props}>
      <Tile tone="white" size="f" className="justify-start gap-4 p-0 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5">
          <div className="min-w-0">
            <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">{title}</h2>
            <p className="m-0 mt-0.5 text-sm text-glaze-n600">{subtitle ?? summary.join(' · ')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!readOnly && (
              <Button
                size="sm"
                variant="ghost"
                aria-label="撤销"
                disabled={history.length === 0}
                onClick={undo}
                className="w-8 px-0"
              >
                <ArrowCounterClockwiseIcon size={15} weight="bold" />
              </Button>
            )}
            <ButtonGroup dir="ltr" aria-label="时间范围">
              <Button
                size="sm"
                variant="secondary"
                aria-label="往前"
                onClick={() => scrollerRef.current?.scrollBy({ left: -getViewWidth() * 0.8, behavior: isReducedMotion() ? 'instant' : 'smooth' })}
                className="px-2.5"
              >
                <CaretLeftIcon size={14} weight="bold" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={todayDay === null}
                onClick={() => todayDay !== null && scrollToDay(todayDay)}
              >
                今天
              </Button>
              <Button
                size="sm"
                variant="secondary"
                aria-label="往后"
                onClick={() => scrollerRef.current?.scrollBy({ left: getViewWidth() * 0.8, behavior: isReducedMotion() ? 'instant' : 'smooth' })}
                className="px-2.5"
              >
                <CaretRightIcon size={14} weight="bold" />
              </Button>
            </ButtonGroup>
            <SegmentedControl
              aria-label="时间刻度"
              size="sm"
              options={SCALE_OPTIONS}
              value={scale}
              onValueChange={setScale}
            />
          </div>
        </div>

        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {message}
        </span>

        {/* Dates, sticky columns, dependency paths, dragging and scrollLeft share a left-to-right time axis. */}
        <div
          dir="ltr"
          ref={scrollerRef}
          data-slot="gantt-scroller"
          role="region"
          aria-label={title}
          tabIndex={0}
          onScroll={(event) => {
            centerRef.current = from + (event.currentTarget.scrollLeft + getViewWidth() / 2) / pixels
          }}
          className="relative max-h-160 overflow-auto overscroll-x-contain border-t border-glaze-n50 outline-none [--gantt-pane:9rem] focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset sm:[--gantt-pane:17rem]"
        >
          <div className="relative" style={{ width: `calc(var(--gantt-pane) + ${timelineWidth}px)` }}>
            <div className="sticky top-0 z-20 flex border-b border-glaze-n50 bg-glaze-n0">
              <div
                ref={paneRef}
                className="sticky left-0 z-10 flex w-(--gantt-pane) shrink-0 items-end justify-between border-r border-glaze-n50 bg-glaze-n0 px-4 pb-2 text-xs font-medium text-glaze-n600"
              >
                <span>任务</span>
                <span className="hidden sm:block">工期</span>
              </div>
              <div aria-hidden="true" className="relative">
                <div className="flex h-7 items-end">
                  {upperCells.map((cell) => (
                    <div key={cell.day} className="shrink-0" style={{ width: cell.days * pixels }}>
                      <span className="sticky left-[calc(var(--gantt-pane)+0.75rem)] ml-3 text-xs font-medium whitespace-nowrap text-glaze-n900">
                        {cell.days * pixels > 72 && cell.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex h-8 items-center">
                  {lowerCells.map((cell) => {
                    const current = todayDay !== null && todayDay >= cell.day && todayDay < cell.day + cell.days
                    const dayOff = scale === 'day' && offDays.includes(fromDay(cell.day).getDay())
                    return (
                      <div
                        key={cell.day}
                        className={cn(
                          'flex shrink-0 text-xs whitespace-nowrap tabular-nums',
                          scale === 'day' ? 'justify-center' : 'pl-1.5',
                          dayOff ? 'text-glaze-n600' : 'text-glaze-n700',
                        )}
                        style={{ width: cell.days * pixels }}
                      >
                        <span
                          className={cn(
                            'flex h-6 min-w-6 items-center justify-center rounded-full px-1.5',
                            current && 'bg-glaze-accent-100 font-medium text-glaze-accent-700',
                          )}
                        >
                          {cell.days * pixels > 24 && cell.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="relative">
              <div aria-hidden="true" className="absolute inset-y-0 left-(--gantt-pane)" style={{ width: timelineWidth }}>
                {offCells.map((day) => (
                  <div
                    key={day}
                    className="absolute inset-y-0 bg-glaze-n25"
                    style={{ left: (day - from) * pixels, width: pixels }}
                  />
                ))}
                {lowerCells.map((cell) => (
                  <div
                    key={cell.day}
                    className="absolute inset-y-0 w-px bg-glaze-n50"
                    style={{ left: (cell.day - from) * pixels }}
                  />
                ))}
                {todayDay !== null && (
                  <div
                    className="absolute inset-y-0 w-px bg-glaze-accent-500"
                    style={{ left: (todayDay - from + 0.5) * pixels }}
                  />
                )}
              </div>

              <div role="table" aria-label={title}>
                {rows.map((task, index) => {
                  const isGroup = parentIds.has(task.id)
                  const isMilestone = task.type === 'milestone'
                  const progress = task.progress ?? 0
                  const palette = HUE_PALETTES[getHue(task)]
                  const blocked = findBlockers(task, byId).length > 0
                  const dragging = draft?.id === task.id
                  const left = (toDay(task.start) - from) * pixels
                  const width = Math.max(getDuration(task) * pixels, 6)
                  const labelInside = !isMilestone && !isGroup && measureLabel(task.name) < width
                  const label = `${task.name}，${formatDates(task)}${isMilestone ? '' : `，完成 ${progress}%`}`
                  return (
                    <div
                      key={task.id}
                      role="row"
                      onPointerEnter={() => setHoveredId(task.id)}
                      onPointerLeave={() => setHoveredId(null)}
                      className="group/row flex border-glaze-n50 *:border-b last:*:border-b-0 hover:bg-glaze-n900/2"
                      style={{ height: ROW }}
                    >
                      <div
                        role="rowheader"
                        className="sticky left-0 z-10 flex w-(--gantt-pane) shrink-0 items-center gap-1 border-r border-glaze-n50 bg-glaze-n0 pr-4 pl-2 group-hover/row:bg-glaze-n25"
                      >
                        <span className="shrink-0 max-sm:hidden" style={{ width: getDepth(task) * 16 }} />
                        {isGroup ? (
                          <button
                            type="button"
                            aria-expanded={!collapsed.has(task.id)}
                            aria-label={collapsed.has(task.id) ? `展开${task.name}` : `收起${task.name}`}
                            onClick={() => toggleGroup(task.id)}
                            className="glaze-hit-area flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n600 [--glaze-hit-size:32px] glaze-focus hover:bg-glaze-n100 hover:text-glaze-n900"
                          >
                            <CaretRightIcon
                              size={12}
                              weight="bold"
                              className={cn('transition-transform duration-150', !collapsed.has(task.id) && 'rotate-90')}
                            />
                          </button>
                        ) : (
                          <span className="w-6 shrink-0 max-sm:w-2" />
                        )}
                        <button
                          type="button"
                          dir="auto"
                          onClick={() => scrollToDay(toDay(task.start) + getDuration(task) / 2)}
                          className={cn(
                            'min-h-6 min-w-0 cursor-pointer truncate rounded-item text-start text-sm text-glaze-n900 glaze-focus',
                            isGroup && 'font-medium',
                          )}
                        >
                          {task.name}
                        </button>
                        {blocked && (
                          <WarningIcon
                            size={14}
                            weight="fill"
                            aria-label="和前面的任务冲突"
                            className="shrink-0 text-glaze-coral-500"
                          />
                        )}
                        <span className="ml-auto flex shrink-0 items-center gap-2.5 pl-2 max-sm:hidden">
                          {task.assignee && (
                            <Avatar size="xs" hue={task.assignee.hue}>
                              {task.assignee.avatar && (
                                <AvatarImage src={task.assignee.avatar} alt={task.assignee.name} />
                              )}
                              <AvatarFallback>{task.assignee.name.slice(0, 1)}</AvatarFallback>
                            </Avatar>
                          )}
                          <span className="min-w-9 text-end text-xs text-glaze-n600 tabular-nums">
                            {isMilestone ? '里程碑' : `${getDuration(task)} 天`}
                          </span>
                        </span>
                      </div>

                      <div role="cell" className="relative border-glaze-n50" style={{ width: timelineWidth }}>
                        <div className="absolute inset-y-0" style={{ left, width }}>
                          <Tooltip disabled={dragging || editing?.open}>
                            <TooltipTrigger
                              render={
                                <button
                                  type="button"
                                  ref={(element) => {
                                    if (element) barRefs.current.set(task.id, element)
                                    else barRefs.current.delete(task.id)
                                  }}
                                />
                              }
                              data-slot="gantt-bar"
                              data-type={isGroup ? 'group' : (task.type ?? 'task')}
                              data-dragging={dragging ? '' : undefined}
                              data-blocked={blocked ? '' : undefined}
                              aria-label={label}
                              aria-expanded={isGroup ? !collapsed.has(task.id) : undefined}
                              onPointerDown={(event) => startDrag(event, task.id, 'move')}
                              onKeyDown={(event) => handleBarKeyDown(event, task)}
                              onClick={() => {
                                // The browser also sends a click at the end of a drag
                                if (draggedRef.current) draggedRef.current = false
                                else if (isGroup) toggleGroup(task.id)
                                else if (!readOnly) setEditing({ id: task.id, open: true })
                              }}
                              className={cn(
                                'group/bar absolute z-2 touch-pan-y scroll-ml-[calc(var(--gantt-pane)+1rem)] outline-none select-none',
                                'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-glaze-n0',
                                readOnly ? 'cursor-default' : 'cursor-grab data-dragging:cursor-grabbing',
                                isMilestone
                                  ? 'top-1/2 left-1/2 size-4 -translate-1/2 rotate-45 rounded-thumb'
                                  : isGroup
                                    ? 'inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full'
                                    : 'inset-x-0 top-1/2 h-7 -translate-y-1/2 overflow-clip rounded-item text-start',
                                dragging && !isMilestone && !isGroup && 'shadow-glaze-overlay',
                                blocked && 'ring-2 ring-glaze-coral-500',
                              )}
                              style={{ backgroundColor: isMilestone ? palette[500] : palette[100] }}
                            >
                              {!isMilestone && (
                                <span
                                  className="absolute inset-y-0 left-0"
                                  style={{ width: `${progress}%`, backgroundColor: isGroup ? palette[500] : palette[300] }}
                                />
                              )}
                              {labelInside && (
                                <span
                                  className="sticky left-(--gantt-pane) flex w-fit max-w-full items-center gap-1 px-2.5 text-sm"
                                  style={{ color: palette[900] }}
                                >
                                  <span className="truncate">{task.name}</span>
                                  {progress === 100 && measureLabel(task.name) + 16 < width && (
                                    <CheckIcon size={12} weight="bold" className="shrink-0" />
                                  )}
                                </span>
                              )}
                              {!isGroup && !isMilestone && !readOnly && (
                                <>
                                  <ResizeHandle side="start" onPointerDown={(event) => startDrag(event, task.id, 'start')} />
                                  <ResizeHandle side="end" onPointerDown={(event) => startDrag(event, task.id, 'end')} />
                                </>
                              )}
                            </TooltipTrigger>
                            <TooltipContent className="flex flex-col gap-0.5">
                              <span>{task.name}</span>
                              <span className="font-normal opacity-70">
                                {formatDates(task)}
                                {!isMilestone && ` · ${progress}%`}
                                {task.assignee && ` · ${task.assignee.name}`}
                              </span>
                            </TooltipContent>
                          </Tooltip>
                          {!labelInside && !isGroup && (
                            <span
                              className="pointer-events-none absolute top-1/2 z-2 -translate-y-1/2 text-sm whitespace-nowrap text-glaze-n700"
                              style={{ left: isMilestone ? `calc(50% + ${MILESTONE}px)` : 'calc(100% + 14px)' }}
                            >
                              {task.name}
                            </span>
                          )}
                          {dragging && (
                            <span
                              className={cn(
                                'pointer-events-none absolute left-1/2 z-3 -translate-x-1/2 rounded-full bg-glaze-inverse px-2.5 py-1 text-xs font-medium whitespace-nowrap text-glaze-on-inverse tabular-nums',
                                index === 0 ? 'top-full -mt-1' : 'bottom-full -mb-1',
                              )}
                            >
                              {formatDates(task)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <svg
                aria-hidden="true"
                width={timelineWidth}
                height={rows.length * ROW}
                className="pointer-events-none absolute top-0 left-(--gantt-pane) z-1 fill-none"
              >
                {links.map((link) => (
                  <path
                    key={link.key}
                    d={link.path}
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={cn(
                      'transition-[stroke] duration-150',
                      link.broken
                        ? 'stroke-glaze-coral-500'
                        : link.active
                          ? 'stroke-glaze-accent-500'
                          : 'stroke-glaze-n300',
                    )}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </Tile>

      <Popover
        open={!!edited && !!editing?.open}
        onOpenChange={(open) => {
          setEditing((current) => current && { ...current, open })
          if (!open) setProgressDraft(null)
        }}
      >
        <PopoverContent
          anchor={() => (editing ? (barRefs.current.get(editing.id) ?? null) : null)}
          finalFocus={() => (editing && barRefs.current.get(editing.id)) || true}
          align="start"
          className="w-90 max-w-(--available-width) gap-4"
        >
          {edited && (
            <>
              <PopoverHeader>
                <PopoverTitle>{edited.name}</PopoverTitle>
              </PopoverHeader>
              <div className="flex flex-col gap-2">
                <div className="flex gap-2">
                  <DatePicker
                    value={edited.start}
                    format="M 月 d 日"
                    onValueChange={(date, eventDetails) => {
                      if (!date) return
                      changeTask(
                        { id: edited.id, mode: 'move', days: toDay(date) - toDay(edited.start) },
                        createChangeEventDetails('item-press', eventDetails.event),
                      )
                    }}
                  >
                    <DatePickerTrigger aria-label="开始日期" className="min-w-0 flex-1">
                      <DatePickerValue />
                    </DatePickerTrigger>
                    <DatePickerContent>
                      <DatePickerCalendar />
                    </DatePickerContent>
                  </DatePicker>
                  {edited.type !== 'milestone' && (
                    <DatePicker
                      value={edited.end}
                      format="M 月 d 日"
                      onValueChange={(date, eventDetails) => {
                        if (!date) return
                        changeTask(
                          { id: edited.id, mode: 'end', days: toDay(date) - toDay(edited.end) },
                          createChangeEventDetails('item-press', eventDetails.event),
                        )
                      }}
                    >
                      <DatePickerTrigger aria-label="结束日期" className="min-w-0 flex-1">
                        <DatePickerValue />
                      </DatePickerTrigger>
                      <DatePickerContent>
                        <DatePickerCalendar disabled={{ before: edited.start }} />
                      </DatePickerContent>
                    </DatePicker>
                  )}
                </div>
                {edited.type !== 'milestone' && (
                  <ScrubSlider
                    value={edited.progress ?? 0}
                    step={5}
                    format={{ style: 'unit', unit: 'percent' }}
                    onValueChange={(progress) => setProgressDraft({ id: edited.id, progress })}
                    onValueCommitted={(progress, eventDetails) => {
                      setProgressDraft(null)
                      commit(
                        withProgress(tasks, edited.id, progress),
                        `${edited.name}，完成 ${progress}%`,
                        createChangeEventDetails(eventDetails.reason, eventDetails.event),
                      )
                    }}
                  >
                    <ScrubSliderLabel>进度</ScrubSliderLabel>
                    <ScrubSliderInput />
                  </ScrubSlider>
                )}
              </div>
              {editedBlockers.length > 0 && (
                <div className="flex flex-col items-start gap-2.5 rounded-inner bg-glaze-coral-50 p-3.5 text-sm text-glaze-coral-900">
                  <span>{editedBlockers.map((task) => `「${task.name}」${formatDate(task.end)}才结束`).join('，')}</span>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={(event) =>
                      commit(
                        resolveConflicts(tasks, edited.id),
                        `${edited.name}已顺延`,
                        createChangeEventDetails('item-press', event),
                      )
                    }
                  >
                    <ArrowLineRightIcon size={14} weight="bold" />
                    顺延
                  </Button>
                </div>
              )}
            </>
          )}
        </PopoverContent>
      </Popover>
    </section>
  )
}

function ResizeHandle({
  side,
  className,
  ...props
}: React.ComponentProps<'span'> & { side: 'start' | 'end' }) {
  return (
    <span
      data-slot="gantt-resize"
      aria-hidden="true"
      className={cn(
        'absolute inset-y-0 flex w-2.5 cursor-ew-resize touch-none items-center justify-center opacity-0 transition-opacity duration-150 group-hover/bar:opacity-100 group-data-dragging/bar:opacity-100 pointer-coarse:opacity-100',
        side === 'start' ? 'left-0' : 'right-0',
        className,
      )}
      {...props}
    >
      <span className="h-3 w-0.5 rounded-full bg-glaze-n900/40" />
    </span>
  )
}
