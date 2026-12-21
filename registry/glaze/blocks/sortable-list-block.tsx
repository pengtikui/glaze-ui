import * as React from 'react'
import { Accessibility } from '@dnd-kit/dom'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider, PointerSensor } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import { ArrowCounterClockwise, DotsSixVertical, FloppyDisk, SortAscending } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Progress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

export interface SortableListItem {
  /** Unique item ID */
  id: string
  /** Item title */
  title: string
  /** Owning team name */
  team: string
  /** Team tag hue */
  teamHue: Hue
  /** Estimated effort (person-days), deducted from total capacity in order */
  effort: number
  /** Business impact score (1–10), used for quick sorting */
  impact: number
}

export interface SortableListBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Initial items to sort */
  items?: SortableListItem[]
  /** Total available capacity (person-days); items beyond it are marked as backlog */
  capacity?: number
  /** Called on save with the sorted item IDs */
  onSave?: (orderedIds: string[]) => void
}

const DEFAULT_ITEMS: SortableListItem[] = [
  { id: 'R-01', title: '多人协作看板', team: '协作', teamHue: 'periwinkle', effort: 12, impact: 9 },
  { id: 'R-02', title: '基金定投', team: '金融', teamHue: 'mint', effort: 18, impact: 8 },
  { id: 'R-03', title: '帮助中心改版', team: '文档', teamHue: 'aqua', effort: 6, impact: 7 },
  { id: 'R-04', title: '报表导出提速', team: '数据', teamHue: 'sky', effort: 15, impact: 8 },
  { id: 'R-05', title: '智能客服接入', team: '智能体', teamHue: 'lilac', effort: 10, impact: 6 },
  { id: 'R-06', title: '品牌主题定制', team: '设计', teamHue: 'peach', effort: 14, impact: 5 },
]

function SortableRow({
  item,
  index,
  total,
  committed,
  grabbed,
  onKeyboardAction,
}: {
  item: SortableListItem
  index: number
  total: number
  committed: boolean
  grabbed: boolean
  onKeyboardAction: (e: React.KeyboardEvent<HTMLButtonElement>, item: SortableListItem, index: number) => void
}) {
  // The handle owns keyboard reordering and its localized announcements.
  const { ref, handleRef, isDragging } = useSortable({ id: item.id, index, sensors: [PointerSensor] })
  const active = isDragging || grabbed

  return (
    <li
      ref={ref}
      data-dragging={active || undefined}
      className={cn(
        'flex items-center gap-3 rounded-inner bg-glaze-n25 py-2.5 pr-4 pl-2 transition-[opacity,box-shadow] duration-150',
        'data-dragging:bg-glaze-n0 data-dragging:shadow-glaze-overlay data-dragging:ring-2 data-dragging:ring-glaze-periwinkle-300',
        !committed && !active && 'opacity-60',
      )}
    >
      <button
        ref={handleRef}
        type="button"
        aria-pressed={active}
        aria-label={`拖拽或按空格调整「${item.title}」顺序，当前第 ${index + 1} / ${total} 位`}
        onKeyDown={(e) => {
          if (!isDragging) onKeyboardAction(e, item, index)
        }}
        className="inline-flex h-9 w-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-full text-glaze-n500 outline-none hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 active:cursor-grabbing"
      >
        <DotsSixVertical size={18} weight="bold" />
      </button>

      <span
        className={cn(
          'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-glaze-mono text-[12px] font-semibold',
          committed ? 'bg-glaze-inverse text-glaze-on-inverse' : 'bg-glaze-n100 text-glaze-n700',
        )}
      >
        {index + 1}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-[14px] leading-[20px] font-bold text-glaze-n900">{item.title}</span>
        <div className="flex items-center gap-2 text-[12px] leading-[16px] text-glaze-n600">
          <HueTag hue={item.teamHue} size="xs">
            {item.team}
          </HueTag>
          <span className="font-glaze-mono">{item.id}</span>
          <span>影响力 {item.impact}</span>
        </div>
      </div>

      <span className="shrink-0 font-glaze-mono text-[14px] leading-[20px] font-bold text-glaze-n900 tabular-nums">
        {item.effort} 人日
      </span>
      <StatusPill status={committed ? 'normal' : 'disabled'} showDot={false} size="sm" className="hidden sm:inline-flex">{committed ? '已排期' : '候补'}</StatusPill>
    </li>
  )
}

