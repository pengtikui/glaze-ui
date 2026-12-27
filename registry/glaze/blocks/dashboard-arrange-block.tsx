import * as React from 'react'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import {
  ArrowsHorizontalIcon,
  ArrowsOutCardinalIcon,
  EyeSlashIcon,
  PencilSimpleIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { Progress } from '@/components/ui/progress'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { TILE_THEMES, alpha, type Hue, type TileTone } from '@/lib/tokens'

export type DashboardArrangeBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'drag'>

export type DashboardWidgetKind = 'metric' | 'spark' | 'progress' | 'bars'

export interface DashboardWidget {
  /** Unique card ID */
  id: string
  /** Card title */
  title: string
  /** Display variant */
  kind: DashboardWidgetKind
  /** Card width: `s` spans 1 column, `w` spans 2 */
  size: 's' | 'w'
  /** Card tone */
  tone?: TileTone
  /** Key metric value */
  value: string
  /** Secondary text or period-over-period change */
  caption?: string
  /** Trend data points for the `spark` variant */
  points?: number[]
  /** Progress percentage for the `progress` variant (0–100) */
  percent?: number
  /** Share bar data for the `bars` variant */
  bars?: { label: string; percent: number; hue: Hue }[]
}

export interface DashboardArrangeBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange' | 'hidden'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Dashboard cards in order; pass it together with onWidgetsChange to control the list */
  widgets?: DashboardWidget[]
  /** Dashboard cards the block starts with when it manages the list itself */
  defaultWidgets?: DashboardWidget[]
  /** Called with the next list when a card is dragged to a new place or resized */
  onWidgetsChange?: (widgets: DashboardWidget[], eventDetails: DashboardArrangeBlockChangeEventDetails) => void
  /** IDs of cards in the hidden tray; pass it together with onHiddenChange to control them */
  hidden?: string[]
  /** IDs of cards moved to the hidden tray on first render */
  defaultHidden?: string[]
  /** Called with the next IDs when a card is hidden or put back */
  onHiddenChange?: (hidden: string[], eventDetails: DashboardArrangeBlockChangeEventDetails) => void
  /** Called when edit mode exits, with the order and width of the visible cards */
  onLayoutChange?: (layout: { id: string; size: 's' | 'w' }[]) => void
}

const DEFAULT_WIDGETS: DashboardWidget[] = [
  { id: 'mrr', title: '月度经常性收入', kind: 'metric', size: 's', value: '¥153.4万', caption: '环比 +18.4%' },
  { id: 'active', title: '活跃团队趋势', kind: 'spark', size: 'w', tone: 'sky', value: '3,412', caption: '近 12 周', points: [22, 26, 24, 31, 35, 33, 40, 44, 42, 51, 56, 62] },
  { id: 'quota', title: 'API 配额消耗', kind: 'progress', size: 's', value: '68%', caption: '6.8M / 10M 次调用', percent: 68 },
  { id: 'channels', title: '新签渠道占比', kind: 'bars', size: 'w', value: '684 单', bars: [
    { label: '自然流量', percent: 46, hue: 'periwinkle' },
    { label: '合作伙伴', percent: 31, hue: 'aqua' },
    { label: '付费投放', percent: 23, hue: 'peach' },
  ] },
  { id: 'latency', title: 'P95 接口延迟', kind: 'spark', size: 's', tone: 'ink', value: '182 ms', caption: '目标 ≤ 200 ms', points: [210, 198, 204, 190, 186, 192, 182] },
  { id: 'tickets', title: '待处理工单', kind: 'metric', size: 's', tone: 'mint', value: '24', caption: '较昨日 -6' },
  { id: 'nps', title: 'NPS', kind: 'metric', size: 's', tone: 'lemon', value: '62', caption: '样本 1,420 份' },
  { id: 'churn', title: '月度流失率', kind: 'progress', size: 's', value: '0.84%', caption: '警戒线 1.5%', percent: 56 },
]

