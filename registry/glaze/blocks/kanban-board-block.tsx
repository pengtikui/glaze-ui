import * as React from 'react'
import { Accessibility } from '@dnd-kit/dom'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider, PointerSensor } from '@dnd-kit/react'
import { isSortable, useSortable } from '@dnd-kit/react/sortable'
import {
  ArrowUpRightIcon,
  CalendarBlankIcon,
  ChatCircleIcon,
  DotsSixVerticalIcon,
  FlagIcon,
  MagnifyingGlassIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Menu, MenuContent, MenuItem, MenuLabel, MenuGroup, MenuSub, MenuSubContent, MenuSubTrigger, MenuTrigger } from '@/components/ui/menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export type KanbanPriority = 'high' | 'medium' | 'low'

export interface KanbanTask {
  /** Task ID */
  id: string
  /** Task title */
  title: string
  /** Category tag text */
  tag: string
  /** Category tag hue */
  tagHue: Hue
  /** Priority */
  priority: KanbanPriority
  /** Assignee avatar initials */
  assignee: string
  /** Assignee avatar hue */
  assigneeHue: Hue
  /** Due date */
  due: string
  /** Comment count */
  comments: number
  /** Story points, summed in the column header */
  points: number
}

export interface KanbanColumn {
  /** Unique column ID */
  id: string
  /** Column title */
  title: string
  /** Column tag hue */
  hue: Hue
  /** WIP limit; exceeding it shows a warning */
  limit?: number
}

/** Task lists keyed by column ID (in display order) */
export type KanbanBoardState = Record<string, KanbanTask[]>

export type KanbanBoardBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'keyboard' | 'drag' | 'none'>

export interface KanbanBoardBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Board column definitions */
  columns?: KanbanColumn[]
  /** Column IDs in display order; pass it together with onColumnOrderChange to control the order */
  columnOrder?: string[]
  /** Column order the board starts with; columns left out follow in the order of columns */
  defaultColumnOrder?: string[]
  /** Called with the next column IDs when a column is dropped in a new place */
  onColumnOrderChange?: (columnOrder: string[], eventDetails: KanbanBoardBlockChangeEventDetails) => void
  /** Task lists by column ID; pass it together with onTasksChange to control the board */
  tasks?: KanbanBoardState
  /** Task lists the board starts with when it manages them itself */
  defaultTasks?: KanbanBoardState
  /** What a card is called in the create button, column buttons and placeholders */
  itemName?: string
  /** Unit after the column totals */
  pointsUnit?: string
  /** Called with the next task lists after a task is dropped or quick-created */
  onTasksChange?: (tasks: KanbanBoardState, eventDetails: KanbanBoardBlockChangeEventDetails) => void
  /** Called when a task card or its open button is clicked */
  onTaskOpen?: (task: KanbanTask, columnId: string) => void
}

const PRIORITY_META: Record<KanbanPriority, { label: string; className: string }> = {
  high: { label: '高', className: 'text-glaze-coral-500' },
  medium: { label: '中', className: 'text-glaze-peach-500' },
  low: { label: '低', className: 'text-glaze-mint-500' },
}

const DEFAULT_COLUMNS: KanbanColumn[] = [
  { id: 'backlog', title: '待规划', hue: 'sky' },
  { id: 'doing', title: '进行中', hue: 'periwinkle', limit: 3 },
  { id: 'review', title: '评审中', hue: 'peach', limit: 2 },
  { id: 'done', title: '已完成', hue: 'mint' },
]

