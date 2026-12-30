import * as React from 'react'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import {
  ArrowCounterClockwiseIcon,
  ArrowsOutCardinalIcon,
  EyeSlashIcon,
  PencilSimpleIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { DashboardArrangeBlock } from '@/components/blocks/dashboard-arrange-block'
import { DashboardCommandSearchBlock } from '@/components/blocks/dashboard-command-search-block'
import { ActivityFeedCard } from '@/components/cards/activity-feed-card'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { BudgetMeterCard } from '@/components/cards/budget-meter-card'
import { BulletTargetCard } from '@/components/cards/bullet-target-card'
import { DonutChartCard } from '@/components/cards/donut-chart-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { GeoRegionCard } from '@/components/cards/geo-region-card'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import { LineTrendCard } from '@/components/cards/line-trend-card'
import { LiveLogCard } from '@/components/cards/live-log-card'
import { MetricCard } from '@/components/cards/metric-card'
import { NpsScoreCard } from '@/components/cards/nps-score-card'
import { OnboardingChecklistCard } from '@/components/cards/onboarding-checklist-card'
import { PollCard } from '@/components/cards/poll-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { RatingCard } from '@/components/cards/rating-card'
import { SankeyFlowCard } from '@/components/cards/sankey-flow-card'
import { SparkMetricCard } from '@/components/cards/spark-metric-card'
import { TreemapCard } from '@/components/cards/treemap-card'
import { WaterfallChartCard } from '@/components/cards/waterfall-chart-card'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/components/ui/toast'
import { HUE_PALETTES, type TileSize } from '@/lib/tokens'

type BuilderMode = 'builder' | 'arrange' | 'search'

const MODE_OPTIONS: { value: BuilderMode; label: string }[] = [
  { value: 'builder', label: '自定义卡片拼装' },
  { value: 'arrange', label: '自由拖拽编排' },
  { value: 'search', label: '全局数据检索' },
]

interface BuilderWidget {
  id: string
  title: string
  size: TileSize
  render: () => React.ReactNode
}

const WIDGETS: BuilderWidget[] = [
  {
    id: 'kpi',
    title: '核心指标',
    size: 'f',
    render: () => (
      <KpiStripCard
        metrics={[
          { label: '月度经常性收入', value: '¥153.4万', delta: '+18.4%', status: 'normal', sub: '目标达成率 109%' },
          { label: '付费企业客户', value: '1,284', delta: '+64 家', status: 'normal', sub: '本月新增 72 · 流失 8' },
          { label: '净留存率', value: '124.2%', delta: '+3.1%', status: 'info', sub: '大客户增购强劲' },
          { label: '获客回本周期', value: '7.4 月', delta: '-0.8 月', status: 'normal', sub: '优于行业中位数' },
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
    render: () => <MetricCard tone="ink" label="今日请求" value="48.2" unit="k" />,
  },
  {
    id: 'spark-arr',
    title: '续费率微图',
    size: 's',
    render: () => (
      <SparkMetricCard
        tone="accent"
        label="企业版续费率"
        value="96.4"
        unit="%"
        delta="+1.2%"
        points={[93.2, 94.0, 94.6, 95.1, 95.8, 96.4]}
        variant="area"
      />
    ),
  },
  {
    id: 'bullet-target',
    title: '季度目标达成',
    size: 'w',
    render: () => (
      <BulletTargetCard
        title="季度目标达成"
        subtitle="2026 Q4"
        items={[
          { label: '新签 ARR', value: 428, target: 390, max: 480, ranges: [260, 360, 480], unit: '万' },
          { label: '企业毛利率', value: 74, target: 72, max: 100, ranges: [55, 70, 100], unit: '%' },
          { label: '大客户增购', value: 38, target: 35, max: 50, ranges: [20, 34, 50], unit: '%' },
        ]}
      />
    ),
  },
  {
    id: 'nps-score',
    title: '客户净推荐值',
    size: 'w',
    render: () => (
      <NpsScoreCard
        title="客户净推荐值"
        score={64}
        delta="+6"
        responses={1420}
        promoters={72}
        passives={20}
        detractors={8}
      />
    ),
  },
  {
    id: 'waterfall',
    title: '季度利润桥',
    size: 'l',
    render: () => (
      <WaterfallChartCard
        title="季度利润桥"
        subtitle="单位：万元"
        delta="净利 +18.6%"
        totalHue="accent"
        yTickFormatter={(v) => `¥${v}`}
        valueFormatter={(v) => `¥${v}万`}
        data={[
          { label: '营业收入', value: 463, isTotal: true },
          { label: '云资源成本', value: -118 },
          { label: '研发投入', value: -96 },
          { label: '市场销售', value: -74 },
          { label: '行政管理', value: -38 },
          { label: '营业利润', isTotal: true },
        ]}
      />
    ),
  },
  {
    id: 'geo-region',
    title: '区域业务分布',
    size: 'l',
    render: () => (
      <GeoRegionCard
        title="区域业务分布"
        subtitle="本季活跃团队"
        totalValue="18,420"
        unit="家"
        regions={[
          { code: 'CN-E', name: '华东区', value: '6,820', percent: 37, delta: '+16.2%', hue: 'accent' },
          { code: 'CN-N', name: '华北区', value: '4,240', percent: 23, delta: '+11.4%', hue: 'accent' },
          { code: 'CN-S', name: '华南区', value: '3,680', percent: 20, delta: '+14.8%', hue: 'accent' },
          { code: 'APAC', name: '亚太出海', value: '2,210', percent: 12, delta: '+24.5%', hue: 'accent' },
          { code: 'EU', name: '欧洲区', value: '1,470', percent: 8, delta: '+9.1%', hue: 'accent' },
        ]}
      />
    ),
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
          { name: '自然搜索', value: 44, display: '44%', color: HUE_PALETTES.accent[700] },
          { name: '直接访问', value: 28, display: '28%', color: HUE_PALETTES.accent[500] },
          { name: '社区推荐', value: 18, display: '18%', color: HUE_PALETTES.accent[300] },
          { name: '其他', value: 10, display: '10%', color: 'var(--glaze-n300)' },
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
        tone="accent"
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
          { name: '星尘科技', initials: '星', hue: 'accent', score: '¥42.0万', sub: '企业版 · 300 席' },
          { name: '蔚蓝能源', initials: '蔚', hue: 'accent', score: '¥36.5万', sub: '私有化集群' },
          { name: '清风医疗', initials: '清', hue: 'accent', score: '¥28.0万', sub: '企业版 · 180 席' },
          { name: '极光物流', initials: '极', hue: 'accent', score: '¥21.8万', sub: '专业版升级' },
        ]}
      />
    ),
  },
  {
    id: 'budget',
    title: '投放预算',
    size: 'w',
    render: () => (
      <BudgetMeterCard
        label="Q4 投放预算"
        spent={384000}
        budget={500000}
        categories={[
          { name: '内容营销', amount: '¥16.2万', hue: 'accent' },
          { name: '开发者活动', amount: '¥12.8万', hue: 'accent' },
          { name: '搜索投放', amount: '¥9.4万', hue: 'accent' },
        ]}
      />
    ),
  },
  {
    id: 'storage',
    title: '存储占用',
    size: 's',
    render: () => <ProgressCard tone="white" label="存储已用" percent={71} description="11.4 TB / 共 16 TB" />,
  },
  {
    id: 'poll',
    title: '团队调研投票',
    size: 's',
    render: () => (
      <PollCard
        tone="accent"
        question="下季优先优化方向"
        defaultValue="perf"
        options={[
          { id: 'perf', label: '报表加载速度', votes: 42 },
          { id: 'export', label: '定时邮件订阅', votes: 29 },
          { id: 'mobile', label: '移动端看板', votes: 18 },
        ]}
      />
    ),
  },
  {
    id: 'sankey',
    title: '营收流向拆解',
    size: 'l',
    render: () => (
      <SankeyFlowCard
        title="营收流向拆解"
        subtitle="2026 Q4"
        totalLabel="¥463 万"
        valueFormatter={(v) => `¥${v}万`}
        nodes={[
          { name: '企业订阅', color: HUE_PALETTES.accent[500] },
          { name: '用量计费', color: HUE_PALETTES.accent[300] },
          { name: '专业服务', color: HUE_PALETTES.accent[300] },
          { name: '总营收', color: HUE_PALETTES.accent[700] },
          { name: '营业成本', color: 'var(--glaze-n400)' },
          { name: '毛利', color: HUE_PALETTES.accent[500] },
          { name: '研发费用', color: 'var(--glaze-n400)' },
          { name: '营业利润', color: HUE_PALETTES.accent[700] },
        ]}
        links={[
          { source: 0, target: 3, value: 292 },
          { source: 1, target: 3, value: 112 },
          { source: 2, target: 3, value: 59 },
          { source: 3, target: 4, value: 118 },
          { source: 3, target: 5, value: 345 },
          { source: 5, target: 6, value: 208 },
          { source: 5, target: 7, value: 137 },
        ]}
      />
    ),
  },
  {
    id: 'treemap',
    title: '成本费用构成',
    size: 'l',
    render: () => (
      <TreemapCard
        title="成本费用构成"
        subtitle="Q4 支出分布"
        total="¥326 万"
        valueFormatter={(v) => `¥${v}万`}
        data={[
          { name: '云基础设施', size: 84, hue: 'accent' },
          { name: '研发团队', size: 96, hue: 'accent' },
          { name: '市场投放', size: 54, hue: 'accent' },
          { name: '渠道返佣', size: 34, hue: 'accent' },
          { name: '运维值守', size: 34, hue: 'accent' },
          { name: '法务合规', size: 24, hue: 'accent' },
        ]}
      />
    ),
  },
  {
    id: 'live-log',
    title: '生产实时日志',
    size: 'l',
    render: () => (
      <LiveLogCard
        title="生产实时日志"
        service="gateway-edge"
        entries={[
          { id: 'l1', time: '14:22:08.412', level: 'info', source: 'router', message: 'POST /v2/metrics/batch 200 (18ms)' },
          { id: 'l2', time: '14:22:09.104', level: 'warn', source: 'quota', message: 'tenant=star-tech 月度调用已达 85%' },
          { id: 'l3', time: '14:22:10.885', level: 'info', source: 'sync', message: '华东区点击流分区同步完成 · 14,280 行' },
          { id: 'l4', time: '14:22:12.019', level: 'error', source: 'webhook', message: '回调超时 retry=2 endpoint=hooks.yunfan.io' },
          { id: 'l5', time: '14:22:13.640', level: 'info', source: 'auth', message: 'SSO 令牌校验通过 workspace=yunfan' },
        ]}
      />
    ),
  },
  {
    id: 'onboarding',
    title: '上线检查清单',
    size: 'l',
    render: () => (
      <OnboardingChecklistCard
        title="数据接入进度"
        subtitle="已完成 2 / 4"
        steps={[
          { id: 'ob1', title: '连接生产数据库只读副本', description: 'PostgreSQL 16 · 华东区', completed: true },
          { id: 'ob2', title: '配置企业 SSO 单点登录', description: 'SAML 2.0 已验证', completed: true },
          { id: 'ob3', title: '设置配额超限告警 Webhook', description: '推送至值班群', completed: false, actionLabel: '去配置' },
          { id: 'ob4', title: '邀请数据分析师加入工作区', description: '已发送 3 份邀请', completed: false, actionLabel: '去邀请' },
        ]}
      />
    ),
  },
  {
    id: 'cashflow',
    title: '现金流对比',
    size: 'w',
    render: () => (
      <LineTrendCard
        title="月度现金流入 vs 运营成本"
        xKey="m"
        data={[
          { m: '1月', inflow: 82, cost: 64 },
          { m: '2月', inflow: 95, cost: 68 },
          { m: '3月', inflow: 112, cost: 72 },
          { m: '4月', inflow: 108, cost: 75 },
          { m: '5月', inflow: 134, cost: 79 },
          { m: '6月', inflow: 153, cost: 84 },
        ]}
        legends={[
          { name: '现金流入', current: '¥153万', hue: 'accent' },
          { name: '运营成本', current: '¥84万', hue: 'accent' },
        ]}
        series={[
          { dataKey: 'inflow', label: '现金流入', hue: 'accent', strokeWidth: 2.5 },
          { dataKey: 'cost', label: '运营成本', hue: 'accent', strokeWidth: 2.5, dashed: true },
        ]}
      />
    ),
  },
  {
    id: 'nps',
    title: '客户满意度',
    size: 's',
    render: () => <RatingCard tone="white" label="客户满意度" score="4.92" reviews="1,420 份问卷" />,
  },
  {
    id: 'activity',
    title: '团队动态',
    size: 'l',
    render: () => (
      <ActivityFeedCard
        title="团队动态"
        feed={[
          { user: '林一', initials: '林', hue: 'accent', action: '合并了', target: 'PR #142 订单导出', time: '5 分钟前' },
          { user: '周舟', initials: '周', hue: 'accent', action: '更新了', target: '报价单模板', time: '22 分钟前' },
          { user: '吴越', initials: '吴', hue: 'accent', action: '发布了', target: '11 月周报', time: '1 小时前' },
          { user: '陈晨', initials: '陈', hue: 'accent', action: '通过了', target: '支付回归测试', time: '2 小时前' },
        ]}
      />
    ),
  },
]

const DEFAULT_ORDER = WIDGETS.map((w) => w.id)
const DEFAULT_HIDDEN = ['sankey', 'treemap', 'live-log', 'onboarding', 'cashflow', 'nps', 'activity']
const STORAGE_KEY = 'glaze-dashboard-builder-v2'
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
  count,
  onMove,
  onHide,
}: {
  widget: BuilderWidget
  index: number
  editing: boolean
  count: number
  onMove: (index: number) => void
  onHide: () => void
}) {
  const { ref, handleRef, isDragging } = useSortable({ id: widget.id, index, disabled: !editing })

  return (
    <div
      ref={ref}
      data-dragging={isDragging || undefined}
      className={cn(
        SIZE_CLASS[widget.size],
        'relative flex rounded-tile *:first:min-w-0 *:first:flex-1',
        'data-dragging:z-10 data-dragging:shadow-glaze-overlay',
      )}
    >
      <div inert={editing} className="flex *:min-w-0 *:flex-1">{widget.render()}</div>
      <button
        ref={handleRef}
        hidden={!editing}
        disabled={!editing}
        type="button"
        aria-label={`拖拽移动「${widget.title}」`}
        className="absolute inset-0 z-10 cursor-grab touch-none rounded-tile bg-glaze-canvas/60 outline-2 outline-offset-[-2px] outline-glaze-accent-300 outline-dashed focus-visible:outline-glaze-accent-500 focus-visible:outline-solid active:cursor-grabbing"
      />
      {editing && (
        <>
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center gap-2">
            <Menu>
              <MenuTrigger className="glaze-focus pointer-events-auto inline-flex h-8 min-w-0 items-center gap-1.5 rounded-full bg-glaze-inverse px-3 text-xs font-medium text-glaze-on-inverse">
                <ArrowsOutCardinalIcon size={14} weight="bold" />
                <span className="truncate">{widget.title}</span>
                <span className="sr-only">调整位置</span>
              </MenuTrigger>
              <MenuContent>
                {Array.from({ length: count }, (_, position) => (
                  <MenuItem key={position} disabled={index === position} onClick={() => onMove(position)}>
                    {`移到第 ${position + 1} 位`}
                  </MenuItem>
                ))}
              </MenuContent>
            </Menu>
            <button
              type="button"
              aria-label={`隐藏「${widget.title}」`}
              onClick={onHide}
              className="glaze-hit-area pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-glaze-inverse text-glaze-on-inverse outline-none hover:bg-glaze-inverse-hover focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
            >
              <EyeSlashIcon size={14} weight="bold" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export function DashboardBuilderPage() {
  const toast = useToast()
  const [mode, setMode] = React.useState<BuilderMode>('builder')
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

  const reorder = (order: string[]) => update({
    ...layout,
    order: [...order, ...layout.order.filter((id) => !order.includes(id))],
  })

  const setHidden = (id: string, hide: boolean) =>
    update({
      ...layout,
      hidden: hide ? [...layout.hidden, id] : layout.hidden.filter((item) => item !== id),
    })

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
              经营看板
            </h1>
          </div>

          {mode === 'builder' && (
            <div className="flex flex-wrap items-center gap-3">
              <StatusPill status={editing ? 'warning' : 'normal'}>
                {editing ? '编辑中' : `已显示 ${visible.length} / ${WIDGETS.length}`}
              </StatusPill>
              <Button variant="secondary" onClick={() => setLibraryOpen(true)}>
                <SquaresFourIcon size={16} weight="bold" />
                <span>选择卡片</span>
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  update({ order: DEFAULT_ORDER, hidden: DEFAULT_HIDDEN })
                  toast({ title: '已恢复默认布局', status: 'info' })
                }}
              >
                <ArrowCounterClockwiseIcon size={16} weight="bold" />
                <span>重置</span>
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  if (editing) toast({ title: '布局已保存', status: 'normal' })
                  setEditing(!editing)
                }}
              >
                <PencilSimpleIcon size={16} weight="bold" />
                <span>{editing ? '完成' : '编辑布局'}</span>
              </Button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto pb-0.5">
          <SegmentedControl
            aria-label="看板模式切换"
            value={mode}
            onValueChange={(next) => {
              setMode(next)
              if (next !== 'builder') setEditing(false)
            }}
            options={MODE_OPTIONS}
          />
        </div>
      </header>

      {mode === 'builder' && (
        <>
          <DragDropProvider
            onDragEnd={(event) => {
              if (event.canceled) return
              reorder(move(visible, event))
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
                    count={visible.length}
                    onMove={(position) => {
                      const next = visible.filter((item) => item !== id)
                      next.splice(position, 0, id)
                      reorder(next)
                    }}
                    onHide={() => setHidden(id, true)}
                  />
                ) : null
              })}
            </Grid>
          </DragDropProvider>

          {visible.length === 0 && (
            <div className="flex flex-col items-center gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 py-16 text-center">
              <span className="text-base font-semibold text-glaze-n900">还没有卡片</span>
              <Button variant="secondary" size="sm" onClick={() => setLibraryOpen(true)}>
                选择卡片
              </Button>
            </div>
          )}
        </>
      )}

      {mode === 'arrange' && <DashboardArrangeBlock />}

      {mode === 'search' && <DashboardCommandSearchBlock />}

      <Drawer open={libraryOpen} onOpenChange={setLibraryOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>选择卡片</DrawerTitle>
            <DrawerDescription>{`已显示 ${visible.length} / ${WIDGETS.length}`}</DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <div className="flex flex-col gap-2">
              {WIDGETS.map((widget) => {
                const shown = !layout.hidden.includes(widget.id)
                return (
                  <label
                    key={widget.id}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-sm font-semibold text-glaze-n900">
                        {widget.title}
                      </span>
                      <span className="shrink-0 rounded-full bg-glaze-n50 px-2 py-0.5 font-glaze-mono text-2xs font-medium uppercase text-glaze-n600">
                        {widget.size}
                      </span>
                    </span>
                    <Switch checked={shown} onCheckedChange={(checked) => setHidden(widget.id, !checked)} />
                  </label>
                )
              })}
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
