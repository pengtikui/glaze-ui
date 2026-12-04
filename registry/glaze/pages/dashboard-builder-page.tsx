import * as React from 'react'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import {
  ArrowCounterClockwise,
  ArrowsOutCardinal,
  EyeSlash,
  PencilSimple,
  SquaresFour,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { ActivityFeedCard } from '@/components/cards/activity-feed-card'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { BudgetMeterCard } from '@/components/cards/budget-meter-card'
import { DonutChartCard } from '@/components/cards/donut-chart-card'
import { DualSeriesTrendCard } from '@/components/cards/dual-series-trend-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import { MetricCard } from '@/components/cards/metric-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { RatingCard } from '@/components/cards/rating-card'
import { Button } from '@/components/ui/button'
import { Drawer } from '@/components/ui/drawer'
import { Grid } from '@/components/ui/grid'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/components/ui/toast'
import type { TileSize } from '@/lib/tokens'

interface BuilderWidget {
  id: string
  title: string
  size: TileSize
  render: () => React.ReactNode
}

const WIDGETS: BuilderWidget[] = [
  {
    id: 'kpi',
    title: '核心 KPI 指标带',
    size: 'f',
    render: () => (
      <KpiStripCard
        metrics={[
          { label: '月度经常性收入 MRR', value: '¥153.4万', delta: '+18.4%', status: 'normal', sub: '目标达成率 109%' },
          { label: '付费企业客户', value: '1,284', delta: '+64 家', status: 'normal', sub: '本月新增 72 · 流失 8' },
          { label: '净留存率 NRR', value: '124.2%', delta: '+3.1%', status: 'info', sub: '大客户增购强劲' },
          { label: '平均回本周期', value: '7.4 月', delta: '-0.8 月', status: 'normal', sub: '优于行业中位数' },
        ]}
      />
    ),
  },
  {
    id: 'traffic',
    title: '吞吐趋势',
    size: 'w',
    render: () => (
      <AreaTrendCard
        title="本周吞吐趋势"
        summary="4.2k req/s · +18%"
        points={[18, 26, 22, 34, 30, 42, 39, 48]}
        axisLabels={['周一', '周三', '周五', '周日']}
      />
    ),
  },
  {
    id: 'requests',
    title: '今日请求',
    size: 's',
    render: () => <MetricCard tone="sky" label="今日请求" value="48.2" unit="k" />,
  },
  {
    id: 'storage',
    title: '存储占用',
    size: 's',
    render: () => <ProgressCard tone="peach" label="存储已用" percent={71} description="11.4 TB / 共 16 TB" />,
  },
  {
    id: 'sources',
    title: '流量来源占比',
    size: 'l',
    render: () => (
      <DonutChartCard
        title="流量来源占比"
        totalValue="100%"
        totalLabel="总访问"
        segments={[
          { name: '自然搜索', value: 44, display: '44%', color: 'var(--glaze-periwinkle-500)' },
          { name: '直接访问', value: 28, display: '28%', color: 'var(--glaze-aqua-500)' },
          { name: '社区推荐', value: 18, display: '18%', color: 'var(--glaze-peach-500)' },
          { name: '其他', value: 10, display: '10%', color: 'var(--glaze-rose-500)' },
        ]}
      />
    ),
  },
  {
    id: 'funnel',
    title: '线索转化漏斗',
    size: 't',
    render: () => (
      <FunnelCard
        tone="periwinkle"
        title="线索转化漏斗"
        steps={[
          { label: '官网自然访问', count: '48,200', pct: 100 },
          { label: '注册免费试用', count: '5,420', pct: 64 },
          { label: '激活核心工作流', count: '2,180', pct: 42 },
          { label: '转化付费订阅', count: '684', pct: 24 },
        ]}
      />
    ),
  },
  {
    id: 'leaderboard',
    title: '大客户成单排行',
    size: 't',
    render: () => (
      <LeaderboardCard
        title="大客户成单排行"
        entries={[
          { name: '星尘科技', initials: '星', hue: 'periwinkle', score: '¥42.0万', sub: '企业版 · 300 席' },
          { name: '蔚蓝能源', initials: '蔚', hue: 'sky', score: '¥36.5万', sub: '私有化集群' },
          { name: '清风医疗', initials: '清', hue: 'mint', score: '¥28.0万', sub: '企业版 · 180 席' },
          { name: '极光物流', initials: '极', hue: 'peach', score: '¥21.8万', sub: '专业版升级' },
        ]}
      />
    ),
  },
  {
    id: 'cashflow',
    title: '现金流对比',
    size: 'w',
    render: () => (
      <DualSeriesTrendCard
        label="月度现金流入 vs 运营成本"
        seriesA={{ name: '现金流入', color: 'var(--glaze-mint-500)', data: [82, 95, 112, 108, 134, 153], current: '¥153万' }}
        seriesB={{ name: '运营成本', color: 'var(--glaze-peach-500)', data: [64, 68, 72, 75, 79, 84], current: '¥84万' }}
      />
    ),
  },
  {
    id: 'budget',
    title: '投放预算',
    size: 'w',
    render: () => (
      <BudgetMeterCard
        label="Q4 市场投放预算消耗"
        spent={384000}
        budget={500000}
        categories={[
          { name: '内容营销', amount: '¥16.2万', hue: 'sky' },
          { name: '开发者活动', amount: '¥12.8万', hue: 'lilac' },
          { name: '搜索投放', amount: '¥9.4万', hue: 'peach' },
        ]}
      />
    ),
  },
  {
    id: 'nps',
    title: '客户满意度',
    size: 's',
    render: () => <RatingCard tone="lemon" label="客户满意度 NPS" score="4.92" reviews="基于 1,420 份有效问卷" />,
  },
  {
    id: 'activity',
    title: '团队动态',
    size: 'l',
    render: () => (
      <ActivityFeedCard
        title="团队最新动态"
        feed={[
          { user: '林一', initials: '林', hue: 'rose', action: '合并了', target: 'PR #142 看板拖拽', time: '5 分钟前' },
          { user: '周舟', initials: '周', hue: 'aqua', action: '更新了', target: '行情卡片规范', time: '22 分钟前' },
          { user: '吴越', initials: '吴', hue: 'peach', action: '发布了', target: 'Typeset 文档页', time: '1 小时前' },
          { user: '陈晨', initials: '陈', hue: 'lemon', action: '通过了', target: '暗色模式回归测试', time: '2 小时前' },
        ]}
      />
    ),
  },
]

const DEFAULT_ORDER = WIDGETS.map((w) => w.id)
const DEFAULT_HIDDEN = ['activity']
const STORAGE_KEY = 'glaze-dashboard-builder'
const WIDGET_MAP = new Map(WIDGETS.map((w) => [w.id, w]))

const SIZE_CLASS: Record<TileSize, string> = {
  s: 'glaze-size-s',
  w: 'glaze-size-w',
  t: 'glaze-size-t',
  l: 'glaze-size-l',
  f: 'glaze-size-f',
}

interface Layout {
  order: string[]
  hidden: string[]
}

function readLayout(): Layout {
  const fallback = { order: DEFAULT_ORDER, hidden: DEFAULT_HIDDEN }
  if (typeof window === 'undefined') return fallback
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null') as Layout | null
    if (!saved) return fallback
    // Drop ids that no longer exist and append widgets added since the layout was saved.
    const order = saved.order.filter((id) => WIDGET_MAP.has(id))
    return {
      order: [...order, ...DEFAULT_ORDER.filter((id) => !order.includes(id))],
      hidden: saved.hidden.filter((id) => WIDGET_MAP.has(id)),
    }
  } catch {
    return fallback
  }
}

