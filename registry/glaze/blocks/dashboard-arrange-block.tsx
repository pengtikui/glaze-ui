import * as React from 'react'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import {
  ArrowsHorizontal,
  ArrowsOutCardinal,
  EyeSlash,
  PencilSimple,
  Plus,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { Progress } from '@/components/ui/progress'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, alpha, type Hue, type TileTone } from '@/lib/tokens'

export type DashboardWidgetKind = 'metric' | 'spark' | 'progress' | 'bars'

export interface DashboardWidget {
  id: string
  title: string
  kind: DashboardWidgetKind
  /** `s` spans one grid column, `w` spans two. */
  size: 's' | 'w'
  tone?: TileTone
  value: string
  /** Secondary line: delta, target or caption. */
  caption?: string
  /** `spark`: trend points. */
  points?: number[]
  /** `progress`: 0–100. */
  percent?: number
  /** `bars`: labelled shares (0–100). */
  bars?: { label: string; percent: number; hue: Hue }[]
}

export interface DashboardArrangeBlockProps {
  title?: string
  widgets?: DashboardWidget[]
  /** Ids hidden into the widget tray on first render. */
  defaultHidden?: string[]
  /** Fired when the user leaves edit mode, with the visible widgets in order. */
  onLayoutChange?: (layout: { id: string; size: 's' | 'w' }[]) => void
  className?: string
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
  { id: 'nps', title: '客户满意度 NPS', kind: 'metric', size: 's', tone: 'lemon', value: '62', caption: '样本 1,420 份' },
  { id: 'churn', title: '月度流失率', kind: 'progress', size: 's', value: '0.84%', caption: '警戒线 1.5%', percent: 56 },
]