const DEFAULT_TASKS: KanbanBoardState = {
  backlog: [
    { id: 'YF-214', title: '结算页改版视觉稿', tag: '设计', tagHue: 'lilac', priority: 'medium', assignee: '林', assigneeHue: 'periwinkle', due: '12-12', comments: 3, points: 3 },
    { id: 'YF-219', title: '构建流水线提速', tag: '工程', tagHue: 'sky', priority: 'low', assignee: '周', assigneeHue: 'sky', due: '12-16', comments: 1, points: 5 },
    { id: 'YF-223', title: '补充开放接口接入指南', tag: '文档', tagHue: 'aqua', priority: 'low', assignee: '许', assigneeHue: 'mint', due: '12-18', comments: 0, points: 2 },
  ],
  doing: [
    { id: 'YF-201', title: '订单列表支持批量导出', tag: '前端', tagHue: 'periwinkle', priority: 'high', assignee: '陈', assigneeHue: 'coral', due: '12-08', comments: 8, points: 8 },
    { id: 'YF-207', title: '会员中心图标重绘', tag: '设计', tagHue: 'lilac', priority: 'high', assignee: '林', assigneeHue: 'periwinkle', due: '12-09', comments: 5, points: 5 },
  ],
  review: [
    { id: 'YF-196', title: '登录页接入短信验证码', tag: '前端', tagHue: 'periwinkle', priority: 'medium', assignee: '陆', assigneeHue: 'aqua', due: '12-06', comments: 4, points: 3 },
  ],
  done: [
    { id: 'YF-188', title: '更新退款流程说明', tag: '文档', tagHue: 'aqua', priority: 'low', assignee: '许', assigneeHue: 'mint', due: '12-02', comments: 2, points: 2 },
    { id: 'YF-190', title: '支付回调失败自动重试', tag: '工程', tagHue: 'sky', priority: 'medium', assignee: '周', assigneeHue: 'sky', due: '12-03', comments: 6, points: 5 },
  ],
}

function findColumn(state: KanbanBoardState, taskId: string) {
  return Object.keys(state).find((columnId) => state[columnId].some((t) => t.id === taskId))
}

/** `CollisionPriority.Low`: cards win over the column they sit in when both collide. */
const PRIORITY_FILTER_OPTIONS = [
  { value: 'all', label: '全部优先级' },
  { value: 'high', label: '高优先级' },
  { value: 'medium', label: '中优先级' },
  { value: 'low', label: '低优先级' },
]

const COLUMN_COLLISION_PRIORITY = 1

function TaskCard({
  task,
  index,
  columnId,
  dimmed,
  grabbed,
  onOpen,
  onKeyboardMove,
}: {
  task: KanbanTask
  index: number
  columnId: string
  dimmed: boolean
  grabbed: boolean
  onOpen?: () => void
  onKeyboardMove: (e: React.KeyboardEvent<HTMLDivElement>, task: KanbanTask, columnId: string, index: number) => void
}) {
  const { ref, isDragging } = useSortable({
    id: task.id,
    index,
    group: columnId,
    type: 'task',
    accept: 'task',
    // Task keys are handled locally. Column handles still use the default keyboard sensor.
    sensors: [PointerSensor],
  })
  const priority = PRIORITY_META[task.priority]
  const active = isDragging || grabbed

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="listitem"
      data-task-id={task.id}
      aria-label={
        grabbed
          ? `${task.title}，按空格键放下，Esc 取消`
          : `${task.title}，按空格键抓起并用方向键移动`
      }
      data-dragging={active || undefined}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (!isDragging && e.target === e.currentTarget) onKeyboardMove(e, task, columnId, index)
      }}
      className={cn(
        'group/task flex cursor-grab flex-col gap-2.5 rounded-control bg-glaze-n0 p-3.5 outline-none select-none',
        'transition-[opacity,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        'data-dragging:cursor-grabbing data-dragging:shadow-glaze-overlay data-dragging:ring-2 data-dragging:ring-glaze-accent-300',
        dimmed && 'opacity-35',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <HueTag hue={task.tagHue} size="xs">
            {task.tag}
          </HueTag>
          <span className="font-glaze-mono text-xs leading-4 font-medium text-glaze-n600">{task.id}</span>
        </div>
        {onOpen && (
          <button
            type="button"
            aria-label={`打开 ${task.title}`}
            onClick={(e) => {
              e.stopPropagation()
              onOpen()
            }}
            className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-glaze-n500 opacity-0 outline-none transition-opacity group-hover/task:opacity-100 hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
          >
            <ArrowUpRightIcon size={14} weight="bold" />
          </button>
        )}
      </div>

      <div className="text-sm leading-5 font-semibold text-glaze-n900">{task.title}</div>

      <div className="flex items-center justify-between gap-2 text-xs leading-4 text-glaze-n600">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1">
            <FlagIcon size={14} weight="fill" className={priority.className} />
            {priority.label}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarBlankIcon size={14} />
            {task.due}
          </span>
          {task.comments > 0 && (
            <span className="inline-flex items-center gap-1">
              <ChatCircleIcon size={14} />
              {task.comments}
            </span>
          )}
        </div>
        <Avatar hue={task.assigneeHue} size="xs"><AvatarFallback>{task.assignee}</AvatarFallback></Avatar>
      </div>
    </div>
  )
}