function SortableSlot({
  widget,
  index,
  editing,
  onHide,
}: {
  widget: BuilderWidget
  index: number
  editing: boolean
  onHide: () => void
}) {
  const { ref, handleRef, isDragging } = useSortable({ id: widget.id, index, disabled: !editing })

  return (
    <div
      ref={ref}
      data-dragging={isDragging || undefined}
      className={cn(
        SIZE_CLASS[widget.size],
        // The card keeps its own Tile; the slot owns the grid span and stretches it.
        'relative flex rounded-tile [&>[data-tone]]:min-w-0 [&>[data-tone]]:flex-1',
        'data-dragging:z-10 data-dragging:shadow-glaze-overlay',
      )}
    >
      {widget.render()}
      {editing && (
        <>
          {/* Covers the card while editing: blocks inner controls and serves as the drag surface. */}
          <button
            ref={handleRef}
            type="button"
            aria-label={`拖拽移动「${widget.title}」`}
            className="absolute inset-0 z-10 cursor-grab touch-none rounded-tile bg-transparent outline-2 outline-offset-[-2px] outline-glaze-periwinkle-300 outline-dashed focus-visible:outline-glaze-periwinkle-500 focus-visible:outline-solid active:cursor-grabbing"
          />
          <div className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-1.5">
            <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-glaze-inverse px-3 text-[11.5px] font-semibold text-glaze-on-inverse">
              <ArrowsOutCardinal size={13} weight="bold" />
              {widget.title}
            </span>
            <button
              type="button"
              aria-label={`隐藏「${widget.title}」`}
              onClick={onHide}
              className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-glaze-inverse text-glaze-on-inverse outline-none hover:bg-glaze-inverse-hover focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500"
            >
              <EyeSlash size={14} weight="bold" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export function DashboardBuilderPage() {
  const toast = useToast()
  const [layout, setLayout] = React.useState<Layout>(readLayout)
  const [editing, setEditing] = React.useState(false)
  const [libraryOpen, setLibraryOpen] = React.useState(false)

  const visible = layout.order.filter((id) => !layout.hidden.includes(id) && WIDGET_MAP.has(id))

  const update = (next: Layout) => {
    setLayout(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Storage may be unavailable (private mode); the layout then lasts for this visit only.
    }
  }

  const setHidden = (id: string, hide: boolean) =>
    update({
      ...layout,
      hidden: hide ? [...layout.hidden, id] : layout.hidden.filter((item) => item !== id),
    })

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold tracking-[0.06em] text-glaze-n600">
            PAGE 17 · DASH.DND · 可拖拽编排的数据看板
          </span>
          <h1 className="m-0 font-glaze-display text-[36px] leading-11 font-extrabold tracking-[-0.02em] text-glaze-sky-900 sm:text-[40px]">
            我的经营看板
          </h1>
          <p className="m-0 text-[15px] text-glaze-n700">
            进入编辑模式后拖拽卡片重排，在组件库中按需显示或隐藏，布局自动保存在本机
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <StatusPill
            status={editing ? 'warning' : 'normal'}
            label={editing ? '编辑中' : `已展示 ${visible.length} / ${WIDGETS.length}`}
          />
          <Button variant="secondary" onClick={() => setLibraryOpen(true)}>
            <SquaresFour size={16} weight="bold" />
            <span>组件库</span>
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              update({ order: DEFAULT_ORDER, hidden: DEFAULT_HIDDEN })
              toast({ title: '已恢复默认布局', status: 'info' })
            }}
          >
            <ArrowCounterClockwise size={16} weight="bold" />
            <span>重置</span>
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              if (editing) toast({ title: '看板布局已保存', status: 'normal' })
              setEditing(!editing)
            }}
          >
            <PencilSimple size={16} weight="bold" />
            <span>{editing ? '完成编排' : '编辑布局'}</span>
          </Button>
        </div>
      </header>

      <DragDropProvider
        onDragEnd={(event) => {
          if (event.canceled) return
          const reordered = move(visible, event)
          update({ ...layout, order: [...reordered, ...layout.order.filter((id) => !reordered.includes(id))] })
        }}
      >
        <Grid>
          {visible.map((id, index) => {
            const widget = WIDGET_MAP.get(id)
            return widget ? (
              <SortableSlot
                key={id}
                widget={widget}
                index={index}
                editing={editing}
                onHide={() => setHidden(id, true)}
              />
            ) : null
          })}
        </Grid>
      </DragDropProvider>

      {visible.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-tile bg-glaze-n0 py-16 text-center">
          <span className="font-glaze-display text-[17px] font-extrabold text-glaze-sky-900">看板暂无组件</span>
          <span className="text-[13px] text-glaze-n600">打开组件库，选择要展示的卡片</span>
        </div>
      )}

      <Drawer
        open={libraryOpen}
        onOpenChange={setLibraryOpen}
        title="组件库"
        description={`共 ${WIDGETS.length} 个可用组件，切换开关即时生效`}
      >
        <div className="flex flex-col gap-2">
          {WIDGETS.map((widget) => {
            const shown = !layout.hidden.includes(widget.id)
            return (
              <label
                key={widget.id}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
              >
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate text-[13.5px] font-bold text-glaze-n900">{widget.title}</span>
                  <span className="font-glaze-mono text-[11px] text-glaze-n500">
                    尺寸 {widget.size.toUpperCase()}
                  </span>
                </span>
                <Switch checked={shown} onCheckedChange={(checked) => setHidden(widget.id, !checked)} />
              </label>
            )
          })}
        </div>
      </Drawer>
    </div>
  )
}
