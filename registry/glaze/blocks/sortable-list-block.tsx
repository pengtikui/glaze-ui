import * as React from 'react'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'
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
  id: string
  title: string
  team: string
  teamHue: Hue
  /** Estimated effort in person-days; consumed against `capacity` from the top down. */
  effort: number
  /** Business impact score (1–10), used by the "sort by impact" shortcut. */
  impact: number
}

export interface SortableListBlockProps {
  title?: string
  subtitle?: string
  items?: SortableListItem[]
  /** Total person-days available; items that no longer fit are marked as standby. */
  capacity?: number
  /** Fired with the ordered ids when the user saves the ranking. */
  onSave?: (orderedIds: string[]) => void
  className?: string
}

const DEFAULT_ITEMS: SortableListItem[] = [
  { id: 'R-01', title: '看板拖拽排序与跨列流转', team: '协作', teamHue: 'periwinkle', effort: 12, impact: 9 },
  { id: 'R-02', title: '行情与交易卡片套件', team: '金融', teamHue: 'mint', effort: 18, impact: 8 },
  { id: 'R-03', title: 'Typeset 长文排版预设', team: '文档', teamHue: 'aqua', effort: 6, impact: 7 },
  { id: 'R-04', title: '表格虚拟滚动与列固定', team: '数据', teamHue: 'sky', effort: 15, impact: 8 },
  { id: 'R-05', title: 'AI 产物多版本对比视图', team: '智能体', teamHue: 'lilac', effort: 10, impact: 6 },
  { id: 'R-06', title: '主题编辑器与 Token 导出', team: '设计', teamHue: 'peach', effort: 14, impact: 5 },
]

function SortableRow({
  item,
  index,
  committed,
}: {
  item: SortableListItem
  index: number
  committed: boolean
}) {
  const { ref, handleRef, isDragging } = useSortable({ id: item.id, index })

  return (
    <li
      ref={ref}
      data-dragging={isDragging || undefined}
      className={cn(
        'flex items-center gap-3 rounded-inner bg-glaze-n25 py-2.5 pr-4 pl-2 transition-[opacity,box-shadow] duration-150',
        'data-dragging:bg-glaze-n0 data-dragging:shadow-glaze-overlay data-dragging:ring-2 data-dragging:ring-glaze-periwinkle-300',
        !committed && !isDragging && 'opacity-60',
      )}
    >
      <button
        ref={handleRef}
        type="button"
        aria-label={`拖拽调整「${item.title}」的优先级`}
        className="inline-flex h-9 w-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-full text-glaze-n500 outline-none hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 active:cursor-grabbing"
      >
        <DotsSixVertical size={18} weight="bold" />
      </button>

      <span
        className={cn(
          'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-glaze-mono text-[12px] font-bold',
          committed ? 'bg-glaze-inverse text-glaze-on-inverse' : 'bg-glaze-n100 text-glaze-n700',
        )}
      >
        {index + 1}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-[13.5px] font-bold text-glaze-n900">{item.title}</span>
        <div className="flex items-center gap-2 text-[11.5px] text-glaze-n600">
          <HueTag hue={item.teamHue} size="xs">
            {item.team}
          </HueTag>
          <span className="font-glaze-mono">{item.id}</span>
          <span>影响力 {item.impact}</span>
        </div>
      </div>

      <span className="shrink-0 font-glaze-mono text-[12.5px] font-bold text-glaze-n900 tabular-nums">
        {item.effort} 人日
      </span>
      <StatusPill
        status={committed ? 'normal' : 'disabled'}
        label={committed ? '本季承诺' : '候补'}
        showDot={false}
        size="sm"
        className="hidden sm:inline-flex"
      />
    </li>
  )
}

export function SortableListBlock({
  title = '季度路线图优先级',
  subtitle = '拖拽手柄调整顺序，容量从上往下依次占用',
  items: initialItems = DEFAULT_ITEMS,
  capacity = 48,
  onSave,
  className,
}: SortableListBlockProps) {
  const toast = useToast()
  const [items, setItems] = React.useState(initialItems)
  const snapshot = React.useRef(items)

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
    <Tile tone="white" size="f" className={cn('justify-start gap-4 p-5', className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[18px] font-extrabold text-glaze-sky-900">{title}</span>
          <span className="text-[12.5px] text-glaze-n600">{subtitle}</span>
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
              toast({ title: '优先级已保存', description: `本季承诺 ${committedIds.size} 项，共 ${used} 人日`, status: 'normal' })
            }}
          >
            <FloppyDisk size={14} weight="bold" />
            <span>保存排序</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <DragDropProvider
          onDragStart={() => {
            snapshot.current = items
          }}
          onDragOver={(event) => setItems((prev) => move(prev, event))}
          onDragEnd={(event) => {
            if (event.canceled) setItems(snapshot.current)
          }}
        >
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {items.map((item, index) => (
              <SortableRow key={item.id} item={item} index={index} committed={committedIds.has(item.id)} />
            ))}
          </ol>
        </DragDropProvider>

        <aside className="flex flex-col gap-4 rounded-inner bg-glaze-periwinkle-50 p-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-semibold text-glaze-periwinkle-700">季度研发容量</span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-glaze-display text-[30px] leading-none font-extrabold text-glaze-periwinkle-900 tabular-nums">
                {used}
              </span>
              <span className="text-[13px] font-semibold text-glaze-periwinkle-700">/ {capacity} 人日</span>
            </div>
          </div>
          <Progress value={used} max={capacity} hue="periwinkle" height="md" />
          <dl className="m-0 grid grid-cols-2 gap-2 text-[12px]">
            <div className="rounded-control bg-glaze-n0 p-3">
              <dt className="text-glaze-n600">本季承诺</dt>
              <dd className="m-0 mt-1 font-glaze-display text-[18px] font-extrabold text-glaze-n900">
                {committedIds.size} 项
              </dd>
            </div>
            <div className="rounded-control bg-glaze-n0 p-3">
              <dt className="text-glaze-n600">候补</dt>
              <dd className="m-0 mt-1 font-glaze-display text-[18px] font-extrabold text-glaze-n900">
                {items.length - committedIds.size} 项
              </dd>
            </div>
          </dl>
          <p className="m-0 text-[12px] leading-relaxed text-glaze-periwinkle-700">
            聚焦手柄后可用空格拾起、方向键移动、再次空格放下，Esc 取消。
          </p>
        </aside>
      </div>
    </Tile>
  )
}