function WidgetBody({ widget }: { widget: DashboardWidget }) {
  const tone = widget.tone ?? 'white'
  const theme = TILE_THEMES[tone]

  return (
    <>
      <span className="truncate pr-16 text-[13px] font-medium" style={{ color: theme.soft }}>
        {widget.title}
      </span>
      <div className="flex items-baseline gap-2">
        <span className="font-glaze-display text-[32px] leading-9 font-extrabold tracking-[-0.02em] tabular-nums">
          {widget.value}
        </span>
        {widget.kind !== 'bars' && widget.caption && (
          <span className="truncate text-[12px] font-medium" style={{ color: theme.soft }}>
            {widget.caption}
          </span>
        )}
      </div>

      {widget.kind === 'metric' && (
        <div className="h-1.5 w-12 rounded-full" style={{ backgroundColor: theme.accent }} />
      )}
      {widget.kind === 'spark' && widget.points && (
        <SparkChart data={widget.points} variant="area" tone={tone} label={widget.title} height={44} />
      )}
      {widget.kind === 'progress' && (
        <Progress
          value={widget.percent ?? 0}
          height="md"
          trackColor={theme.track}
          barColor={theme.accent}
        />
      )}
      {widget.kind === 'bars' && (
        <div className="flex flex-col gap-2">
          {widget.bars?.map((bar) => (
            <div key={bar.label} className="flex items-center gap-2.5 text-[12px]">
              <span className="w-16 shrink-0 truncate" style={{ color: theme.soft }}>
                {bar.label}
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: theme.track }}>
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${bar.percent}%`, backgroundColor: `var(--glaze-${bar.hue}-500)` }}
                />
              </span>
              <span className="w-9 shrink-0 text-right font-glaze-mono font-bold tabular-nums">{bar.percent}%</span>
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
  onHide: () => void
  onResize: () => void
}) {
  const { ref, handleRef, isDragging } = useSortable({ id: widget.id, index, disabled: !editing })
  const tone = widget.tone ?? 'white'
  const theme = TILE_THEMES[tone]
  const chip = {
    backgroundColor: theme.dark ? 'rgba(255,255,255,0.14)' : alpha(theme.ink, 8),
    color: theme.ink,
  }
  const chipClass =
    'inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500'

  return (
    <Tile
      ref={ref}
      tone={tone}
      size={widget.size}
      padding="compact"
      data-dragging={isDragging || undefined}
      className={cn(
        'min-h-[168px] transition-shadow duration-150',
        'data-dragging:z-10 data-dragging:shadow-glaze-overlay',
        editing && 'outline-2 outline-offset-[-2px] outline-glaze-periwinkle-300 outline-dashed',
      )}
    >
      {editing && (
        <div className="absolute top-3 right-3 flex items-center gap-1">
          <button
            type="button"
            aria-label={`切换「${widget.title}」宽度`}
            onClick={onResize}
            className={chipClass}
            style={chip}
          >
            <ArrowsHorizontal size={14} weight="bold" />
          </button>
          <button
            type="button"
            aria-label={`隐藏「${widget.title}」`}
            onClick={onHide}
            className={chipClass}
            style={chip}
          >
            <EyeSlash size={14} weight="bold" />
          </button>
          <button
            ref={handleRef}
            type="button"
            aria-label={`拖拽移动「${widget.title}」`}
            className={cn(chipClass, 'cursor-grab touch-none active:cursor-grabbing')}
            style={chip}
          >
            <ArrowsOutCardinal size={14} weight="bold" />
          </button>
        </div>
      )}
      <WidgetBody widget={widget} />
    </Tile>
  )
}

export function DashboardArrangeBlock({
  title = '经营概览',
  widgets: initialWidgets = DEFAULT_WIDGETS,
  defaultHidden = ['churn'],
  onLayoutChange,
  className,
}: DashboardArrangeBlockProps) {
  const toast = useToast()
  const [widgets, setWidgets] = React.useState(initialWidgets)
  const [hidden, setHidden] = React.useState<string[]>(defaultHidden)
  const [editing, setEditing] = React.useState(false)

  const visible = widgets.filter((w) => !hidden.includes(w.id))
  const tray = widgets.filter((w) => hidden.includes(w.id))

  const toggleEditing = () => {
    if (editing) {
      onLayoutChange?.(visible.map(({ id, size }) => ({ id, size })))
      toast({ title: '看板布局已保存', description: `共 ${visible.length} 个组件`, status: 'normal' })
    }
    setEditing(!editing)
  }

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[18px] font-extrabold text-glaze-sky-900">{title}</span>
          <span className="text-[12.5px] text-glaze-n600">
            {editing ? '拖拽右上角手柄重排，可切换宽度或隐藏组件' : '进入编辑模式后可自由编排组件'}
          </span>
        </div>
        <Button size="sm" variant={editing ? 'primary' : 'secondary'} onClick={toggleEditing}>
          <PencilSimple size={14} weight="bold" />
          <span>{editing ? '完成编排' : '编辑布局'}</span>
        </Button>
      </div>

      <DragDropProvider
        onDragEnd={(event) => {
          if (event.canceled) return
          // Reorder within the visible subset, then keep hidden widgets at the end.
          setWidgets((prev) => {
            const shown = prev.filter((w) => !hidden.includes(w.id))
            const rest = prev.filter((w) => hidden.includes(w.id))
            return [...move(shown, event), ...rest]
          })
        }}
      >
        <Grid>
          {visible.map((widget, index) => (
            <SortableWidget
              key={widget.id}
              widget={widget}
              index={index}
              editing={editing}
              onHide={() => setHidden((prev) => [...prev, widget.id])}
              onResize={() =>
                setWidgets((prev) =>
                  prev.map((w) => (w.id === widget.id ? { ...w, size: w.size === 's' ? 'w' : 's' } : w)),
                )
              }
            />
          ))}
        </Grid>
      </DragDropProvider>

      {editing && (
        <div className="flex flex-wrap items-center gap-2 rounded-inner bg-glaze-n0 p-3">
          <span className="px-1.5 text-[12px] font-semibold text-glaze-n600">组件库</span>
          {tray.length === 0 && <span className="text-[12px] text-glaze-n500">所有组件均已展示</span>}
          {tray.map((widget) => (
            <button
              key={widget.id}
              type="button"
              onClick={() => setHidden((prev) => prev.filter((id) => id !== widget.id))}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n25 px-3 text-[12px] font-semibold text-glaze-n900 outline-none transition-colors hover:bg-glaze-periwinkle-100 hover:text-glaze-periwinkle-900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500"
            >
              <Plus size={13} weight="bold" />
              <span>{widget.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