function BoardColumn({
  column,
  index,
  tasks,
  grabbedTaskId,
  itemName,
  pointsUnit,
  isDimmed,
  onAdd,
  onOpen,
  onKeyboardMove,
}: {
  column: KanbanColumn
  index: number
  itemName: string
  pointsUnit: string
  tasks: KanbanTask[]
  grabbedTaskId: string | null
  isDimmed: (task: KanbanTask) => boolean
  onAdd: (columnId: string, title: string, event: React.SyntheticEvent) => void
  onOpen?: (task: KanbanTask, columnId: string) => void
  onKeyboardMove: (e: React.KeyboardEvent<HTMLDivElement>, task: KanbanTask, columnId: string, index: number) => void
}) {
  const { ref, handleRef, isDragging } = useSortable({
    id: column.id,
    index,
    type: 'column',
    accept: ['task', 'column'],
    collisionPriority: COLUMN_COLLISION_PRIORITY,
  })
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState('')
  const points = tasks.reduce((sum, t) => sum + t.points, 0)
  const overLimit = column.limit !== undefined && tasks.length > column.limit

  const commit = (event: React.SyntheticEvent) => {
    const title = draft.trim()
    if (title) onAdd(column.id, title, event)
    setDraft('')
    setAdding(false)
  }

  return (
    <section
      ref={ref}
      data-dragging={isDragging || undefined}
      aria-label={column.title}
      className="flex min-w-0 flex-col gap-2.5 rounded-inner bg-glaze-n25 p-3 transition-shadow duration-150 data-dragging:shadow-glaze-overlay data-dragging:ring-2 data-dragging:ring-glaze-accent-300"
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <button
            ref={handleRef}
            type="button"
            aria-pressed={isDragging}
            aria-label={`调整「${column.title}」列顺序，空格抓起或放下，左右键移动，Esc 取消`}
            className="inline-flex h-7 w-5 shrink-0 cursor-grab touch-none items-center justify-center rounded-full text-glaze-n500 outline-none hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 active:cursor-grabbing"
          >
            <DotsSixVerticalIcon size={16} weight="bold" />
          </button>
          <HueTag hue={column.hue} size="sm">
            {column.title}
          </HueTag>
          <span
            className={cn(
              'rounded-full px-2 py-0.5 font-glaze-mono text-xs leading-4 font-medium',
              overLimit ? 'bg-glaze-peach-100 text-glaze-peach-700' : 'text-glaze-n600',
            )}
          >
            {column.limit !== undefined ? `${tasks.length}/${column.limit}` : tasks.length}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="font-glaze-mono text-xs leading-4 font-medium text-glaze-n600">{points} {pointsUnit}</span>
          <button
            type="button"
            aria-label={`在「${column.title}」添加${itemName}`}
            onClick={() => setAdding(true)}
            className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-glaze-n600 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
          >
            <PlusIcon size={14} weight="bold" />
          </button>
        </div>
      </header>

      {adding && (
        <Input
          autoFocus
          surface="white"
          size="sm"
          value={draft}
          placeholder={`${itemName}标题`}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit(e)
            if (e.key === 'Escape') {
              setDraft('')
              setAdding(false)
            }
          }}
        />
      )}

      <div role="list" className="flex min-h-28 flex-1 flex-col gap-2">
        {tasks.map((task, taskIndex) => (
          <TaskCard
            key={task.id}
            task={task}
            index={taskIndex}
            columnId={column.id}
            dimmed={isDimmed(task)}
            grabbed={grabbedTaskId === task.id}
            onOpen={onOpen ? () => onOpen(task, column.id) : undefined}
            onKeyboardMove={onKeyboardMove}
          />
        ))}
        {tasks.length === 0 && (
          <div className="flex flex-1 items-center justify-center rounded-control border border-dashed border-glaze-n300 text-xs text-glaze-n600">
            拖到这里
          </div>
        )}
      </div>
    </section>
  )
}