function WidgetBody({ widget }: { widget: DashboardWidget }) {
  const tone = widget.tone ?? 'white'
  const theme = TILE_THEMES[tone]

  return (
    <>
      <span className="truncate pe-16 text-sm leading-5 font-medium" style={{ color: theme.soft }}>
        {widget.title}
      </span>
      <div className="flex items-baseline gap-2">
        <span className="font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums">
          {widget.value}
        </span>
        {widget.kind !== 'bars' && widget.caption && (
          <span className="truncate text-xs font-medium" style={{ color: theme.soft }}>
            <bdi>{widget.caption}</bdi>
          </span>
        )}
      </div>

      {widget.kind === 'metric' && (
        <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: theme.accent }} />
      )}
      {widget.kind === 'spark' && widget.points && (
        <SparkChart data={widget.points} variant="area" tone={tone} label={widget.title} className="h-11" />
      )}
      {widget.kind === 'progress' && (
        <Progress
          aria-label={widget.title}
          value={widget.percent ?? 0}
          size="md"
        />
      )}
      {widget.kind === 'bars' && (
        <div className="flex flex-col gap-2">
          {widget.bars?.map((bar) => (
            <div key={bar.label} className="flex items-center gap-2.5 text-xs">
              <span className="w-16 shrink-0 truncate" style={{ color: theme.soft }}>
                {bar.label}
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: theme.track }}>
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${bar.percent}%`, backgroundColor: `var(--glaze-${bar.hue}-500)` }}
                />
              </span>
              <span className="w-9 shrink-0 text-end font-glaze-mono font-bold tabular-nums">{bar.percent}%</span>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function SortableWidget({
  widget,
  index,
  editing,
  onHide,
  onResize,
}: {
  widget: DashboardWidget
  index: number
  editing: boolean
  onHide: (event: React.MouseEvent) => void
  onResize: (event: React.MouseEvent) => void
}) {
  const { ref, handleRef, isDragging } = useSortable({ id: widget.id, index, disabled: !editing })
  const tone = widget.tone ?? 'white'
  const theme = TILE_THEMES[tone]
  const chip = {
    backgroundColor: alpha(theme.ink, theme.dark ? 14 : 8),
    color: theme.ink,
  }
  const chipClass =
    'glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500'

  return (
    <Tile
      ref={ref}
      tone={tone}
      size={widget.size}
      data-dragging={isDragging || undefined}
      className={cn(
        'min-h-42 gap-3 p-5 transition-shadow duration-150',
        'data-dragging:z-10 data-dragging:shadow-glaze-overlay',
        editing && 'outline-2 outline-offset-[-2px] outline-glaze-accent-300 outline-dashed',
      )}
    >
      {editing && (
        <div className="absolute top-3 end-3 flex items-center gap-1">
          <button
            type="button"
            aria-label={`切换「${widget.title}」宽度`}
            onClick={onResize}
            className={chipClass}
            style={chip}
          >
            <ArrowsHorizontalIcon size={14} weight="bold" />
          </button>
          <button
            type="button"
            aria-label={`隐藏「${widget.title}」`}
            onClick={onHide}
            className={chipClass}
            style={chip}
          >
            <EyeSlashIcon size={14} weight="bold" />
          </button>
          <button
            ref={handleRef}
            type="button"
            aria-label={`拖拽移动「${widget.title}」`}
            className={cn(chipClass, 'cursor-grab touch-none active:cursor-grabbing')}
            style={chip}
          >
            <ArrowsOutCardinalIcon size={14} weight="bold" />
          </button>
        </div>
      )}
      <WidgetBody widget={widget} />
    </Tile>
  )
}

export function DashboardArrangeBlock({
  title = '经营概览',
  subtitle,
  widgets: widgetsProp,
  defaultWidgets = DEFAULT_WIDGETS,
  onWidgetsChange,
  hidden: hiddenProp,
  defaultHidden = ['churn'],
  onHiddenChange,
  onLayoutChange,
  className,
  ...props
}: DashboardArrangeBlockProps) {
  const toast = useToast()
  const [widgets, setWidgets] = useControllableState<DashboardWidget[], DashboardArrangeBlockChangeEventDetails>(
    widgetsProp,
    defaultWidgets,
    onWidgetsChange,
  )
  const [hidden, setHidden] = useControllableState<string[], DashboardArrangeBlockChangeEventDetails>(
    hiddenProp,
    defaultHidden,
    onHiddenChange,
  )
  const [editing, setEditing] = React.useState(false)

  const visible = widgets.filter((w) => !hidden.includes(w.id))
  const tray = widgets.filter((w) => hidden.includes(w.id))

  const toggleEditing = () => {
    if (editing) {
      onLayoutChange?.(visible.map(({ id, size }) => ({ id, size })))
      toast({ title: '布局已保存', status: 'normal' })
    }
    setEditing(!editing)
  }

  return (
    <section
      data-slot="dashboard-arrange-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-sm leading-5 text-glaze-n600">{subtitle}</span>}
        </div>
        <Button size="sm" variant={editing ? 'primary' : 'secondary'} onClick={toggleEditing}>
          <PencilSimpleIcon size={14} weight="bold" />
          <span>{editing ? '完成' : '编辑布局'}</span>
        </Button>
      </div>

      <DragDropProvider
        onDragEnd={(event) => {
          if (event.canceled) return
          // Reorder within the visible subset, then keep hidden widgets at the end.
          setWidgets([...move(visible, event), ...tray], createChangeEventDetails('drag', event.nativeEvent))
        }}
      >
        <Grid>
          {visible.map((widget, index) => (
            <SortableWidget
              key={widget.id}
              widget={widget}
              index={index}
              editing={editing}
              onHide={(event) => setHidden([...hidden, widget.id], createChangeEventDetails('item-press', event))}
              onResize={(event) =>
                setWidgets(
                  widgets.map((w) => (w.id === widget.id ? { ...w, size: w.size === 's' ? 'w' : 's' } : w)),
                  createChangeEventDetails('item-press', event),
                )
              }
            />
          ))}
        </Grid>
      </DragDropProvider>

      {editing && (
        <div className="flex flex-wrap items-center gap-2 rounded-inner bg-glaze-n0 p-3">
          <span className="px-1.5 text-xs font-medium text-glaze-n600">已隐藏</span>
          {tray.length === 0 && <span className="text-xs text-glaze-n600">无</span>}
          {tray.map((widget) => (
            <button
              key={widget.id}
              type="button"
              onClick={(event) =>
                setHidden(
                  hidden.filter((id) => id !== widget.id),
                  createChangeEventDetails('item-press', event),
                )
              }
              className="glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n25 px-3 text-xs font-medium text-glaze-n900 outline-none transition-colors hover:bg-glaze-accent-100 hover:text-glaze-accent-900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
            >
              <PlusIcon size={14} weight="bold" />
              <span>{widget.title}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
