import * as React from 'react'
import { ArrowCounterClockwiseIcon, FloppyDiskIcon, SortAscendingIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Progress } from '@/components/ui/progress'
import {
  SortableList,
  SortableListHandle,
  SortableListItem,
  type SortableListChangeEventDetails,
} from '@/components/ui/sortable-list'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

/** `item-press` from the sort and reset buttons; the rest comes from moving a row */
export type SortableListBlockChangeEventDetails = ChangeEventDetails<'item-press'> | SortableListChangeEventDetails

export interface PriorityItem {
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
  /** Items in priority order; pass it together with onItemsChange to control the list */
  items?: PriorityItem[]
  /** Items the block starts with when it manages the list itself */
  defaultItems?: PriorityItem[]
  /** Called with the next list when items are dragged, sorted by impact or reset */
  onItemsChange?: (items: PriorityItem[], eventDetails: SortableListBlockChangeEventDetails) => void
  /** Total available capacity (person-days); items beyond it are marked as backlog */
  capacity?: number
  /** Called on save with the sorted item IDs */
  onSave?: (orderedIds: string[]) => void
}

const DEFAULT_ITEMS: PriorityItem[] = [
  { id: 'R-01', title: '多人协作看板', team: '协作', teamHue: 'periwinkle', effort: 12, impact: 9 },
  { id: 'R-02', title: '基金定投', team: '金融', teamHue: 'mint', effort: 18, impact: 8 },
  { id: 'R-03', title: '帮助中心改版', team: '文档', teamHue: 'aqua', effort: 6, impact: 7 },
  { id: 'R-04', title: '报表导出提速', team: '数据', teamHue: 'sky', effort: 15, impact: 8 },
  { id: 'R-05', title: '智能客服接入', team: '智能体', teamHue: 'lilac', effort: 10, impact: 6 },
  { id: 'R-06', title: '品牌主题定制', team: '设计', teamHue: 'peach', effort: 14, impact: 5 },
]

function PriorityRow({ item, index, committed }: { item: PriorityItem; index: number; committed: boolean }) {
  return (
    <SortableListItem
      value={item.id}
      className={cn('transition-[opacity,box-shadow]', !committed && 'opacity-60 data-dragging:opacity-100')}
    >
      <SortableListHandle />

      <span
        className={cn(
          'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-medium',
          committed ? 'bg-glaze-inverse text-glaze-on-inverse' : 'bg-glaze-n100 text-glaze-n700',
        )}
      >
        {index + 1}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-sm font-semibold text-glaze-n900">{item.title}</span>
        <div className="flex items-center gap-2 text-xs text-glaze-n600">
          <HueTag hue={item.teamHue} size="xs">
            {item.team}
          </HueTag>
          <span className="font-glaze-mono">{item.id}</span>
          <span>影响力 {item.impact}</span>
        </div>
      </div>

      <span className="shrink-0 text-sm font-semibold text-glaze-n900">{item.effort} 人日</span>
      <StatusPill
        status={committed ? 'normal' : 'disabled'}
        showDot={false}
        size="sm"
        className="hidden sm:inline-flex"
      >
        {committed ? '已排期' : '候补'}
      </StatusPill>
    </SortableListItem>
  )
}

export function SortableListBlock({
  title = '季度路线图',
  subtitle,
  items: itemsProp,
  defaultItems = DEFAULT_ITEMS,
  onItemsChange,
  capacity = 48,
  onSave,
  className,
  ...props
}: SortableListBlockProps) {
  const toast = useToast()
  const [items, setItems] = useControllableState<PriorityItem[], SortableListBlockChangeEventDetails>(
    itemsProp,
    defaultItems,
    onItemsChange,
  )
  // The order the block first rendered with; "restore default" goes back to it
  const [initialItems] = React.useState(items)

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
          <span className="font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-sm leading-5 text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={(event) =>
              setItems(
                [...items].sort((a, b) => b.impact - a.impact),
                createChangeEventDetails('item-press', event),
              )
            }
          >
            <SortAscendingIcon size={14} weight="bold" />
            <span>按影响力排序</span>
          </Button>
          <Button
            size="sm"
            variant="secondary"
            disabled={!dirty}
            onClick={(event) => setItems(initialItems, createChangeEventDetails('item-press', event))}
          >
            <ArrowCounterClockwiseIcon size={14} weight="bold" />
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
            <FloppyDiskIcon size={14} weight="bold" />
            <span>保存</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <SortableList
          items={items}
          onItemsChange={setItems}
          itemToStringLabel={(item) => item.title}
        >
          {items.map((item, index) => (
            <PriorityRow key={item.id} item={item} index={index} committed={committedIds.has(item.id)} />
          ))}
        </SortableList>

        <aside className="flex flex-col gap-4 rounded-inner bg-glaze-periwinkle-50 p-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-glaze-periwinkle-700">季度研发容量</span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-glaze-display text-3xl leading-9 font-bold tracking-tight text-glaze-periwinkle-900 tabular-nums">
                {used}
              </span>
              <span className="text-sm leading-5 font-semibold text-glaze-periwinkle-700">/ {capacity} 人日</span>
            </div>
          </div>
          <Progress value={used} max={capacity} hue="periwinkle" size="md" />
          <dl className="m-0 grid grid-cols-2 gap-2 text-xs leading-4">
            <div className="rounded-control bg-glaze-n0 p-3">
              <dt className="text-glaze-n600">已排期</dt>
              <dd className="m-0 mt-1 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
                {committedIds.size} 项
              </dd>
            </div>
            <div className="rounded-control bg-glaze-n0 p-3">
              <dt className="text-glaze-n600">候补</dt>
              <dd className="m-0 mt-1 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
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