export function SortableListBlock({
  title = '季度路线图',
  subtitle,
  items: initialItems = DEFAULT_ITEMS,
  capacity = 48,
  onSave,
  className,
  ...props
}: SortableListBlockProps) {
  const toast = useToast()
  const [items, setItems] = React.useState(initialItems)
  const [grabbedId, setGrabbedId] = React.useState<string | null>(null)
  const [liveMessage, setLiveMessage] = React.useState('')
  const snapshot = React.useRef(items)

  const finishMove = React.useCallback((id: string, canceled = false) => {
    const index = items.findIndex((item) => item.id === id)
    const item = items[index]
    setGrabbedId(null)
    if (canceled) setItems(snapshot.current)
    if (!item) return
    setLiveMessage(
      canceled
        ? `已取消移动「${item.title}」`
        : `已放置「${item.title}」在第 ${index + 1} / ${items.length} 位`,
    )
  }, [items])

  const handleKeyboardAction = React.useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, item: SortableListItem, index: number) => {
      if (e.defaultPrevented) return
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        if (e.repeat) return
        if (grabbedId === item.id) {
          finishMove(item.id)
        } else {
          snapshot.current = items
          setGrabbedId(item.id)
          setLiveMessage(`已抓起「${item.title}」，按上下方向键移动，空格确认，Esc 取消`)
        }
        return
      }
      if (grabbedId !== item.id) return
      if (e.key === 'Escape') {
        e.preventDefault()
        finishMove(item.id, true)
        return
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault()
        const delta = e.key === 'ArrowUp' ? -1 : 1
        const nextIndex = index + delta
        if (nextIndex < 0 || nextIndex >= items.length) return
        setItems((prev) => {
          const copy = [...prev]
          const [moved] = copy.splice(index, 1)
          if (moved) copy.splice(nextIndex, 0, moved)
          return copy
        })
        setLiveMessage(`「${item.title}」已移至第 ${nextIndex + 1} / ${items.length} 位`)
      }
    },
    [finishMove, grabbedId, items],
  )

  // Walk the ranking top-down: an item is committed while the running total still fits.
  let used = 0
  const committedIds = new Set<string>()
  for (const item of items) {
    if (used + item.effort > capacity) break
    used += item.effort
    committedIds.add(item.id)
  }
  const dirty = items.some((item, idx) => item.id !== initialItems[idx]?.id)

  return (
    <section
      data-slot="sortable-list-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile tone="white" size="f" className="justify-start gap-4 p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-[14px] leading-[20px] text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setItems((prev) => [...prev].sort((a, b) => b.impact - a.impact))}
          >
            <SortAscending size={14} weight="bold" />
            <span>按影响力排序</span>
          </Button>
          <Button size="sm" variant="secondary" disabled={!dirty} onClick={() => setItems(initialItems)}>
            <ArrowCounterClockwise size={14} weight="bold" />
            <span>恢复默认</span>
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              onSave?.(items.map((item) => item.id))
              toast({ title: '优先级已保存', description: `已排期 ${committedIds.size} 项，共 ${used} 人日`, status: 'normal' })
            }}
          >
            <FloppyDisk size={14} weight="bold" />
            <span>保存</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <DragDropProvider
          // The block owns drag announcements and ARIA state for both input methods.
          plugins={(defaults) => defaults.filter((plugin) => plugin !== Accessibility)}
          onDragStart={({ operation: { source } }) => {
            snapshot.current = items
            const item = items.find((item) => item.id === source?.id)
            if (item) setLiveMessage(`已抓起「${item.title}」`)
          }}
          onDragOver={(event) => setItems((prev) => move(prev, event))}
          onDragEnd={({ operation: { source }, canceled }) => {
            if (source) finishMove(String(source.id), canceled)
          }}
        >
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {liveMessage}
          </span>
          <ol
            className="m-0 flex list-none flex-col gap-2 p-0"
            onBlur={() => {
              if (grabbedId !== null) finishMove(grabbedId)
            }}
          >
            {items.map((item, index) => (
              <SortableRow
                key={item.id}
                item={item}
                index={index}
                total={items.length}
                committed={committedIds.has(item.id)}
                grabbed={grabbedId === item.id}
                onKeyboardAction={handleKeyboardAction}
              />
            ))}
          </ol>
        </DragDropProvider>

        <aside className="flex flex-col gap-4 rounded-inner bg-glaze-periwinkle-50 p-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-glaze-periwinkle-700">季度研发容量</span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-glaze-display text-[32px] leading-[36px] font-bold tracking-[-0.02em] text-glaze-periwinkle-900 tabular-nums">
                {used}
              </span>
              <span className="text-[14px] leading-[20px] font-semibold text-glaze-periwinkle-700">/ {capacity} 人日</span>
            </div>
          </div>
          <Progress value={used} max={capacity} hue="periwinkle" size="md" />
          <dl className="m-0 grid grid-cols-2 gap-2 text-[12px] leading-[16px]">
            <div className="rounded-control bg-glaze-n0 p-3">
              <dt className="text-glaze-n600">已排期</dt>
              <dd className="m-0 mt-1 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-n900">
                {committedIds.size} 项
              </dd>
            </div>
            <div className="rounded-control bg-glaze-n0 p-3">
              <dt className="text-glaze-n600">候补</dt>
              <dd className="m-0 mt-1 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-n900">
                {items.length - committedIds.size} 项
              </dd>
            </div>
          </dl>
        </aside>
      </div>
      </Tile>
    </section>
  )
}