export function KanbanBoardBlock({
  title = '迭代看板',
  subtitle,
  columns = DEFAULT_COLUMNS,
  columnOrder: columnOrderProp,
  defaultColumnOrder = [],
  onColumnOrderChange,
  tasks: tasksProp,
  defaultTasks = DEFAULT_TASKS,
  itemName = '任务',
  pointsUnit = 'pt',
  onTasksChange,
  onTaskOpen,
  className,
  ...props
}: KanbanBoardBlockProps) {
  const toast = useToast()
  const [committedTasks, commitTasks] = useControllableState<KanbanBoardState, KanbanBoardBlockChangeEventDetails>(
    tasksProp,
    defaultTasks,
    onTasksChange,
  )
  // Arrangement while a card is on the move; the task lists change once it is dropped
  const [movingTasks, setMovingTasks] = React.useState<KanbanBoardState | null>(null)
  const tasks = movingTasks ?? committedTasks
  const [columnOrder, setColumnOrder] = useControllableState<string[], KanbanBoardBlockChangeEventDetails>(
    columnOrderProp,
    defaultColumnOrder,
    onColumnOrderChange,
  )
  const [grabbedTaskId, setGrabbedTaskId] = React.useState<string | null>(null)
  const [liveMessage, setLiveMessage] = React.useState('')
  const [query, setQuery] = React.useState('')
  const [priority, setPriority] = React.useState('all')
  const snapshot = React.useRef(tasks)
  const latest = React.useRef(tasks)
  const boardRef = React.useRef<HTMLDivElement>(null)
  const pendingFocus = React.useRef<string | null>(null)
  const nextId = React.useRef(300)
  latest.current = tasks

  // Crossing columns (including rollback) remounts the card under a different parent.
  React.useLayoutEffect(() => {
    const id = pendingFocus.current
    if (id === null) return
    pendingFocus.current = null
    boardRef.current?.querySelector<HTMLElement>(`[data-task-id="${CSS.escape(id)}"]`)?.focus()
  }, [tasks, grabbedTaskId])

  function moveTask(task: KanbanTask, from: string, to: string, position: number, event: React.MouseEvent) {
    const next = { ...tasks, [from]: tasks[from].filter((item) => item.id !== task.id) }
    const destination = [...(next[to] ?? [])]
    destination.splice(position, 0, task)
    next[to] = destination
    if (commitTasks(next, createChangeEventDetails('item-press', event))) {
      const colTitle = columnMap.get(to)?.title ?? to
      setLiveMessage(`「${task.title}」已移至「${colTitle}」第 ${position + 1} 位`)
    }
  }

  const columnMap = React.useMemo(() => new Map(columns.map((c) => [c.id, c])), [columns])
  const orderedColumnIds = React.useMemo(
    () => [
      ...columnOrder.filter((id) => columnMap.has(id)),
      ...columns.filter((c) => !columnOrder.includes(c.id)).map((c) => c.id),
    ],
    [columnOrder, columns, columnMap],
  )
  const total = Object.values(tasks).reduce((sum, list) => sum + list.length, 0)

  const isDimmed = React.useCallback(
    (task: KanbanTask) => {
      const q = query.trim().toLowerCase()
      if (priority !== 'all' && task.priority !== priority) return true
      return Boolean(q) && !`${task.id} ${task.title} ${task.tag}`.toLowerCase().includes(q)
    },
    [query, priority],
  )

  const addTask = (columnId: string, taskTitle: string, event: React.SyntheticEvent) => {
    nextId.current += 1
    const task: KanbanTask = {
      id: `YF-${nextId.current}`,
      title: taskTitle,
      tag: '新建',
      tagHue: 'sky',
      priority: 'medium',
      assignee: '我',
      assigneeHue: 'periwinkle',
      due: '待定',
      comments: 0,
      points: 1,
    }
    const next = { ...tasks, [columnId]: [task, ...(tasks[columnId] ?? [])] }
    const reason = event.type === 'click' ? 'item-press' : event.type === 'keydown' ? 'keyboard' : 'none'
    commitTasks(next, createChangeEventDetails(reason, event))
  }

  /** Ends a move: drops the card where it is now, or puts the lists back when the move was canceled. */
  const finishTaskMove = React.useCallback(
    (id: string, canceled: boolean, reason: 'keyboard' | 'drag' | 'none', event?: Event | React.SyntheticEvent) => {
      const current = latest.current
      const columnId = findColumn(current, id)
      setGrabbedTaskId(null)
      setMovingTasks(null)
      if (columnId === undefined) return false
      const index = current[columnId].findIndex((task) => task.id === id)
      const task = current[columnId][index]
      const colTitle = columnMap.get(columnId)?.title ?? columnId
      const dropped = !canceled && commitTasks(current, createChangeEventDetails(reason, event))
      setLiveMessage(
        dropped
          ? `已放置「${task.title}」在「${colTitle}」第 ${index + 1} 位`
          : `已取消移动「${task.title}」`,
      )
      return dropped
    },
    [columnMap, commitTasks],
  )

  const handleKeyboardMove = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, task: KanbanTask, columnId: string, index: number) => {
      if (e.defaultPrevented) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        if (e.repeat) return
        if (grabbedTaskId === task.id) {
          finishTaskMove(task.id, false, 'keyboard', e)
        } else {
          snapshot.current = latest.current
          setGrabbedTaskId(task.id)
          setLiveMessage(`已抓起「${task.title}」，方向键跨列或上下移动，空格确认，Esc 取消`)
        }
        return
      }
      if (grabbedTaskId !== task.id) return
      if (e.key === 'Escape') {
        e.preventDefault()
        pendingFocus.current = task.id
        finishTaskMove(task.id, true, 'keyboard', e)
        return
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        const list = latest.current[columnId] ?? []
        const nextIndex = index + (e.key === 'ArrowUp' ? -1 : 1)
        if (nextIndex < 0 || nextIndex >= list.length) return
        const copy = [...list]
        const [moved] = copy.splice(index, 1)
        if (!moved) return
        copy.splice(nextIndex, 0, moved)
        const next = { ...latest.current, [columnId]: copy }
        pendingFocus.current = task.id
        setMovingTasks(next)
        const colTitle = columnMap.get(columnId)?.title ?? columnId
        setLiveMessage(`「${task.title}」已移至「${colTitle}」第 ${nextIndex + 1} 位`)
        return
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        const colIdx = orderedColumnIds.indexOf(columnId)
        const forward = e.currentTarget.matches(':dir(rtl)') ? 'ArrowLeft' : 'ArrowRight'
        const nextColId = orderedColumnIds[colIdx + (e.key === forward ? 1 : -1)]
        if (!nextColId) return
        const srcList = (latest.current[columnId] ?? []).filter((t) => t.id !== task.id)
        const dstList = [task, ...(latest.current[nextColId] ?? [])]
        const next = { ...latest.current, [columnId]: srcList, [nextColId]: dstList }
        pendingFocus.current = task.id
        setMovingTasks(next)
        const colTitle = columnMap.get(nextColId)?.title ?? nextColId
        setLiveMessage(`「${task.title}」已移至「${colTitle}」第 1 位`)
      }
    },
    [grabbedTaskId, orderedColumnIds, columnMap, finishTaskMove],
  )

  return (
    <section
      data-slot="kanban-board-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile tone="white" size="f" className="justify-start gap-4 p-5">
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {liveMessage}
        </span>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">{title}</span>
            <span className="font-glaze-mono text-xs leading-4 font-medium text-glaze-n600">{total} 项</span>
          </div>
          {subtitle && <span className="text-sm leading-5 text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="w-52">
            <InputGroup size="sm">
              <InputGroupAddon>
                <MagnifyingGlassIcon size={14} />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索编号、标题或标签…"
              />
            </InputGroup>
          </div>
          <div className="w-32">
            <Select
              items={PRIORITY_FILTER_OPTIONS}
              value={priority}
              onValueChange={(v) => v && setPriority(v)}
            >
              <SelectTrigger aria-label="优先级" size="sm">
                <SelectValue placeholder="请选择" />
              </SelectTrigger>
              <SelectContent>
                {PRIORITY_FILTER_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Menu>
            <MenuTrigger render={<Button size="sm" variant="secondary" />}>移动</MenuTrigger>
            <MenuContent>
              {orderedColumnIds.map((from, index) => (
                <MenuGroup key={from}>
                  <MenuLabel>{columnMap.get(from)?.title}</MenuLabel>
                  <MenuSub>
                    <MenuSubTrigger>{`移动列 ${columnMap.get(from)?.title}`}</MenuSubTrigger>
                    <MenuSubContent>
                      {orderedColumnIds.map((id, position) => (
                        <MenuItem key={id} disabled={index === position} onClick={(event) => {
                          const next = orderedColumnIds.filter((item) => item !== from)
                          next.splice(position, 0, from)
                          if (setColumnOrder(next, createChangeEventDetails('item-press', event))) {
                            setLiveMessage(`${columnMap.get(from)?.title} 已移到第 ${position + 1} 位`)
                          }
                        }}>
                          {`移到第 ${position + 1} 位`}
                        </MenuItem>
                      ))}
                    </MenuSubContent>
                  </MenuSub>
                  {(tasks[from] ?? []).map((task, taskIndex) => (
                    <MenuSub key={task.id}>
                      <MenuSubTrigger>{task.title}</MenuSubTrigger>
                      <MenuSubContent>
                        {orderedColumnIds.map((to) => (
                          <MenuGroup key={to}>
                            <MenuLabel>{columnMap.get(to)?.title}</MenuLabel>
                            {Array.from({ length: (tasks[to]?.length ?? 0) + Number(to !== from) }, (_, position) => (
                              <MenuItem
                                key={position}
                                disabled={from === to && taskIndex === position}
                                onClick={(event) => moveTask(task, from, to, position, event)}
                              >
                                {`${columnMap.get(to)?.title} · 第 ${position + 1} 位`}
                              </MenuItem>
                            ))}
                          </MenuGroup>
                        ))}
                      </MenuSubContent>
                    </MenuSub>
                  ))}
                </MenuGroup>
              ))}
            </MenuContent>
          </Menu>
          <Button size="sm" variant="primary" onClick={(event) => addTask(orderedColumnIds[0], `未命名${itemName}`, event)}>
            <PlusIcon size={14} weight="bold" />
            <span>{`新建${itemName}`}</span>
          </Button>
        </div>
      </div>

      <DragDropProvider
        // The block owns drag announcements and ARIA state for both input methods.
        plugins={(defaults) => defaults.filter((plugin) => plugin !== Accessibility)}
        onDragStart={({ operation: { source } }) => {
          snapshot.current = latest.current
          if (!source) return
          const id = String(source.id)
          const label = source.type === 'column' ? columnMap.get(id)?.title ?? id : id
          setLiveMessage(`已抓起「${label}」`)
        }}
        onDragOver={(event) => {
          const { source, target } = event.operation
          if (source?.type === 'column') {
            if (isSortable(target) && target.id !== source.id) {
              const label = columnMap.get(String(source.id))?.title ?? source.id
              setLiveMessage(`「${label}」列已移至第 ${target.sortable.index + 1} 位`)
            }
            return
          }
          // Kept in the ref as well, so the drop reads the last arrangement even before it has rendered
          const next = move(latest.current, event)
          latest.current = next
          setMovingTasks(next)
        }}
        onDragEnd={(event) => {
          const { source } = event.operation
          if (!source) return
          const id = String(source.id)
          // The keyboard sensor ends a move with a key press, the pointer sensor with a pointer event
          const reason = event.nativeEvent?.type.startsWith('key') ? 'keyboard' : 'drag'
          if (source.type === 'column') {
            const label = columnMap.get(id)?.title ?? id
            if (event.canceled) {
              setLiveMessage(`已取消移动「${label}」列`)
              return
            }
            const next = move(orderedColumnIds, event)
            if (!setColumnOrder(next, createChangeEventDetails(reason, event.nativeEvent))) return
            setLiveMessage(`已将「${label}」列放在第 ${next.indexOf(id) + 1} 位`)
            return
          }
          if (!finishTaskMove(id, event.canceled, reason, event.nativeEvent)) return
          const from = findColumn(snapshot.current, id)
          const to = findColumn(latest.current, id)
          if (to && from !== to) {
            toast({ title: `${source.id} 已移至「${columnMap.get(to)?.title ?? to}」`, status: 'normal' })
          }
        }}
      >
        <div
          ref={boardRef}
          className="overflow-x-auto"
          onBlur={(event) => {
            if (grabbedTaskId !== null && pendingFocus.current === null) finishTaskMove(grabbedTaskId, false, 'none', event)
          }}
        >
          <div
            className="grid min-w-[880px] items-start gap-3"
            style={{ gridTemplateColumns: `repeat(${orderedColumnIds.length}, minmax(0, 1fr))` }}
          >
            {orderedColumnIds.map((columnId, columnIndex) => {
              const column = columnMap.get(columnId)
              if (!column) return null
              return (
                <BoardColumn
                  itemName={itemName}
                  pointsUnit={pointsUnit}
                  key={column.id}
                  column={column}
                  index={columnIndex}
                  tasks={tasks[column.id] ?? []}
                  grabbedTaskId={grabbedTaskId}
                  isDimmed={isDimmed}
                  onAdd={addTask}
                  onOpen={onTaskOpen}
                  onKeyboardMove={handleKeyboardMove}
                />
              )
            })}
          </div>
        </div>
      </DragDropProvider>
      </Tile>
    </section>
  )
}
