import * as React from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart as RechartsLineChart,
  Pie,
  PieChart as RechartsPieChart,
  ReferenceArea,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'
import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'
import {
  chartAxisTitle,
  ChartBrush,
  ChartCenter,
  ChartContainer,
  ChartErrorBar,
  chartFill,
  ChartLegend,
  ChartLegendContent,
  ChartMarks,
  ChartTooltip,
  ChartTooltipContent,
  ChartValueLabels,
  ChartZoom,
  useChartHiddenKeys,
  useChartInteraction,
  type ChartConfig,
  type ChartPattern,
} from '@/components/ui/chart'
import { ComposedChart } from '@/components/ui/composed-chart'
import { FunnelChart } from '@/components/ui/funnel-chart'
import { HeatmapChart } from '@/components/ui/heatmap-chart'
import { LineChart } from '@/components/ui/line-chart'
import { PieChart } from '@/components/ui/pie-chart'
import { RadarChart } from '@/components/ui/radar-chart'
import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'
import { SankeyChart } from '@/components/ui/sankey-chart'
import { ScatterChart } from '@/components/ui/scatter-chart'
import { SparkChart } from '@/components/ui/spark-chart'
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'
import { Tile } from '@/components/ui/tile'
import { TreemapChart } from '@/components/ui/treemap-chart'
import { WaterfallChart } from '@/components/ui/waterfall-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const TRAFFIC_DATA = [
  { month: '1月', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: '2月', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: '3月', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: '4月', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: '5月', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: '6月', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

const REVENUE_DATA = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

const RANKING_DATA = [
  { region: '华东上海', qps: 4820 },
  { region: '华北北京', qps: 3960 },
  { region: '华南深圳', qps: 3410 },
  { region: '亚太新加坡', qps: 2780 },
  { region: '美西硅谷', qps: 2150 },
]

const PIE_DATA = [
  { name: '企业订阅', value: 540, color: 'var(--glaze-accent-700)' },
  { name: '自助专业版', value: 280, color: 'var(--glaze-accent-500)' },
  { name: '私有化授权', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API 用量', value: 110, color: 'var(--glaze-n300)' },
]

const RADAR_DATA = [
  { skill: '响应速度', current: 92, benchmark: 76 },
  { skill: '解决率', current: 96, benchmark: 70 },
  { skill: '满意度', current: 88, benchmark: 72 },
  { skill: '专业度', current: 94, benchmark: 78 },
  { skill: '沟通', current: 90, benchmark: 80 },
  { skill: '合规', current: 95, benchmark: 68 },
]

/** Half-hourly gateway load, long enough to need a range slider */
const LOAD_DATA = Array.from({ length: 48 }, (_, i) => {
  const hour = `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
  const wave = Math.sin(((i - 14) / 48) * Math.PI * 2)
  return {
    hour,
    requests: Math.round(520 + wave * 310 + ((i * 37) % 11) * 14),
    latency: Math.round(46 + wave * 18 + ((i * 37) % 11) * 1.1),
  }
})

const TRIAL_DATA = [
  { day: '第 1 天', score: 42, control: 40, error: 6 },
  { day: '第 3 天', score: 51, control: 44, error: 5 },
  { day: '第 7 天', score: 63, control: 49, error: [4, 7] },
  { day: '第 14 天', score: 70, control: 52, error: 4 },
  { day: '第 28 天', score: 74, control: 53, error: 3 },
]

const GAP_DATA = [
  { hour: '08:00', p95: 22 },
  { hour: '10:00', p95: 26 },
  { hour: '12:00', p95: null },
  { hour: '14:00', p95: 34 },
  { hour: '16:00', p95: 29 },
  { hour: '18:00', p95: 24 },
]

/** Uneven sampling: a time scale keeps the real distances */
const GROWTH_DATA = [
  { at: Date.UTC(2026, 0, 5), users: 120 },
  { at: Date.UTC(2026, 0, 12), users: 310 },
  { at: Date.UTC(2026, 1, 2), users: 940 },
  { at: Date.UTC(2026, 2, 16), users: 4200 },
  { at: Date.UTC(2026, 3, 1), users: 9800 },
  { at: Date.UTC(2026, 5, 20), users: 68000 },
]

const TEMPERATURE_DATA = [
  { day: '周一', range: [18, 26], median: 22 },
  { day: '周二', range: [17, 27], median: 23 },
  { day: '周三', range: [19, 30], median: 25 },
  { day: '周四', range: [21, 31], median: 27 },
  { day: '周五', range: [20, 28], median: 24 },
  { day: '周六', range: [18, 25], median: 21 },
  { day: '周日', range: [16, 24], median: 20 },
]

const CASH_DATA = [
  { month: '1月', net: 42 },
  { month: '2月', net: 18 },
  { month: '3月', net: -26 },
  { month: '4月', net: -38 },
  { month: '5月', net: 12 },
  { month: '6月', net: 55 },
  { month: '7月', net: 31 },
]

const STREAM_DATA = [
  { week: 'W1', search: 40, social: 24, direct: 30, ads: 12 },
  { week: 'W2', search: 46, social: 38, direct: 28, ads: 18 },
  { week: 'W3', search: 52, social: 60, direct: 31, ads: 34 },
  { week: 'W4', search: 49, social: 48, direct: 36, ads: 46 },
  { week: 'W5', search: 58, social: 30, direct: 40, ads: 30 },
  { week: 'W6', search: 64, social: 26, direct: 38, ads: 16 },
]
const STREAM_SERIES = [
  { dataKey: 'search', label: '搜索' },
  { dataKey: 'social', label: '社交' },
  { dataKey: 'direct', label: '直接访问' },
  { dataKey: 'ads', label: '广告' },
]

const POPULATION_DATA = [
  { age: '65+', male: -6, female: 8 },
  { age: '50–64', male: -11, female: 12 },
  { age: '35–49', male: -15, female: 14 },
  { age: '20–34', male: -13, female: 12 },
  { age: '0–19', male: -9, female: 8 },
]

const SCHEDULE_DATA = [
  { task: '需求评审', span: [0, 2] },
  { task: '接口开发', span: [2, 7] },
  { task: '前端联调', span: [5, 10] },
  { task: '灰度发布', span: [10, 12] },
]

const PARETO_DATA = [
  { reason: '物流延误', count: 86, prev: 74, share: 41 },
  { reason: '包装破损', count: 52, prev: 58, share: 66 },
  { reason: '尺码不符', count: 34, prev: 30, share: 82 },
  { reason: '描述不符', count: 22, prev: 26, share: 93 },
  { reason: '其他', count: 15, prev: 12, share: 100 },
]

const FORECAST_DATA = [
  { month: '1月', actual: 32, sample: 34 },
  { month: '2月', actual: 38, sample: 35 },
  { month: '3月', actual: 41, sample: 44 },
  { month: '4月', actual: 47, sample: 45, forecast: 47, range: [47, 47] },
  { month: '5月', forecast: 52, range: [47, 58] },
  { month: '6月', forecast: 57, range: [48, 66] },
  { month: '7月', forecast: 61, range: [49, 74] },
]

const RISE_DATA = [
  { height: 158, weight: 52 }, { height: 162, weight: 56 }, { height: 165, weight: 61 },
  { height: 170, weight: 63 }, { height: 173, weight: 70 }, { height: 178, weight: 72 }, { height: 183, weight: 81 },
]
const FALL_DATA = [
  { height: 155, weight: 48 }, { height: 160, weight: 50 }, { height: 163, weight: 57 },
  { height: 168, weight: 58 }, { height: 171, weight: 62 }, { height: 175, weight: 68 },
]

const SKU_DATA = [
  { name: '保温杯', price: 89, sales: 820, pe: 6, se: 70 },
  { name: '露营灯', price: 169, sales: 640, pe: 12, se: 60 },
  { name: '折叠椅', price: 219, sales: 310, pe: 16, se: 45 },
  { name: '登山包', price: 399, sales: 420, pe: 24, se: 50 },
  { name: '睡袋', price: 329, sales: 160, pe: 20, se: 30 },
]

/** Feature adoption spans four orders of magnitude, which only a log scale spreads out */
const ADOPTION_DATA = [
  { name: '报表订阅', users: 320, retention: 62 },
  { name: '批量导入', users: 1800, retention: 48 },
  { name: '自动化', users: 5200, retention: 71 },
  { name: '移动端', users: 46000, retention: 39 },
  { name: '搜索', users: 380000, retention: 66 },
]

const PATTERNS: ChartPattern[] = ['diagonal', 'crosshatch', 'horizontal', 'vertical', 'grid', 'dots', 'zigzag']
const PATTERN_DATA = [{ diagonal: 92, crosshatch: 84, horizontal: 77, vertical: 70, grid: 62, dots: 55, zigzag: 48 }]
const PATTERN_CONFIG = Object.fromEntries(PATTERNS.map((name) => [name, { label: name }])) satisfies ChartConfig

const BUDGET_TREE = [
  {
    name: '研发',
    hue: 'accent' as const,
    children: [
      { name: '人力', size: 420 },
      { name: '云资源', size: 180 },
      { name: '工具', size: 60 },
    ],
  },
  {
    name: '市场',
    hue: 'aqua' as const,
    children: [
      { name: '投放', size: 260 },
      { name: '活动', size: 90 },
    ],
  },
  { name: '行政', hue: 'peach' as const, children: [{ name: '房租', size: 150 }, { name: '差旅', size: 50 }] },
]

const EXPENSE_RINGS = [
  {
    name: '居住',
    children: [
      { name: '房租', value: 4200 },
      { name: '水电', value: 460 },
      { name: '物业', value: 320 },
    ],
  },
  {
    name: '餐饮',
    children: [
      { name: '买菜', value: 1500 },
      { name: '外卖', value: 980 },
    ],
  },
  {
    name: '出行',
    children: [
      { name: '地铁', value: 360 },
      { name: '打车', value: 520 },
    ],
  },
  {
    name: '娱乐',
    children: [
      { name: '电影', value: 240 },
      { name: '健身', value: 600 },
    ],
  },
]

/** Deterministic random walk, so the server and the browser render the same candles */
const CANDLES = Array.from({ length: 44 }, (_, i) => i).reduce<CandlestickPoint[]>((list, i) => {
  const open = list.length ? list[list.length - 1]!.close : 182
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  list.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  return list
}, [])

/** Net money flow of each candle, following the direction of its price */
const FLOW_DATA = CANDLES.map((c, i) => ({
  time: c.time,
  flow: Math.round((c.close - c.open) * 320 + (((i * 31) % 9) - 4) * 40),
}))

function SelectableDonut() {
  const [active, setActive] = React.useState(1)
  const item = PIE_DATA[active]!
  return (
    <PieChart
      data={PIE_DATA}
      activeIndex={active}
      onSliceClick={(_, index) => setActive(index)}
      centerValue={item.value}
      centerLabel={item.name}
    />
  )
}

const TRAFFIC_CONFIG = {
  inbound: { label: '入站流量', unit: 'MB/s' },
  outbound: { label: '出站流量', unit: 'MB/s' },
  cache: { label: '边缘缓存', unit: 'MB/s' },
} satisfies ChartConfig

const LOAD_CONFIG = { requests: { label: '请求数', unit: '次/秒' } } satisfies ChartConfig
const P95_CONFIG = { p95: { label: 'P95 延迟', unit: 'ms' } } satisfies ChartConfig
const TRIAL_CONFIG = { score: { label: '记忆得分', unit: '分' } } satisfies ChartConfig

const sunburstTotal = (node: SunburstNode): number =>
  node.children?.reduce((sum, child) => sum + sunburstTotal(child), 0) ?? node.value ?? 0

function ChartLegendToggleDemo() {
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()
  return (
    <ChartContainer config={TRAFFIC_CONFIG} className="h-60">
      <RechartsAreaChart data={TRAFFIC_DATA} margin={{ top: 8, right: 12, left: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={8} />
        <ChartTooltip />
        <ChartLegend
          verticalAlign="top"
          align="left"
          content={<ChartLegendContent onToggleKey={toggleKey} />}
        />
        {(['inbound', 'outbound', 'cache'] as const).map((key) => (
          <Area
            key={key}
            dataKey={key}
            hide={hiddenKeys.has(key)}
            type="monotone"
            stackId="traffic"
            stroke={`var(--color-${key})`}
            fill={`var(--color-${key})`}
            fillOpacity={0.16}
            strokeWidth={2}
          />
        ))}
      </RechartsAreaChart>
    </ChartContainer>
  )
}

function ChartBrushDemo() {
  const [range, setRange] = React.useState({ startIndex: 12, endIndex: 36 })
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-sm font-medium text-glaze-n700 tabular-nums">
        {LOAD_DATA[range.startIndex]?.hour} – {LOAD_DATA[range.endIndex]?.hour}
      </span>
      <ChartContainer config={LOAD_CONFIG} className="h-60">
        <RechartsAreaChart data={LOAD_DATA} margin={{ top: 8, right: 12, left: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="hour" axisLine={false} tickLine={false} tickMargin={8} />
          <ChartTooltip />
          <Area
            dataKey="requests"
            type="monotone"
            stroke="var(--color-requests)"
            fill="var(--color-requests)"
            fillOpacity={0.16}
            strokeWidth={2}
          />
          <ChartBrush dataKey="hour" startIndex={12} endIndex={36} onChange={setRange} />
        </RechartsAreaChart>
      </ChartContainer>
    </div>
  )
}

function ChartZoomDemo() {
  const [picked, setPicked] = React.useState(LOAD_DATA[20]!)
  const interaction = useChartInteraction({ data: LOAD_DATA, zoomable: true, onPointClick: setPicked })
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-sm font-medium text-glaze-n700 tabular-nums">
        {picked.hour} · {picked.requests} 次/秒
      </span>
      <ChartContainer config={LOAD_CONFIG} className="h-60">
        <RechartsBarChart data={interaction.data} margin={{ top: 8, right: 12, left: 12 }} {...interaction.handlers}>
          <CartesianGrid vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="hour" axisLine={false} tickLine={false} tickMargin={8} />
          <ChartTooltip />
          <Bar dataKey="requests" fill="var(--color-requests)" radius={[3, 3, 0, 0]} />
          <ChartZoom interaction={interaction} />
        </RechartsBarChart>
      </ChartContainer>
    </div>
  )
}

function SelectablePointDemo() {
  const [index, setIndex] = React.useState(2)
  const row = TRAFFIC_DATA[index]!
  return (
    <LineChart
      data={TRAFFIC_DATA}
      xKey="month"
      showDots
      margin={{ top: 28, right: 36, left: 36 }}
      markers={[{ x: row.month, y: row.inbound, label: `${row.inbound} MB/s` }]}
      onPointClick={(_, next) => setIndex(next)}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    />
  )
}

function SelectableBarDemo() {
  const [index, setIndex] = React.useState(2)
  const row = REVENUE_DATA[index]!
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="flex items-baseline gap-2">
        <span className="font-glaze-display text-2xl font-semibold text-glaze-n900">{row.enterprise} 万</span>
        <span className="text-sm text-glaze-n600">{row.quarter}</span>
      </span>
      <BarChart
        data={REVENUE_DATA}
        xKey="quarter"
        className="h-48"
        highlightIndex={index}
        onPointClick={(_, next) => setIndex(next)}
        series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
      />
    </div>
  )
}

function SelectableScatterDemo() {
  const [picked, setPicked] = React.useState(SKU_DATA[3]!)
  return (
    <ScatterChart
      className="h-60"
      xKey="price"
      yKey="sales"
      xLabel="单价"
      yLabel="月销量"
      xUnit="元"
      yUnit="件"
      showLegend={false}
      xDomain={[0, 500]}
      xAxisProps={{ ticks: [0, 100, 200, 300, 400, 500] }}
      yDomain={[0, 1000]}
      markers={[{ x: picked.price, y: picked.sales, label: picked.name, hue: 'coral' }]}
      onPointClick={(row) => setPicked(row as typeof picked)}
      series={[{ name: '商品', data: SKU_DATA }]}
    />
  )
}

function SelectableSunburstDemo() {
  const [node, setNode] = React.useState<SunburstNode>(EXPENSE_RINGS[0]!)
  return (
    <SunburstChart
      data={EXPENSE_RINGS}
      centerValue={`¥${sunburstTotal(node).toLocaleString('en-US')}`}
      centerLabel={node.name}
      onNodeClick={setNode}
    />
  )
}

export const CHARTS_DEMOS: Record<string, ComponentDemoGroup> = {
  chart: {
    hero: {
      align: 'start',
      render: () => (
        <ChartContainer config={TRAFFIC_CONFIG} className="h-60">
          <RechartsAreaChart data={TRAFFIC_DATA} margin={{ top: 8, right: 12, left: 12 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 4" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={8} />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <ChartLegend verticalAlign="top" align="left" content={<ChartLegendContent />} />
            <Area
              dataKey="inbound"
              type="monotone"
              stroke="var(--color-inbound)"
              fill="var(--color-inbound)"
              fillOpacity={0.16}
              strokeWidth={2.5}
            />
            <Area
              dataKey="outbound"
              type="monotone"
              stroke="var(--color-outbound)"
              fill="var(--color-outbound)"
              fillOpacity={0.16}
              strokeWidth={2.5}
            />
          </RechartsAreaChart>
        </ChartContainer>
      ),
      code: `import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const data = [
  { month: '1月', inbound: 420, outbound: 260 },
  { month: '2月', inbound: 495, outbound: 310 },
  { month: '3月', inbound: 612, outbound: 380 },
]

const config = {
  inbound: { label: '入站流量', unit: 'MB/s' },
  outbound: { label: '出站流量', unit: 'MB/s' },
} satisfies ChartConfig

export function Example() {
  return (
    <ChartContainer config={config} className="h-60">
      <AreaChart data={data} margin={{ top: 8, right: 12, left: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend verticalAlign="top" align="left" content={<ChartLegendContent />} />
        <Area dataKey="inbound" type="monotone" stroke="var(--color-inbound)" fill="var(--color-inbound)" fillOpacity={0.16} />
        <Area dataKey="outbound" type="monotone" stroke="var(--color-outbound)" fill="var(--color-outbound)" fillOpacity={0.16} />
      </AreaChart>
    </ChartContainer>
  )
}`,
    },
    examples: [
      {
        id: 'interactive-legend',
        title: '图例切换',
        description: 'ChartLegendContent 传 onToggleKey，序列用 hide 隐藏。',
        align: 'start',
        render: () => <ChartLegendToggleDemo />,
        code: `import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  useChartHiddenKeys,
  type ChartConfig,
} from '@/components/ui/chart'

const config = {
  inbound: { label: '入站流量' },
  outbound: { label: '出站流量' },
  cache: { label: '边缘缓存' },
} satisfies ChartConfig

export function Example() {
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()
  return (
    <ChartContainer config={config} className="h-60">
      <AreaChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} />
        <ChartTooltip />
        <ChartLegend
          verticalAlign="top"
          align="left"
          content={<ChartLegendContent onToggleKey={toggleKey} />}
        />
        {(['inbound', 'outbound', 'cache'] as const).map((key) => (
          <Area
            key={key}
            dataKey={key}
            hide={hiddenKeys.has(key)}
            stackId="traffic"
            stroke={\`var(--color-\${key})\`}
            fill={\`var(--color-\${key})\`}
            fillOpacity={0.16}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  )
}`,
      },
      {
        id: 'dark-tile-context',
        title: '深色卡片',
        description: '放在深色 Tile 里，图表自动用深色配色，不用传 tone。',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <Tile tone="ink" className="w-full">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-glaze-display text-base font-semibold">流量趋势</span>
              <span className="text-xs opacity-75">近 6 个月</span>
            </div>
            <AreaChart
              data={TRAFFIC_DATA}
              xKey="month"
              className="h-53"
              showLegend
              series={[
                { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
                { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
              ]}
            />
          </Tile>
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink">
      <AreaChart
        data={data}
        xKey="month"
        className="h-53"
        showLegend
        series={[{ dataKey: 'inbound', label: '入站流量' }]}
      />
    </Tile>
  )
}`,
      },
      {
        id: 'tooltip-and-a11y',
        title: '深色提示卡、虚线标识与键盘导航',
        description: 'ChartTooltipContent 可设置 surface="ink"、indicator="dashed" 和格式化回调。给 ChartContainer 传入非空的 a11ySummary 数组后，聚焦图表并用方向键逐点读取。',
        align: 'start',
        render: () => (
          <ChartContainer
            config={TRAFFIC_CONFIG}
            a11ySummary={TRAFFIC_DATA.map((d) => `${d.month}：入站 ${d.inbound} MB/s，出站 ${d.outbound} MB/s`)}
            className="h-60"
          >
            <RechartsAreaChart data={TRAFFIC_DATA} margin={{ top: 8, right: 12, left: 12 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 4" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={8} />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    surface="ink"
                    indicator="dashed"
                    labelFormatter={(label) => `2026 年 ${label}`}
                    valueFormatter={(v) => `${v} MB/s`}
                  />
                }
              />
              <Area dataKey="inbound" type="monotone" stroke="var(--color-inbound)" fill="var(--color-inbound)" fillOpacity={0.14} strokeWidth={2} />
              <Area dataKey="outbound" type="monotone" stroke="var(--color-outbound)" fill="var(--color-outbound)" fillOpacity={0.12} strokeWidth={2} strokeDasharray="4 4" />
            </RechartsAreaChart>
          </ChartContainer>
        ),
        code: `import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export function Example() {
  return (
    <ChartContainer
      config={config}
      a11ySummary={data.map((d) => \`\${d.month}：入站 \${d.inbound} MB/s\`)}
      className="h-60"
    >
      <AreaChart data={data}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} />
        <ChartTooltip
          content={
            <ChartTooltipContent
              surface="ink"
              indicator="dashed"
              labelFormatter={(label) => \`2026 年 \${label}\`}
              valueFormatter={(v) => \`\${v} MB/s\`}
            />
          }
        />
        <Area dataKey="inbound" type="monotone" stroke="var(--color-inbound)" fill="var(--color-inbound)" fillOpacity={0.14} />
        <Area dataKey="outbound" type="monotone" stroke="var(--color-outbound)" fill="var(--color-outbound)" fillOpacity={0.12} strokeDasharray="4 4" />
      </AreaChart>
    </ChartContainer>
  )
}`,
      },
      {
        id: 'chart-center',
        title: '中心插槽 ChartCenter 与纵向图例',
        description: 'ChartCenter 在绘图区中心叠加自定义内容；ChartLegendContent 设 layout="vertical" 纵向排列图例。',
        align: 'start',
        render: () => (
          <ChartContainer
            config={{
              企业订阅: { label: '企业订阅', color: 'var(--glaze-accent-700)' },
              自助专业版: { label: '自助专业版', color: 'var(--glaze-accent-500)' },
              私有化授权: { label: '私有化授权', color: 'var(--glaze-accent-300)' },
              'API 用量': { label: 'API 用量', color: 'var(--glaze-n300)' },
            }}
            className="h-56"
          >
            <RechartsPieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel valueFormatter={(v) => `¥${v}万`} />} />
              <ChartLegend
                verticalAlign="middle"
                align="right"
                layout="vertical"
                content={<ChartLegendContent layout="vertical" align="right" />}
              />
              <Pie
                data={PIE_DATA}
                dataKey="value"
                nameKey="name"
                innerRadius="64%"
                outerRadius="88%"
                paddingAngle={3}
                cornerRadius={6}
                stroke="none"
              >
                {PIE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <ChartCenter>
                <span className="font-glaze-display text-xl font-semibold text-glaze-n900">1,120万</span>
                <span className="text-2xs text-glaze-n600">年度营收</span>
              </ChartCenter>
            </RechartsPieChart>
          </ChartContainer>
        ),
        code: `import { Cell, Pie, PieChart } from 'recharts'
import { ChartCenter, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export function Example() {
  return (
    <ChartContainer config={config} className="h-56">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <ChartLegend verticalAlign="middle" align="right" layout="vertical" content={<ChartLegendContent layout="vertical" align="right" />} />
        <Pie data={data} dataKey="value" nameKey="name" innerRadius="64%" outerRadius="88%" stroke="none">
          {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
        </Pie>
        <ChartCenter>
          <span className="font-glaze-display text-xl font-semibold">1,120万</span>
          <span className="text-2xs text-glaze-n600">年度营收</span>
        </ChartCenter>
      </PieChart>
    </ChartContainer>
  )
}`,
      },
      {
        id: 'tooltip-total',
        title: '占比与合计',
        description: 'ChartTooltipContent 的 showPercent 和 showTotal 用在堆叠图上。',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            stacked
            showTooltip={false}
            series={[
              { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
              { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
              { dataKey: 'cache', label: '边缘缓存', unit: 'MB/s' },
            ]}
          >
            <ChartTooltip defaultIndex={3} content={<ChartTooltipContent showPercent showTotal />} />
          </AreaChart>
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'
import { ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      stacked
      showTooltip={false}
      series={[
        { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
        { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
        { dataKey: 'cache', label: '边缘缓存', unit: 'MB/s' },
      ]}
    >
      <ChartTooltip defaultIndex={3} content={<ChartTooltipContent showPercent showTotal />} />
    </AreaChart>
  )
}`,
      },
      {
        id: 'patterns',
        title: '填充图案',
        description: 'chartFill 把颜色画成图案，不靠颜色也能区分序列。',
        align: 'start',
        render: () => (
          <ChartContainer config={PATTERN_CONFIG} className="h-60">
            <RechartsBarChart data={PATTERN_DATA} margin={{ top: 24 }} barGap={12}>
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
              {PATTERNS.map((name) => (
                <Bar key={name} dataKey={name} radius={[8, 8, 0, 0]} fill={chartFill(`var(--color-${name})`, name)}>
                  <ChartValueLabels dataKey={name} formatter={() => name} />
                </Bar>
              ))}
            </RechartsBarChart>
          </ChartContainer>
        ),
        code: `import { Bar, BarChart } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartValueLabels, chartFill, type ChartPattern } from '@/components/ui/chart'

const patterns: ChartPattern[] = ['diagonal', 'crosshatch', 'horizontal', 'vertical', 'grid', 'dots', 'zigzag']

export function Example() {
  return (
    <ChartContainer config={config} className="h-60">
      <BarChart data={data} margin={{ top: 24 }} barGap={12}>
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        {patterns.map((name) => (
          <Bar key={name} dataKey={name} radius={[8, 8, 0, 0]} fill={chartFill(\`var(--color-\${name})\`, name)}>
            <ChartValueLabels dataKey={name} formatter={() => name} />
          </Bar>
        ))}
      </BarChart>
    </ChartContainer>
  )
}`,
      },
      {
        id: 'marks',
        title: '区间、标注线与标记点',
        description: 'ChartMarks 画区间、标注线和标记点，chartAxisTitle 给坐标轴加标题。',
        align: 'start',
        render: () => (
          <ChartContainer config={P95_CONFIG} className="h-68">
            <RechartsLineChart data={TRAFFIC_DATA} margin={{ top: 8, right: 12, left: 4 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 4" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tickMargin={8}
                height={52}
                label={chartAxisTitle('月份', 'bottom', 'var(--chart-axis)')}
              />
              <YAxis
                domain={[10, 40]}
                axisLine={false}
                tickLine={false}
                width="auto"
                label={chartAxisTitle('延迟（ms）', 'left', 'var(--chart-axis)')}
              />
              <ChartTooltip />
              <Line dataKey="p95" type="monotone" stroke="var(--color-p95)" strokeWidth={2.5} dot={false} />
              <ChartMarks
                bands={[{ y1: 20, y2: 28, label: '目标区间', hue: 'mint' }]}
                annotations={[{ x: '4月', label: '扩容', hue: 'peach' }]}
                markers={[{ x: '3月', y: 34, label: '最高', hue: 'coral' }]}
              />
            </RechartsLineChart>
          </ChartContainer>
        ),
        code: `import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartMarks, ChartTooltip, chartAxisTitle } from '@/components/ui/chart'

export function Example() {
  return (
    <ChartContainer config={config} className="h-68">
      <LineChart data={data} margin={{ top: 8, right: 12, left: 4 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tickMargin={8}
          height={52}
          label={chartAxisTitle('月份', 'bottom', 'var(--chart-axis)')}
        />
        <YAxis
          domain={[10, 40]}
          axisLine={false}
          tickLine={false}
          width="auto"
          label={chartAxisTitle('延迟（ms）', 'left', 'var(--chart-axis)')}
        />
        <ChartTooltip />
        <Line dataKey="p95" type="monotone" stroke="var(--color-p95)" strokeWidth={2.5} dot={false} />
        <ChartMarks
          bands={[{ y1: 20, y2: 28, label: '目标区间', hue: 'mint' }]}
          annotations={[{ x: '4月', label: '扩容', hue: 'peach' }]}
          markers={[{ x: '3月', y: 34, label: '最高', hue: 'coral' }]}
        />
      </LineChart>
    </ChartContainer>
  )
}`,
      },
      {
        id: 'brush',
        title: '范围滑块',
        description: 'ChartBrush 的 onChange 返回当前显示的起止位置。',
        align: 'start',
        render: () => <ChartBrushDemo />,
        code: `import * as React from 'react'
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import { ChartBrush, ChartContainer, ChartTooltip } from '@/components/ui/chart'

export function Example() {
  const [range, setRange] = React.useState({ startIndex: 12, endIndex: 36 })
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-sm font-medium text-glaze-n700 tabular-nums">
        {data[range.startIndex]?.hour} – {data[range.endIndex]?.hour}
      </span>
      <ChartContainer config={config} className="h-60">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="hour" axisLine={false} tickLine={false} tickMargin={8} />
          <ChartTooltip />
          <Area
            dataKey="requests"
            type="monotone"
            stroke="var(--color-requests)"
            fill="var(--color-requests)"
            fillOpacity={0.16}
            strokeWidth={2}
          />
          <ChartBrush dataKey="hour" startIndex={12} endIndex={36} onChange={setRange} />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}`,
      },
      {
        id: 'zoom-and-click',
        title: '框选缩放与点击',
        description: '按住拖动放大一段，点击柱子读取那一行数据。',
        align: 'start',
        render: () => <ChartZoomDemo />,
        code: `import * as React from 'react'
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartZoom, useChartInteraction } from '@/components/ui/chart'

export function Example() {
  const [picked, setPicked] = React.useState(data[20]!)
  const interaction = useChartInteraction({ data: data, zoomable: true, onPointClick: setPicked })
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-sm font-medium text-glaze-n700 tabular-nums">
        {picked.hour} · {picked.requests} 次/秒
      </span>
      <ChartContainer config={config} className="h-60">
        <BarChart data={interaction.data} margin={{ top: 8, right: 12, left: 12 }} {...interaction.handlers}>
          <CartesianGrid vertical={false} strokeDasharray="3 4" />
          <XAxis dataKey="hour" axisLine={false} tickLine={false} tickMargin={8} />
          <ChartTooltip />
          <Bar dataKey="requests" fill="var(--color-requests)" radius={[3, 3, 0, 0]} />
          <ChartZoom interaction={interaction} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}`,
      },
      {
        id: 'labels-and-errors',
        title: '数值标签与误差线',
        description: '放进 Bar、Line、Area 或 Scatter 里使用。',
        align: 'start',
        render: () => (
          <ChartContainer config={TRIAL_CONFIG} className="h-60">
            <RechartsBarChart data={TRIAL_DATA} margin={{ top: 8, right: 12, left: 12 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 4" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={8} />
              <ChartTooltip />
              <Bar dataKey="score" fill="var(--color-score)" barSize={36} radius={[8, 8, 0, 0]}>
                <ChartErrorBar dataKey="error" />
                <ChartValueLabels dataKey="score" position="center" color="var(--glaze-on-accent)" formatter={(v) => `${v} 分`} />
              </Bar>
            </RechartsBarChart>
          </ChartContainer>
        ),
        code: `import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartErrorBar, ChartTooltip, ChartValueLabels } from '@/components/ui/chart'

export function Example() {
  return (
    <ChartContainer config={config} className="h-60">
      <BarChart data={data} margin={{ top: 8, right: 12, left: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={8} />
        <ChartTooltip />
        <Bar dataKey="score" fill="var(--color-score)" barSize={36} radius={[8, 8, 0, 0]}>
          <ChartErrorBar dataKey="error" />
          <ChartValueLabels dataKey="score" position="center" color="var(--glaze-on-accent)" formatter={(v) => \`\${v} 分\`} />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}`,
      },
    ],
  },

  'area-chart': {
    hero: {
      align: 'start',
      render: () => (
        <AreaChart
          data={TRAFFIC_DATA}
          xKey="month"
          showLegend
          series={[
            { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
            { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
          ]}
        />
      ),
      code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={[
        { month: '1月', inbound: 420, outbound: 260 },
        { month: '2月', inbound: 495, outbound: 310 },
        { month: '3月', inbound: 612, outbound: 380 },
      ]}
      xKey="month"
      showLegend
      series={[
        { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
        { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'stacked-area',
        title: '堆叠面积图',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            stacked
            showYAxis
            showLegend
            series={[
              { dataKey: 'inbound', label: '公网入站', unit: 'MB/s' },
              { dataKey: 'outbound', label: '专线回源', unit: 'MB/s' },
              { dataKey: 'cache', label: '边缘缓存', unit: 'MB/s' },
            ]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      stacked
      showYAxis
      showLegend
      series={[
        { dataKey: 'inbound', label: '公网入站' },
        { dataKey: 'outbound', label: '专线回源' },
        { dataKey: 'cache', label: '边缘缓存' },
      ]}
    />
  )
}`,
      },
      {
        id: 'curve-and-reference',
        title: '折线与参考线',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            className="h-52.5"
            curve="linear"
            showDots
            showYAxis
            referenceLine={{ y: 700, label: '扩容基线 700', color: 'var(--glaze-coral-500)' }}
            series={[{ dataKey: 'inbound', label: '峰值带宽', unit: 'MB/s' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      curve="linear"
      showDots
      showYAxis
      referenceLine={{ y: 700, label: '扩容基线 700', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'inbound', label: '峰值带宽', unit: 'MB/s' }]}
    />
  )
}`,
      },
      {
        id: 'annotations',
        title: '事件标注线',
        description: 'annotations 在横轴关键节点画竖向虚线，标注发布或访问节点。',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
            annotations={[{ x: '4月', label: 'v4.0 上线' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      series={[{ dataKey: 'inbound', label: '入站流量' }]}
      annotations={[{ x: '4月', label: 'v4.0 上线' }]}
    />
  )
}`,
      },
      {
        id: 'format-and-domain',
        title: '实色填充、虚线对比与坐标格式化',
        description: 'gradient={false} 关闭渐变；yDomain、yTickFormatter、valueFormatter 与 labelFormatter 定制坐标与提示。',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            gradient={false}
            showYAxis
            showLegend
            yDomain={[0, 1000]}
            yTickFormatter={(v) => `${v}M`}
            valueFormatter={(v) => `${v} MB/s`}
            labelFormatter={(label) => `2026 年 ${label}`}
            series={[
              { dataKey: 'inbound', label: '入站峰值', fillOpacity: 0.14 },
              { dataKey: 'outbound', label: '历史均值', dashed: true, fillOpacity: 0.06 },
            ]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      gradient={false}
      showYAxis
      showLegend
      yDomain={[0, 1000]}
      yTickFormatter={(v) => \`\${v}M\`}
      valueFormatter={(v) => \`\${v} MB/s\`}
      labelFormatter={(label) => \`2026 年 \${label}\`}
      series={[
        { dataKey: 'inbound', label: '入站峰值', fillOpacity: 0.14 },
        { dataKey: 'outbound', label: '历史均值', dashed: true, fillOpacity: 0.06 },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-and-reference-area',
        title: '深色背景与高亮区间插槽',
        description: 'tone="ink" 适配深色表面；通过 children 插入 Recharts ReferenceArea 高亮峰值区间。',
        align: 'start',
        surface: 'dark',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            tone="ink"
            showYAxis
            series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
          >
            <ReferenceArea x1="4月" x2="6月" fill="var(--glaze-accent-500)" fillOpacity={0.14} />
          </AreaChart>
        ),
        code: `import { ReferenceArea } from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      tone="ink"
      showYAxis
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    >
      <ReferenceArea x1="4月" x2="6月" fill="var(--glaze-accent-500)" fillOpacity={0.14} />
    </AreaChart>
  )
}`,
      },
      {
        id: 'percent',
        title: '百分比堆叠',
        description: '提示框同时显示数值和占比。',
        align: 'start',
        render: () => (
          <AreaChart
            data={STREAM_DATA}
            xKey="week"
            stacked="percent"
            gradient={false}
            showYAxis
            showLegend
            series={STREAM_SERIES.map((s) => ({ ...s, fillOpacity: 0.7 }))}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="week"
      stacked="percent"
      gradient={false}
      showYAxis
      showLegend
      series={series.map((s) => ({ ...s, fillOpacity: 0.7 }))}
    />
  )
}`,
      },
      {
        id: 'stream',
        title: '河流图',
        description: 'stacked="stream" 让各层围绕中线展开。',
        align: 'start',
        render: () => (
          <AreaChart
            data={STREAM_DATA}
            xKey="week"
            stacked="stream"
            gradient={false}
            curve="natural"
            showGrid={false}
            showLegend
            series={STREAM_SERIES.map((s) => ({ ...s, fillOpacity: 0.72, strokeWidth: 0 }))}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="week"
      stacked="stream"
      gradient={false}
      curve="natural"
      showGrid={false}
      showLegend
      series={series.map((s) => ({ ...s, fillOpacity: 0.72, strokeWidth: 0 }))}
    />
  )
}`,
      },
      {
        id: 'range',
        title: '数值区间',
        description: '字段值写成 [低, 高] 就画成区间。',
        align: 'start',
        render: () => (
          <AreaChart
            data={TEMPERATURE_DATA}
            xKey="day"
            gradient={false}
            showYAxis
            showLegend
            yDomain={[10, 35]}
            series={[
              { dataKey: 'range', label: '最低到最高', unit: '°C', strokeWidth: 0 },
              { dataKey: 'median', label: '平均', unit: '°C', fillOpacity: 0, hue: 'peach' },
            ]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="day"
      gradient={false}
      showYAxis
      showLegend
      yDomain={[10, 35]}
      series={[
        { dataKey: 'range', label: '最低到最高', unit: '°C', strokeWidth: 0 },
        { dataKey: 'median', label: '平均', unit: '°C', fillOpacity: 0, hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'positive-negative',
        title: '正负分色',
        description: 'negativeHue 设置零线以下的颜色。',
        align: 'start',
        render: () => (
          <AreaChart
            data={CASH_DATA}
            xKey="month"
            showYAxis
            annotations={[{ y: 0 }]}
            series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      showYAxis
      annotations={[{ y: 0 }]}
      series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
    />
  )
}`,
      },
      {
        id: 'brush',
        title: '范围滑块',
        description: '拖动两端改变显示范围，拖动中间平移。',
        align: 'start',
        render: () => (
          <AreaChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-68"
            showYAxis
            brush={{ startIndex: 12, endIndex: 36 }}
            series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="hour"
      className="h-68"
      showYAxis
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
    />
  )
}`,
      },
      {
        id: 'drag-zoom',
        title: '框选缩放',
        description: '在图上按住拖动选出一段，右上角的按钮恢复全部数据。',
        align: 'start',
        render: () => (
          <AreaChart
            data={LOAD_DATA}
            xKey="hour"
            showYAxis
            zoomable
            series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
      },
      {
        id: 'sync',
        title: '多图联动',
        description: 'syncId 相同的图表共用悬停位置和滑块范围。',
        align: 'start',
        render: () => (
          <div className="flex w-full flex-col gap-3">
            <AreaChart
              data={LOAD_DATA}
              xKey="hour"
              className="h-40"
              syncId="traffic"
              showXAxis={false}
              showYAxis
              yAxisWidth={44}
              series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
            />
            <BarChart
              data={LOAD_DATA}
              xKey="hour"
              className="h-48"
              syncId="traffic"
              showYAxis
              yAxisWidth={44}
              brush
              series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
            />
          </div>
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <AreaChart
        data={data}
        xKey="hour"
        className="h-40"
        syncId="traffic"
        showXAxis={false}
        showYAxis
        yAxisWidth={44}
        series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
      />
      <BarChart
        data={data}
        xKey="hour"
        className="h-48"
        syncId="traffic"
        showYAxis
        yAxisWidth={44}
        brush
        series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
      />
    </div>
  )
}`,
      },
      {
        id: 'bands-and-markers',
        title: '区间、标记点与轴标题',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            className="h-68"
            showYAxis
            yDomain={[0, 1000]}
            xTitle="月份"
            yTitle="流量（MB/s）"
            bands={[
              { y1: 800, y2: 1000, label: '超出带宽', hue: 'coral' },
              { x1: '3月', x2: '4月', label: '大促', hue: 'peach' },
            ]}
            markers={[{ x: '5月', y: 735, label: '新机房上线' }]}
            series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      className="h-68"
      showYAxis
      yDomain={[0, 1000]}
      xTitle="月份"
      yTitle="流量（MB/s）"
      bands={[
        { y1: 800, y2: 1000, label: '超出带宽', hue: 'coral' },
        { x1: '3月', x2: '4月', label: '大促', hue: 'peach' },
      ]}
      markers={[{ x: '5月', y: 735, label: '新机房上线' }]}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    />
  )
}`,
      },
      {
        id: 'patterns-and-labels',
        title: '图案填充与数值标签',
        description: 'pattern 让序列不靠颜色也能区分。',
        align: 'start',
        render: () => (
          <AreaChart
            data={TRAFFIC_DATA}
            xKey="month"
            showLegend
            margin={{ top: 24, left: 20, right: 20 }}
            series={[
              { dataKey: 'inbound', label: '入站流量', unit: 'MB/s', pattern: 'diagonal', showLabels: true },
              { dataKey: 'outbound', label: '出站流量', unit: 'MB/s', pattern: 'dots', hue: 'aqua' },
            ]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      showLegend
      margin={{ top: 24, left: 20, right: 20 }}
      series={[
        { dataKey: 'inbound', label: '入站流量', unit: 'MB/s', pattern: 'diagonal', showLabels: true },
        { dataKey: 'outbound', label: '出站流量', unit: 'MB/s', pattern: 'dots', hue: 'aqua' },
      ]}
    />
  )
}`,
      },
      {
        id: 'missing-values',
        title: '缺失数据',
        description: '默认在缺失处断开，connectNulls 跨过缺失值连线。',
        align: 'start',
        render: () => (
          <div className="grid w-full gap-6 sm:grid-cols-2">
            <AreaChart data={GAP_DATA} xKey="hour" className="h-44" showDots series={[{ dataKey: 'p95', label: '断开', unit: 'ms' }]} showLegend />
            <AreaChart
              data={GAP_DATA}
              xKey="hour"
              className="h-44"
              showDots
              connectNulls
              showLegend
              series={[{ dataKey: 'p95', label: '连接', unit: 'ms' }]}
            />
          </div>
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      <AreaChart data={data} xKey="hour" className="h-44" showDots series={[{ dataKey: 'p95', label: '断开', unit: 'ms' }]} showLegend />
      <AreaChart
        data={data}
        xKey="hour"
        className="h-44"
        showDots
        connectNulls
        showLegend
        series={[{ dataKey: 'p95', label: '连接', unit: 'ms' }]}
      />
    </div>
  )
}`,
      },
    ],
  },

  'line-chart': {
    hero: {
      align: 'start',
      render: () => (
        <LineChart
          data={TRAFFIC_DATA}
          xKey="month"
          showLegend
          referenceLine={{ y: 30, label: 'SLA 基线', color: 'var(--glaze-coral-500)' }}
          series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[{ month: '1月', p95: 32 }, { month: '2月', p95: 29 }, { month: '3月', p95: 21 }]}
      xKey="month"
      referenceLine={{ y: 30, label: 'SLA 基线', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'multi-dashed',
        title: '虚线序列',
        align: 'start',
        render: () => (
          <LineChart
            data={TRAFFIC_DATA}
            xKey="month"
            showYAxis
            showLegend
            series={[
              { dataKey: 'p95', label: 'P95 延迟', unit: 'ms', showDots: true },
              { dataKey: 'target', label: 'SLA 目标', hue: 'coral', unit: 'ms', dashed: true },
            ]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      showYAxis
      showLegend
      series={[
        { dataKey: 'p95', label: 'P95 延迟', unit: 'ms', showDots: true },
        { dataKey: 'target', label: 'SLA 目标', hue: 'coral', unit: 'ms', dashed: true },
      ]}
    />
  )
}`,
      },
      {
        id: 'forecast-and-annotations',
        title: '预测虚线与事件标注',
        description: '实线与 dashed 虚线拼接形成预测段，annotations 标出起点或版本发布日。',
        align: 'start',
        render: () => (
          <LineChart
            data={[
              { day: '10日', actual: 34 },
              { day: '15日', actual: 56 },
              { day: '20日', actual: 78, forecast: 78 },
              { day: '25日', forecast: 102 },
              { day: '30日', forecast: 124 },
            ]}
            xKey="day"
            showYAxis
            showLegend
            referenceLine={{ y: 100, label: '配额上限 100', color: 'var(--glaze-coral-500)' }}
            annotations={[{ x: '20日', label: '今日' }]}
            series={[
              { dataKey: 'actual', label: '实际用量', unit: '万次' },
              { dataKey: 'forecast', label: '预测趋势', unit: '万次', dashed: true },
            ]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[
        { day: '10日', actual: 34 },
        { day: '15日', actual: 56 },
        { day: '20日', actual: 78, forecast: 78 },
        { day: '25日', forecast: 102 },
        { day: '30日', forecast: 124 },
      ]}
      xKey="day"
      referenceLine={{ y: 100, label: '配额上限 100', color: 'var(--glaze-coral-500)' }}
      annotations={[{ x: '20日', label: '今日' }]}
      series={[
        { dataKey: 'actual', label: '实际用量' },
        { dataKey: 'forecast', label: '预测趋势', dashed: true },
      ]}
    />
  )
}`,
      },
      {
        id: 'step-curve-dark',
        title: '阶梯折线',
        align: 'start',
        surface: 'dark',
        render: () => (
          <LineChart
            data={TRAFFIC_DATA}
            xKey="month"
            className="h-50"
            tone="ink"
            curve="stepAfter"
            showYAxis
            series={[{ dataKey: 'inbound', label: '网关吞吐', unit: 'MB/s', strokeWidth: 2.5 }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      tone="ink"
      curve="stepAfter"
      showYAxis
      series={[{ dataKey: 'inbound', label: '网关吞吐' }]}
    />
  )
}`,
      },
      {
        id: 'null-gaps-and-format',
        title: '缺失断点与数值区间',
        description: 'connectNulls={false} 在空值处断开折线；yDomain 与 yTickFormatter 固定纵轴量程。',
        align: 'start',
        render: () => (
          <LineChart
            data={[
              { hour: '08:00', p95: 22 },
              { hour: '10:00', p95: 26 },
              { hour: '12:00', p95: null },
              { hour: '14:00', p95: 34 },
              { hour: '16:00', p95: 29 },
              { hour: '18:00', p95: 24 },
            ]}
            xKey="hour"
            connectNulls={false}
            showDots
            showYAxis
            yDomain={[0, 50]}
            yTickFormatter={(v) => `${v}ms`}
            valueFormatter={(v) => `${v} ms`}
            series={[{ dataKey: 'p95', label: '网关延迟' }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[
        { hour: '08:00', p95: 22 },
        { hour: '10:00', p95: 26 },
        { hour: '12:00', p95: null },
        { hour: '14:00', p95: 34 },
        { hour: '16:00', p95: 29 },
      ]}
      xKey="hour"
      connectNulls={false}
      showDots
      showYAxis
      yDomain={[0, 50]}
      yTickFormatter={(v) => \`\${v}ms\`}
      series={[{ dataKey: 'p95', label: '网关延迟' }]}
    />
  )
}`,
      },
      {
        id: 'brush',
        title: '范围滑块',
        description: '拖动两端改变显示范围，拖动中间平移。',
        align: 'start',
        render: () => (
          <LineChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-68"
            showYAxis
            brush={{ startIndex: 12, endIndex: 36 }}
            series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="hour"
      className="h-68"
      showYAxis
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
    />
  )
}`,
      },
      {
        id: 'drag-zoom',
        title: '框选缩放',
        description: '在图上按住拖动选出一段，右上角的按钮恢复全部数据。',
        align: 'start',
        render: () => (
          <LineChart
            data={LOAD_DATA}
            xKey="hour"
            showYAxis
            zoomable
            series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
      },
      {
        id: 'sync',
        title: '多图联动',
        description: 'syncId 相同的图表共用悬停位置和滑块范围。',
        align: 'start',
        render: () => (
          <div className="flex w-full flex-col gap-3">
            <LineChart
              data={LOAD_DATA}
              xKey="hour"
              className="h-36"
              syncId="gateway"
              showXAxis={false}
              showYAxis
              yAxisWidth={44}
              series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
            />
            <LineChart
              data={LOAD_DATA}
              xKey="hour"
              className="h-48"
              syncId="gateway"
              showYAxis
              yAxisWidth={44}
              brush
              series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
            />
          </div>
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <LineChart
        data={data}
        xKey="hour"
        className="h-36"
        syncId="gateway"
        showXAxis={false}
        showYAxis
        yAxisWidth={44}
        series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
      />
      <LineChart
        data={data}
        xKey="hour"
        className="h-48"
        syncId="gateway"
        showYAxis
        yAxisWidth={44}
        brush
        series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms', hue: 'aqua' }]}
      />
    </div>
  )
}`,
      },
      {
        id: 'bands-and-markers',
        title: '区间与标记点',
        description: 'bands 画出目标区间或时间窗口，markers 标出单个点。',
        align: 'start',
        render: () => (
          <LineChart
            data={TRAFFIC_DATA}
            xKey="month"
            showYAxis
            bands={[
              { y1: 24, y2: 28, label: '目标区间', hue: 'mint' },
              { x1: '3月', x2: '4月', label: '扩容', hue: 'peach' },
            ]}
            markers={[{ x: '6月', y: 21, label: '最低' }]}
            yDomain={[10, 40]}
            series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      showYAxis
      bands={[
        { y1: 24, y2: 28, label: '目标区间', hue: 'mint' },
        { x1: '3月', x2: '4月', label: '扩容', hue: 'peach' },
      ]}
      markers={[{ x: '6月', y: 21, label: '最低' }]}
      yDomain={[10, 40]}
      series={[{ dataKey: 'p95', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
      },
      {
        id: 'labels',
        title: '数值标签',
        align: 'start',
        render: () => (
          <LineChart
            data={TRAFFIC_DATA}
            xKey="month"
            showDots
            margin={{ top: 28 }}
            series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s', showLabels: true }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      showDots
      margin={{ top: 28 }}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s', showLabels: true }]}
    />
  )
}`,
      },
      {
        id: 'error-bars',
        title: '误差线',
        description: 'errorKey 指向误差字段，值是距离或 [下, 上]。',
        align: 'start',
        render: () => (
          <LineChart
            data={TRIAL_DATA}
            xKey="day"
            showDots
            showYAxis
            yDomain={[20, 80]}
            series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="day"
      showDots
      showYAxis
      yDomain={[20, 80]}
      series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
    />
  )
}`,
      },
      {
        id: 'time-and-log-axis',
        title: '时间轴、对数轴与轴标题',
        description: 'xAxisProps 和 yAxisProps 原样传给 Recharts 的坐标轴。',
        align: 'start',
        render: () => (
          <LineChart
            data={GROWTH_DATA}
            xKey="at"
            className="h-68"
            showDots
            showYAxis
            xTitle="注册时间"
            yTitle="累计用户"
            xAxisProps={{ type: 'number', scale: 'time', domain: ['dataMin', 'dataMax'] }}
            yAxisProps={{ scale: 'log', domain: [100, 100000], ticks: [100, 1000, 10000, 100000] }}
            xTickFormatter={(v) => `${new Date(Number(v)).getUTCMonth() + 1}月`}
            yTickFormatter={(v) => Number(v).toLocaleString('en-US')}
            labelFormatter={(v) => new Date(Number(v)).toISOString().slice(0, 10)}
            series={[{ dataKey: 'users', label: '用户', unit: '人' }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="at"
      className="h-68"
      showDots
      showYAxis
      xTitle="注册时间"
      yTitle="累计用户"
      xAxisProps={{ type: 'number', scale: 'time', domain: ['dataMin', 'dataMax'] }}
      yAxisProps={{ scale: 'log', domain: [100, 100000], ticks: [100, 1000, 10000, 100000] }}
      xTickFormatter={(v) => \`\${new Date(Number(v)).getUTCMonth() + 1}月\`}
      yTickFormatter={(v) => Number(v).toLocaleString('en-US')}
      labelFormatter={(v) => new Date(Number(v)).toISOString().slice(0, 10)}
      series={[{ dataKey: 'users', label: '用户', unit: '人' }]}
    />
  )
}`,
      },
      {
        id: 'selectable',
        title: '点击数据点',
        description: 'onPointClick 返回点中的那一行。',
        align: 'start',
        render: () => <SelectablePointDemo />,
        code: `import * as React from 'react'
import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  const [index, setIndex] = React.useState(2)
  const row = data[index]!
  return (
    <LineChart
      data={data}
      xKey="month"
      showDots
      margin={{ top: 28, right: 36, left: 36 }}
      markers={[{ x: row.month, y: row.inbound, label: \`\${row.inbound} MB/s\` }]}
      onPointClick={(_, next) => setIndex(next)}
      series={[{ dataKey: 'inbound', label: '入站流量', unit: 'MB/s' }]}
    />
  )
}`,
      },
    ],
  },

  'bar-chart': {
    hero: {
      align: 'start',
      render: () => (
        <BarChart
          data={REVENUE_DATA}
          xKey="quarter"
          showLegend
          series={[
            { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
            { dataKey: 'selfServe', label: '自助专业版', unit: '万' },
          ]}
        />
      ),
      code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[{ quarter: 'Q1', enterprise: 240, selfServe: 120 }, { quarter: 'Q2', enterprise: 285, selfServe: 148 }]}
      xKey="quarter"
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
        { dataKey: 'selfServe', label: '自助版', unit: '万' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'stacked-bars',
        title: '堆叠柱状图',
        align: 'start',
        render: () => (
          <BarChart
            data={REVENUE_DATA}
            xKey="quarter"
            stacked
            showYAxis
            showLegend
            series={[
              { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
              { dataKey: 'selfServe', label: '自助版', unit: '万' },
              { dataKey: 'addon', label: '增值包', unit: '万' },
            ]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      stacked
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅' },
        { dataKey: 'selfServe', label: '自助版' },
        { dataKey: 'addon', label: '增值包' },
      ]}
    />
  )
}`,
      },
      {
        id: 'horizontal-highlight',
        title: '横向条形图',
        align: 'start',
        render: () => (
          <BarChart
            data={RANKING_DATA}
            xKey="region"
            orientation="horizontal"
            highlightIndex={0}
            showYAxis
            series={[{ dataKey: 'qps', label: '实时 QPS', unit: 'req/s' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[
        { region: '华东上海', qps: 4820 },
        { region: '华北北京', qps: 3960 },
        { region: '华南深圳', qps: 3410 },
      ]}
      xKey="region"
      orientation="horizontal"
      highlightIndex={0}
      showYAxis
      series={[{ dataKey: 'qps', label: '实时 QPS', unit: 'req/s' }]}
    />
  )
}`,
      },
      {
        id: 'highlight-key-and-reference',
        title: '条件高亮与目标参考线',
        description: 'highlightKey 按数据布尔字段高亮多根柱子，referenceLine 绘制目标基线。',
        align: 'start',
        render: () => (
          <BarChart
            data={[
              { quarter: 'Q1', enterprise: 240, exceeded: false },
              { quarter: 'Q2', enterprise: 285, exceeded: false },
              { quarter: 'Q3', enterprise: 332, exceeded: true },
              { quarter: 'Q4', enterprise: 396, exceeded: true },
            ]}
            xKey="quarter"
            highlightKey="exceeded"
            showYAxis
            yTickFormatter={(v) => `¥${v}万`}
            valueFormatter={(v) => `¥${v} 万`}
            referenceLine={{ value: 300, label: '目标 300万', color: 'var(--glaze-coral-500)' }}
            series={[{ dataKey: 'enterprise', label: '企业营收' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[
        { quarter: 'Q1', enterprise: 240, exceeded: false },
        { quarter: 'Q2', enterprise: 285, exceeded: false },
        { quarter: 'Q3', enterprise: 332, exceeded: true },
        { quarter: 'Q4', enterprise: 396, exceeded: true },
      ]}
      xKey="quarter"
      highlightKey="exceeded"
      showYAxis
      yTickFormatter={(v) => \`¥\${v}万\`}
      referenceLine={{ value: 300, label: '目标 300万', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'enterprise', label: '企业营收' }]}
    />
  )
}`,
      },
      {
        id: 'horizontal-stacked-dark',
        title: '横向堆叠与深色背景',
        description: 'orientation="horizontal" 结合 stacked 与 barSize，并支持深色 tone。',
        align: 'start',
        surface: 'dark',
        render: () => (
          <BarChart
            data={REVENUE_DATA}
            xKey="quarter"
            orientation="horizontal"
            stacked
            barSize={18}
            tone="ink"
            showYAxis
            showLegend
            series={[
              { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
              { dataKey: 'selfServe', label: '自助版', unit: '万' },
              { dataKey: 'addon', label: '增值包', unit: '万' },
            ]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      orientation="horizontal"
      stacked
      barSize={18}
      tone="ink"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅' },
        { dataKey: 'selfServe', label: '自助版' },
        { dataKey: 'addon', label: '增值包' },
      ]}
    />
  )
}`,
      },
      {
        id: 'labels-and-track',
        title: '数值标签与底轨',
        description: 'minPointSize 让很小的值也看得见。',
        align: 'start',
        render: () => (
          <BarChart
            data={RANKING_DATA}
            xKey="region"
            orientation="horizontal"
            showGrid={false}
            showXAxis={false}
            showYAxis
            showTrack
            barSize={18}
            minPointSize={4}
            series={[{ dataKey: 'qps', label: 'QPS', showLabels: true }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="region"
      orientation="horizontal"
      showGrid={false}
      showXAxis={false}
      showYAxis
      showTrack
      barSize={18}
      minPointSize={4}
      series={[{ dataKey: 'qps', label: 'QPS', showLabels: true }]}
    />
  )
}`,
      },
      {
        id: 'percent-stacked',
        title: '百分比堆叠',
        align: 'start',
        render: () => (
          <BarChart
            data={REVENUE_DATA}
            xKey="quarter"
            stacked="percent"
            showYAxis
            showLegend
            barSize={36}
            series={[
              { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
              { dataKey: 'selfServe', label: '自助专业版', unit: '万' },
              { dataKey: 'addon', label: '增购', unit: '万' },
            ]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      stacked="percent"
      showYAxis
      showLegend
      barSize={36}
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万' },
        { dataKey: 'selfServe', label: '自助专业版', unit: '万' },
        { dataKey: 'addon', label: '增购', unit: '万' },
      ]}
    />
  )
}`,
      },
      {
        id: 'grouped-stacks',
        title: '分组堆叠',
        description: 'stackId 相同的序列叠成一根柱子，不同的并排。',
        align: 'start',
        render: () => (
          <BarChart
            data={REVENUE_DATA}
            xKey="quarter"
            showYAxis
            showLegend
            series={[
              { dataKey: 'enterprise', label: '企业订阅', unit: '万', stackId: 'actual' },
              { dataKey: 'selfServe', label: '自助专业版', unit: '万', stackId: 'actual', hue: 'aqua' },
              { dataKey: 'forecast', label: '目标', unit: '万', stackId: 'target', pattern: 'diagonal', color: 'var(--glaze-n400)' },
            ]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万', stackId: 'actual' },
        { dataKey: 'selfServe', label: '自助专业版', unit: '万', stackId: 'actual', hue: 'aqua' },
        { dataKey: 'forecast', label: '目标', unit: '万', stackId: 'target', pattern: 'diagonal', color: 'var(--glaze-n400)' },
      ]}
    />
  )
}`,
      },
      {
        id: 'positive-negative',
        title: '正负值',
        align: 'start',
        render: () => (
          <BarChart
            data={CASH_DATA}
            xKey="month"
            showYAxis
            annotations={[{ y: 0 }]}
            series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="month"
      showYAxis
      annotations={[{ y: 0 }]}
      series={[{ dataKey: 'net', label: '净现金流', unit: '万', hue: 'mint', negativeHue: 'coral' }]}
    />
  )
}`,
      },
      {
        id: 'pyramid',
        title: '人口金字塔',
        description: 'stacked="sign" 把负值堆到零线另一侧。',
        align: 'start',
        render: () => (
          <BarChart
            data={POPULATION_DATA}
            xKey="age"
            orientation="horizontal"
            stacked="sign"
            showYAxis
            showLegend
            barCategoryGap="12%"
            xTickFormatter={(v) => `${Math.abs(Number(v))}%`}
            valueFormatter={(v) => `${Math.abs(Number(v))}%`}
            series={[
              { dataKey: 'male', label: '男' },
              { dataKey: 'female', label: '女', hue: 'peach' },
            ]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="age"
      orientation="horizontal"
      stacked="sign"
      showYAxis
      showLegend
      barCategoryGap="12%"
      xTickFormatter={(v) => \`\${Math.abs(Number(v))}%\`}
      valueFormatter={(v) => \`\${Math.abs(Number(v))}%\`}
      series={[
        { dataKey: 'male', label: '男' },
        { dataKey: 'female', label: '女', hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'floating',
        title: '浮动条形',
        description: '字段值写成 [起, 止]，适合排期和区间。',
        align: 'start',
        render: () => (
          <BarChart
            data={SCHEDULE_DATA}
            xKey="task"
            orientation="horizontal"
            showYAxis
            barSize={20}
            xTickFormatter={(v) => `第 ${v} 天`}
            annotations={[{ x: 8, label: '今天', hue: 'coral' }]}
            series={[{ dataKey: 'span', label: '排期', unit: '天' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="task"
      orientation="horizontal"
      showYAxis
      barSize={20}
      xTickFormatter={(v) => \`第 \${v} 天\`}
      annotations={[{ x: 8, label: '今天', hue: 'coral' }]}
      series={[{ dataKey: 'span', label: '排期', unit: '天' }]}
    />
  )
}`,
      },
      {
        id: 'error-bars',
        title: '误差线',
        align: 'start',
        render: () => (
          <BarChart
            data={TRIAL_DATA}
            xKey="day"
            showYAxis
            barSize={28}
            series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="day"
      showYAxis
      barSize={28}
      series={[{ dataKey: 'score', label: '记忆得分', errorKey: 'error' }]}
    />
  )
}`,
      },
      {
        id: 'patterns',
        title: '图案填充',
        description: 'pattern 让序列不靠颜色也能区分。',
        align: 'start',
        render: () => (
          <BarChart
            data={REVENUE_DATA}
            xKey="quarter"
            showYAxis
            showLegend
            series={[
              { dataKey: 'enterprise', label: '企业订阅', unit: '万', pattern: 'diagonal' },
              { dataKey: 'selfServe', label: '自助专业版', unit: '万', pattern: 'dots', hue: 'aqua' },
              { dataKey: 'addon', label: '增购', unit: '万', pattern: 'crosshatch', hue: 'peach' },
            ]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: '企业订阅', unit: '万', pattern: 'diagonal' },
        { dataKey: 'selfServe', label: '自助专业版', unit: '万', pattern: 'dots', hue: 'aqua' },
        { dataKey: 'addon', label: '增购', unit: '万', pattern: 'crosshatch', hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'selectable',
        title: '点击选中',
        description: 'onPointClick 返回点中的行和序号，highlightIndex 高亮它。',
        align: 'start',
        render: () => <SelectableBarDemo />,
        code: `import * as React from 'react'
import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  const [index, setIndex] = React.useState(2)
  const row = data[index]!
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="flex items-baseline gap-2">
        <span className="font-glaze-display text-2xl font-semibold text-glaze-n900">{row.enterprise} 万</span>
        <span className="text-sm text-glaze-n600">{row.quarter}</span>
      </span>
      <BarChart
        data={data}
        xKey="quarter"
        className="h-48"
        highlightIndex={index}
        onPointClick={(_, next) => setIndex(next)}
        series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
      />
    </div>
  )
}`,
      },
      {
        id: 'bands-and-markers',
        title: '区间、标记点与轴标题',
        align: 'start',
        render: () => (
          <BarChart
            data={REVENUE_DATA}
            xKey="quarter"
            className="h-68"
            showYAxis
            barSize={36}
            valueDomain={[0, 500]}
            xTitle="季度"
            yTitle="营收（万元）"
            bands={[{ y1: 300, y2: 400, label: '目标区间', hue: 'mint' }]}
            markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
            series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      className="h-68"
      showYAxis
      barSize={36}
      valueDomain={[0, 500]}
      xTitle="季度"
      yTitle="营收（万元）"
      bands={[{ y1: 300, y2: 400, label: '目标区间', hue: 'mint' }]}
      markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
      series={[{ dataKey: 'enterprise', label: '企业订阅', unit: '万' }]}
    />
  )
}`,
      },
      {
        id: 'brush',
        title: '范围滑块',
        description: '拖动两端改变显示范围，拖动中间平移。',
        align: 'start',
        render: () => (
          <BarChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-68"
            showYAxis
            brush={{ startIndex: 12, endIndex: 36 }}
            series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="hour"
      className="h-68"
      showYAxis
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[{ dataKey: 'requests', label: '请求数', unit: '次/秒' }]}
    />
  )
}`,
      },
      {
        id: 'drag-zoom',
        title: '框选缩放',
        description: '在图上按住拖动选出一段，右上角的按钮恢复全部数据。',
        align: 'start',
        render: () => (
          <BarChart
            data={LOAD_DATA}
            xKey="hour"
            showYAxis
            zoomable
            series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
          />
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 延迟', unit: 'ms' }]}
    />
  )
}`,
      },
    ],
  },

  'pie-chart': {
    hero: {
      align: 'start',
      render: () => (
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
          <PieChart className="h-52.5" centerValue="1,120万" centerLabel="总营收" data={PIE_DATA} />
          <PieChart className="h-52.5" variant="pie" data={PIE_DATA} />
        </div>
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      centerValue="1,120万"
      centerLabel="总营收"
      data={[
        { name: '企业订阅', value: 540, color: 'var(--glaze-accent-700)' },
        { name: '自助版', value: 280, color: 'var(--glaze-accent-500)' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'legend-and-format',
        title: '图例与数值格式',
        align: 'start',
        render: () => (
          <PieChart
            className="h-65"
            centerValue="100%"
            centerLabel="资源分配"
            paddingAngle={4}
            cornerRadius={8}
            showLegend
            valueFormatter={(v) => `¥${v} 万`}
            data={PIE_DATA}
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      centerValue="100%"
      centerLabel="资源分配"
      paddingAngle={4}
      cornerRadius={8}
      showLegend
      valueFormatter={(v) => \`¥\${v} 万\`}
      data={data}
    />
  )
}`,
      },
      {
        id: 'dark-donut',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <PieChart
            className="h-60"
            tone="ink"
            centerValue="1,120万"
            centerLabel="年度 ARR"
            showLegend
            data={PIE_DATA}
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return <PieChart tone="ink" centerValue="1,120万" centerLabel="年度 ARR" showLegend data={data} />
}`,
      },
      {
        id: 'ring-thickness',
        title: '细环比例与自动配色',
        description: '调整 innerRadius 与 outerRadius 控制环宽；数据项不传 hue 时按内置分类色板自动配色。',
        align: 'start',
        render: () => (
          <PieChart
            className="h-60"
            innerRadius="78%"
            outerRadius="92%"
            paddingAngle={2}
            centerValue="4 项"
            centerLabel="存储分布"
            showLegend
            data={[
              { name: '冷归档', value: 420 },
              { name: '热对象', value: 310 },
              { name: '数据库快照', value: 185 },
              { name: '日志索引', value: 95 },
            ]}
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      innerRadius="78%"
      outerRadius="92%"
      paddingAngle={2}
      centerValue="4 项"
      centerLabel="存储分布"
      showLegend
      data={[
        { name: '冷归档', value: 420 },
        { name: '热对象', value: 310 },
        { name: '数据库快照', value: 185 },
        { name: '日志索引', value: 95 },
      ]}
    />
  )
}`,
      },
      {
        id: 'outside-labels',
        title: '外侧标签',
        align: 'start',
        render: () => (
          <PieChart className="h-64" data={PIE_DATA} variant="pie" labels="outside" />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart className="h-64" data={data} variant="pie" labels="outside" />
  )
}`,
      },
      {
        id: 'inside-labels',
        title: '内侧占比',
        description: '小于 6% 的扇区不显示文字。',
        align: 'start',
        render: () => (
          <PieChart
            data={[
              { name: '微信', value: 46, hue: 'mint' },
              { name: '支付宝', value: 34, hue: 'sky' },
              { name: '银行卡', value: 15, hue: 'accent' },
              { name: '其他', value: 5, hue: 'rose' },
            ]}
            labels="inside"
            showLegend
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      data={[
        { name: '微信', value: 46, hue: 'mint' },
        { name: '支付宝', value: 34, hue: 'sky' },
        { name: '银行卡', value: 15, hue: 'accent' },
        { name: '其他', value: 5, hue: 'rose' },
      ]}
      labels="inside"
      showLegend
    />
  )
}`,
      },
      {
        id: 'two-rings',
        title: '双层环形',
        description: 'outerData 画第二圈，常用来拆分内圈的每一项。',
        align: 'start',
        render: () => (
          <PieChart
            className="h-64"
            data={[
              { name: '国内', value: 640, hue: 'accent' },
              { name: '海外', value: 360, hue: 'aqua' },
            ]}
            outerData={[
              { name: '华东', value: 310, hue: 'accent' },
              { name: '华南', value: 200, hue: 'accent' },
              { name: '其他地区', value: 130, hue: 'accent' },
              { name: '东南亚', value: 220, hue: 'aqua' },
              { name: '欧美', value: 140, hue: 'aqua' },
            ]}
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      className="h-64"
      data={[
        { name: '国内', value: 640, hue: 'accent' },
        { name: '海外', value: 360, hue: 'aqua' },
      ]}
      outerData={[
        { name: '华东', value: 310, hue: 'accent' },
        { name: '华南', value: 200, hue: 'accent' },
        { name: '其他地区', value: 130, hue: 'accent' },
        { name: '东南亚', value: 220, hue: 'aqua' },
        { name: '欧美', value: 140, hue: 'aqua' },
      ]}
    />
  )
}`,
      },
      {
        id: 'half-circle',
        title: '半圆',
        align: 'start',
        render: () => (
          <PieChart
            className="h-44"
            data={PIE_DATA}
            startAngle={180}
            endAngle={0}
            centerValue="1,120"
            centerLabel="总营收（万）"
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      className="h-44"
      data={data}
      startAngle={180}
      endAngle={0}
      centerValue="1,120"
      centerLabel="总营收（万）"
    />
  )
}`,
      },
      {
        id: 'selectable',
        title: '点击选中',
        description: 'activeIndex 放大选中的扇区。',
        align: 'start',
        render: () => (
          <SelectableDonut />
        ),
        code: `import * as React from 'react'
import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  const [active, setActive] = React.useState(1)
  return (
    <PieChart
      data={data}
      activeIndex={active}
      onSliceClick={(_, index) => setActive(index)}
      centerValue={data[active].value}
      centerLabel={data[active].name}
    />
  )
}`,
      },
      {
        id: 'patterns',
        title: '图案填充与最小扇区',
        description: 'minAngle 让占比很小的扇区也看得见。',
        align: 'start',
        render: () => (
          <PieChart
            data={[
              { name: '国内门店', value: 640, hue: 'accent', pattern: 'diagonal' },
              { name: '电商平台', value: 420, hue: 'aqua', pattern: 'dots' },
              { name: '海外门店', value: 160, hue: 'peach', pattern: 'crosshatch' },
              { name: '员工内购', value: 6, hue: 'coral' },
            ]}
            variant="pie"
            minAngle={6}
            showLegend
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      data={[
        { name: '国内门店', value: 640, hue: 'accent', pattern: 'diagonal' },
        { name: '电商平台', value: 420, hue: 'aqua', pattern: 'dots' },
        { name: '海外门店', value: 160, hue: 'peach', pattern: 'crosshatch' },
        { name: '员工内购', value: 6, hue: 'coral' },
      ]}
      variant="pie"
      minAngle={6}
      showLegend
    />
  )
}`,
      },
    ],
  },

  'radar-chart': {
    hero: {
      align: 'start',
      render: () => (
        <RadarChart
          angleKey="skill"
          showLegend
          data={RADAR_DATA}
          series={[
            { dataKey: 'current', label: '本季度' },
            { dataKey: 'benchmark', label: '上季度' },
          ]}
        />
      ),
      code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      angleKey="skill"
      showLegend
      data={[{ skill: '响应速度', current: 92, benchmark: 76 }]}
      series={[
        { dataKey: 'current', label: '本季度' },
        { dataKey: 'benchmark', label: '上季度' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'circle-grid',
        title: '圆形网格',
        align: 'start',
        render: () => (
          <RadarChart
            angleKey="skill"
            gridType="circle"
            showRadiusAxis
            data={RADAR_DATA}
            series={[{ dataKey: 'current', label: '综合评分', fillOpacity: 0.28 }]}
          />
        ),
        code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      angleKey="skill"
      gridType="circle"
      showRadiusAxis
      data={data}
      series={[{ dataKey: 'current', label: '综合评分', fillOpacity: 0.28 }]}
    />
  )
}`,
      },
      {
        id: 'dark-radar',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <RadarChart
            className="h-65.5"
            tone="ink"
            angleKey="skill"
            showLegend
            data={RADAR_DATA}
            series={[
              { dataKey: 'current', label: '本季度' },
              { dataKey: 'benchmark', label: '上季度' },
            ]}
          />
        ),
        code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      tone="ink"
      angleKey="skill"
      showLegend
      data={data}
      series={[{ dataKey: 'current', label: '本季度' }]}
    />
  )
}`,
      },
      {
        id: 'custom-domain-format',
        title: '自定义量程与格式化',
        description: 'domain 覆盖默认 [0, 100] 量程，valueFormatter 定制提示数值。',
        align: 'start',
        render: () => (
          <RadarChart
            angleKey="metric"
            domain={[0, 5]}
            showRadiusAxis
            valueFormatter={(v) => `${v} / 5 分`}
            data={[
              { metric: '稳定性', score: 4.8 },
              { metric: '文档', score: 4.4 },
              { metric: '性能', score: 4.9 },
              { metric: '易用性', score: 4.6 },
              { metric: '扩展性', score: 4.3 },
            ]}
            series={[{ dataKey: 'score', label: '产品评分', strokeWidth: 2.5 }]}
          />
        ),
        code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      angleKey="metric"
      domain={[0, 5]}
      showRadiusAxis
      valueFormatter={(v) => \`\${v} / 5 分\`}
      data={[
        { metric: '稳定性', score: 4.8 },
        { metric: '文档', score: 4.4 },
        { metric: '性能', score: 4.9 },
        { metric: '易用性', score: 4.6 },
        { metric: '扩展性', score: 4.3 },
      ]}
      series={[{ dataKey: 'score', label: '产品评分', strokeWidth: 2.5 }]}
    />
  )
}`,
      },
      {
        id: 'outline',
        title: '只画轮廓',
        align: 'start',
        render: () => (
          <RadarChart
            data={RADAR_DATA}
            angleKey="skill"
            showLegend
            series={[
              { dataKey: 'current', label: '本月' },
              { dataKey: 'benchmark', label: '行业基准', fillOpacity: 0, dashed: true, color: 'var(--glaze-n500)' },
            ]}
          />
        ),
        code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      data={data}
      angleKey="skill"
      showLegend
      series={[
        { dataKey: 'current', label: '本月' },
        { dataKey: 'benchmark', label: '行业基准', fillOpacity: 0, dashed: true, color: 'var(--glaze-n500)' },
      ]}
    />
  )
}`,
      },
    ],
  },

  'radial-chart': {
    hero: {
      align: 'start',
      render: () => (
        <div className="grid w-full grid-cols-1 place-items-center gap-6 sm:grid-cols-2">
          <RadialChart
            className="h-52.5"
            centerValue="86%"
            centerLabel="总达成率"
            data={[
              { name: '可用性', value: 94 },
              { name: '吞吐达成', value: 82 },
              { name: '缓存命中', value: 76 },
            ]}
          />
          <GaugeChart value={78} className="h-52.5 w-37" label="带宽利用率" />
        </div>
      ),
      code: `import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return <GaugeChart value={78} label="带宽利用率" />
}`,
    },
    examples: [
      {
        id: 'gauge-variants',
        title: '仪表盘形态',
        description: 'variant 可选 semicircle（半圆）、ring（整圆）。',
        align: 'start',
        render: () => (
          <div className="grid w-full grid-cols-1 place-items-center gap-4 sm:grid-cols-3">
            <GaugeChart value={92} variant="ring" hue="mint" label="健康度" unit="%" subLabel="极佳" className="h-42.5 w-24" />
            <GaugeChart value={68} variant="ring" label="CPU 负载" unit="%" subLabel="平稳" className="h-42.5 w-24" />
            <GaugeChart value={88} variant="semicircle" hue="coral" label="存储水位" unit="%" subLabel="建议扩容" className="h-42.5 w-37" />
          </div>
        ),
        code: `import { GaugeChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <GaugeChart value={92} variant="ring" hue="mint" label="健康度" unit="%" subLabel="极佳" />
      <GaugeChart value={68} variant="ring" label="CPU 负载" unit="%" />
      <GaugeChart value={88} variant="semicircle" hue="coral" label="存储水位" unit="%" />
    </div>
  )
}`,
      },
      {
        id: 'dark-radial',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <RadialChart
            tone="ink"
            centerValue="91%"
            centerLabel="季度 OKR"
            showLegend
            data={[
              { name: '营收', value: 96 },
              { name: '新客户', value: 92 },
              { name: '续约率', value: 85 },
            ]}
          />
        ),
        code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      tone="ink"
      centerValue="91%"
      centerLabel="季度 OKR"
      showLegend
      data={[
        { name: '营收', value: 96 },
        { name: '新客户', value: 92 },
      ]}
    />
  )
}`,
      },
      {
        id: 'custom-arc-and-gauge',
        title: '自定义量程、弧度与仪表盘提示',
        description: 'RadialChart 支持 startAngle / endAngle / max / barSize；GaugeChart 支持 valueText、showTooltip 与深色 tone。',
        align: 'start',
        render: () => (
          <div className="grid w-full grid-cols-1 place-items-center gap-6 sm:grid-cols-2">
            <RadialChart
              className="h-52.5"
              startAngle={225}
              endAngle={-45}
              max={500}
              barSize={10}
              centerValue="384 GB"
              centerLabel="对象存储"
              valueFormatter={(v) => `${v} / 500 GB`}
              data={[
                { name: '华东', value: 410 },
                { name: '华北', value: 360 },
                { name: '海外', value: 240 },
              ]}
            />
            <GaugeChart
              value={742}
              max={850}
              valueText="742"
              subLabel="安全评分优秀"
              label="安全合规分"
              barSize={14}
              showTooltip
              className="h-52.5 w-44"
            />
          </div>
        ),
        code: `import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <RadialChart
        startAngle={225}
        endAngle={-45}
        max={500}
        barSize={10}
        centerValue="384 GB"
        centerLabel="对象存储"
        valueFormatter={(v) => \`\${v} / 500 GB\`}
        data={[
          { name: '华东', value: 410 },
          { name: '华北', value: 360 },
        ]}
      />
      <GaugeChart
        value={742}
        max={850}
        valueText="742"
        subLabel="安全评分优秀"
        label="安全合规分"
        barSize={14}
        showTooltip
      />
    </div>
  )
}`,
      },
      {
        id: 'stacked',
        title: '单环堆叠',
        align: 'start',
        render: () => (
          <RadialChart
            stacked
            showLegend
            innerRadius="70%"
            barSize={18}
            centerValue="68%"
            centerLabel="已用"
            data={[
              { name: '照片', value: 34 },
              { name: '应用', value: 22, hue: 'aqua' },
              { name: '系统', value: 12, hue: 'peach' },
            ]}
          />
        ),
        code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      stacked
      showLegend
      innerRadius="70%"
      barSize={18}
      centerValue="68%"
      centerLabel="已用"
      data={[
        { name: '照片', value: 34 },
        { name: '应用', value: 22, hue: 'aqua' },
        { name: '系统', value: 12, hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'labels',
        title: '环上名称',
        align: 'start',
        render: () => (
          <RadialChart
            className="h-64"
            showLabels
            barSize={20}
            startAngle={90}
            endAngle={-180}
            data={[
              { name: '站立', value: 62, hue: 'aqua' },
              { name: '锻炼', value: 78, hue: 'mint' },
              { name: '活动', value: 91, hue: 'coral' },
            ]}
          />
        ),
        code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      className="h-64"
      showLabels
      barSize={20}
      startAngle={90}
      endAngle={-180}
      data={[
        { name: '站立', value: 62, hue: 'aqua' },
        { name: '锻炼', value: 78, hue: 'mint' },
        { name: '活动', value: 91, hue: 'coral' },
      ]}
    />
  )
}`,
      },
    ],
  },

  'scatter-chart': {
    hero: {
      align: 'start',
      render: () => (
        <ScatterChart
          xKey="latency"
          yKey="qps"
          zKey="size"
          xUnit="ms"
          yUnit="QPS"
          showLegend
          series={[
            {
              name: '主集群',
              data: [
                { latency: 14, qps: 1200, size: 180 },
                { latency: 22, qps: 2900, size: 310 },
                { latency: 31, qps: 4200, size: 360 },
              ],
            },
            {
              name: '灰度节点',
              data: [
                { latency: 11, qps: 1650, size: 190 },
                { latency: 19, qps: 3420, size: 320 },
              ],
            },
          ]}
        />
      ),
      code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="latency"
      yKey="qps"
      zKey="size"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: '主集群', data: [{ latency: 14, qps: 1200, size: 180 }] }]}
    />
  )
}`,
    },
    examples: [
      {
        id: '2d-correlation',
        title: '二维散点',
        description: '不传 zKey，所有点一样大。',
        align: 'start',
        render: () => (
          <ScatterChart
            className="h-60.5"
            xKey="cpu"
            yKey="temp"
            xUnit="%"
            yUnit="°C"
            showLegend
            series={[
              {
                name: '液冷机柜',
                data: [
                  { cpu: 25, temp: 34 },
                  { cpu: 45, temp: 41 },
                  { cpu: 65, temp: 48 },
                  { cpu: 85, temp: 54 },
                ],
              },
              {
                name: '风冷机柜',
                data: [
                  { cpu: 25, temp: 42 },
                  { cpu: 45, temp: 53 },
                  { cpu: 65, temp: 66 },
                  { cpu: 85, temp: 78 },
                ],
              },
            ]}
          />
        ),
        code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="cpu"
      yKey="temp"
      xUnit="%"
      yUnit="°C"
      series={[
        { name: '液冷机柜', data: [{ cpu: 25, temp: 34 }, { cpu: 85, temp: 54 }] },
        { name: '风冷机柜', data: [{ cpu: 25, temp: 42 }, { cpu: 85, temp: 78 }] },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-scatter',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <ScatterChart
            className="h-60.5"
            tone="ink"
            xKey="latency"
            yKey="qps"
            xUnit="ms"
            yUnit="QPS"
            showLegend
            series={[
              {
                name: '华东边缘',
                data: [
                  { latency: 10, qps: 2400 },
                  { latency: 15, qps: 3600 },
                  { latency: 21, qps: 4500 },
                ],
              },
              {
                name: '海外节点',
                data: [
                  { latency: 28, qps: 1800 },
                  { latency: 36, qps: 2600 },
                ],
              },
            ]}
          />
        ),
        code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      tone="ink"
      xKey="latency"
      yKey="qps"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: '华东边缘', data: [{ latency: 10, qps: 2400 }] }]}
    />
  )
}`,
      },
      {
        id: 'quadrant-and-format',
        title: '四象限参考线与坐标标签',
        description: 'xLabel / yLabel 自定义提示字段名，zRange 调整气泡范围，children 可插 Recharts ReferenceLine 划分象限。',
        align: 'start',
        render: () => (
          <ScatterChart
            xKey="latency"
            yKey="qps"
            zKey="size"
            xLabel="平均延迟"
            yLabel="吞吐量"
            xUnit="ms"
            yUnit="QPS"
            zRange={[60, 400]}
            yTickFormatter={(v) => `${(Number(v) / 1000).toFixed(1)}k`}
            showLegend
            series={[
              {
                name: '核心集群',
                data: [
                  { latency: 12, qps: 3800, size: 320 },
                  { latency: 18, qps: 3100, size: 240 },
                  { latency: 29, qps: 1900, size: 180 },
                ],
              },
              {
                name: '边缘节点',
                data: [
                  { latency: 15, qps: 2200, size: 160 },
                  { latency: 24, qps: 3500, size: 280 },
                ],
              },
            ]}
          >
            <ReferenceLine x={20} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
            <ReferenceLine y={2800} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
          </ScatterChart>
        ),
        code: `import { ReferenceLine } from 'recharts'
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="latency"
      yKey="qps"
      zKey="size"
      xLabel="平均延迟"
      yLabel="吞吐量"
      xUnit="ms"
      zRange={[60, 400]}
      yTickFormatter={(v) => \`\${(Number(v) / 1000).toFixed(1)}k\`}
      series={series}
    >
      <ReferenceLine x={20} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
      <ReferenceLine y={2800} stroke="var(--glaze-n300)" strokeDasharray="4 4" />
    </ScatterChart>
  )
}`,
      },
      {
        id: 'shapes-and-fit',
        title: '形状与拟合线',
        align: 'start',
        render: () => (
          <ScatterChart
            xKey="height"
            yKey="weight"
            xLabel="身高"
            yLabel="体重"
            xUnit="cm"
            yUnit="kg"
            xDomain={[150, 190]}
            yDomain={[40, 90]}
            series={[
              { name: '男', data: RISE_DATA, shape: 'triangle', line: 'fit' },
              { name: '女', data: FALL_DATA, shape: 'diamond', line: 'fit', hue: 'peach' },
            ]}
          />
        ),
        code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="height"
      yKey="weight"
      xLabel="身高"
      yLabel="体重"
      xUnit="cm"
      yUnit="kg"
      xDomain={[150, 190]}
      yDomain={[40, 90]}
      series={[
        { name: '男', data: men, shape: 'triangle', line: 'fit' },
        { name: '女', data: women, shape: 'diamond', line: 'fit', hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'labels-and-errors',
        title: '点名称与误差线',
        align: 'start',
        render: () => (
          <ScatterChart
            className="h-68"
            xKey="price"
            yKey="sales"
            xLabel="单价"
            yLabel="月销量"
            labelKey="name"
            errorXKey="pe"
            errorYKey="se"
            showLegend={false}
            xDomain={[0, 480]}
            yDomain={[0, 1000]}
            annotations={[{ x: 240 }, { y: 500 }]}
            bands={[{ x1: 0, x2: 240, y1: 500, y2: 1000, label: '主推', hue: 'mint' }]}
            xTitle="单价（元）"
            yTitle="月销量（件）"
            series={[{ name: '商品', data: SKU_DATA }]}
          />
        ),
        code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      className="h-68"
      xKey="price"
      yKey="sales"
      xLabel="单价"
      yLabel="月销量"
      labelKey="name"
      errorXKey="pe"
      errorYKey="se"
      showLegend={false}
      xDomain={[0, 480]}
      yDomain={[0, 1000]}
      annotations={[{ x: 240 }, { y: 500 }]}
      bands={[{ x1: 0, x2: 240, y1: 500, y2: 1000, label: '主推', hue: 'mint' }]}
      xTitle="单价（元）"
      yTitle="月销量（件）"
      series={[{ name: '商品', data: products }]}
    />
  )
}`,
      },
      {
        id: 'log-axis',
        title: '对数轴',
        description: '数值跨几个数量级时，用 xAxisProps 换成对数轴。',
        align: 'start',
        render: () => (
          <ScatterChart
            className="h-68"
            xKey="users"
            yKey="retention"
            xLabel="用户数"
            yLabel="次月留存"
            yUnit="%"
            labelKey="name"
            showLegend={false}
            xDomain={[100, 1000000]}
            yDomain={[0, 80]}
            xAxisProps={{ scale: 'log', ticks: [100, 1000, 10000, 100000, 1000000] }}
            xTickFormatter={(v) => Number(v).toLocaleString('en-US')}
            xTitle="用户数"
            yTitle="次月留存（%）"
            series={[{ name: '功能', data: ADOPTION_DATA }]}
          />
        ),
        code: `import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      className="h-68"
      xKey="users"
      yKey="retention"
      xLabel="用户数"
      yLabel="次月留存"
      yUnit="%"
      labelKey="name"
      showLegend={false}
      xDomain={[100, 1000000]}
      yDomain={[0, 80]}
      xAxisProps={{ scale: 'log', ticks: [100, 1000, 10000, 100000, 1000000] }}
      xTickFormatter={(v) => Number(v).toLocaleString('en-US')}
      xTitle="用户数"
      yTitle="次月留存（%）"
      series={[{ name: '功能', data: data }]}
    />
  )
}`,
      },
      {
        id: 'selectable',
        title: '点击数据点',
        description: 'onPointClick 返回点中的那一行，markers 标出它。',
        align: 'start',
        render: () => <SelectableScatterDemo />,
        code: `import * as React from 'react'
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  const [picked, setPicked] = React.useState(products[3]!)
  return (
    <ScatterChart
      className="h-60"
      xKey="price"
      yKey="sales"
      xLabel="单价"
      yLabel="月销量"
      xUnit="元"
      yUnit="件"
      showLegend={false}
      xDomain={[0, 500]}
      xAxisProps={{ ticks: [0, 100, 200, 300, 400, 500] }}
      yDomain={[0, 1000]}
      markers={[{ x: picked.price, y: picked.sales, label: picked.name, hue: 'coral' }]}
      onPointClick={(row) => setPicked(row as typeof picked)}
      series={[{ name: '商品', data: products }]}
    />
  )
}`,
      },
    ],
  },

  'composed-chart': {
    hero: {
      align: 'start',
      render: () => (
        <ComposedChart
          data={REVENUE_DATA}
          xKey="quarter"
          className="h-65.5"
          showLegend
          series={[
            { dataKey: 'enterprise', type: 'bar', label: '企业订阅', unit: '万' },
            { dataKey: 'selfServe', type: 'bar', label: '自助版', unit: '万' },
            { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', unit: '%' },
          ]}
        />
      ),
      code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={[{ quarter: 'Q1', enterprise: 240, selfServe: 120, margin: 64 }]}
      xKey="quarter"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业订阅', unit: '万' },
        { dataKey: 'selfServe', type: 'bar', label: '自助版', unit: '万' },
        { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', unit: '%' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'stacked-bar-area-line',
        title: '多类型组合',
        description: 'stackId 相同的柱子堆在一起；yAxisId 设为 right 的序列用右轴。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={REVENUE_DATA}
            xKey="quarter"
            className="h-65.5"
            showLegend
            series={[
              { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: '企业订阅', unit: '万' },
              { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: '自助版', unit: '万' },
              { dataKey: 'forecast', type: 'line', label: '营收目标', dashed: true, unit: '万' },
              { dataKey: 'margin', type: 'area', label: '毛利率', yAxisId: 'right', unit: '%', fillOpacity: 0.14 },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      series={[
        { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: '企业订阅' },
        { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: '自助版' },
        { dataKey: 'forecast', type: 'line', label: '营收目标', dashed: true },
        { dataKey: 'margin', type: 'area', label: '毛利率', yAxisId: 'right' },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-composed',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <ComposedChart
            data={REVENUE_DATA}
            xKey="quarter"
            className="h-63"
            tone="ink"
            showLegend
            series={[
              { dataKey: 'enterprise', type: 'bar', label: '企业营收', unit: '万' },
              { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', unit: '%' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      tone="ink"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业营收' },
        { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right' },
      ]}
    />
  )
}`,
      },
      {
        id: 'dual-axis-format-and-ref',
        title: '双轴格式化与右轴参考线',
        description: 'leftYTickFormatter / rightYTickFormatter 分别格式化左右坐标轴，barSize 控制柱宽，children 可插右轴 ReferenceLine。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={REVENUE_DATA}
            xKey="quarter"
            className="h-65.5"
            curve="linear"
            showLegend
            leftYTickFormatter={(v) => `¥${v}万`}
            rightYTickFormatter={(v) => `${v}%`}
            valueFormatter={(v, name) => (name === '毛利率' ? `${v}%` : `¥${v} 万`)}
            series={[
              { dataKey: 'enterprise', type: 'bar', label: '企业营收', barSize: 28 },
              { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right', strokeWidth: 2.5 },
            ]}
          >
            <ReferenceLine yAxisId="right" y={70} stroke="var(--glaze-mint-500)" strokeDasharray="4 4" />
          </ComposedChart>
        ),
        code: `import { ReferenceLine } from 'recharts'
import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      curve="linear"
      leftYTickFormatter={(v) => \`¥\${v}万\`}
      rightYTickFormatter={(v) => \`\${v}%\`}
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业营收', barSize: 28 },
        { dataKey: 'margin', type: 'line', label: '毛利率', yAxisId: 'right' },
      ]}
    >
      <ReferenceLine yAxisId="right" y={70} stroke="var(--glaze-mint-500)" strokeDasharray="4 4" />
    </ComposedChart>
  )
}`,
      },
      {
        id: 'forecast-band',
        title: '预测区间',
        description: '面积画区间，折线画走势，散点画实测值。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={FORECAST_DATA}
            xKey="month"
            annotations={[{ x: '4月', label: '预测起点' }]}
            series={[
              { type: 'area', dataKey: 'range', label: '预测区间', unit: '万', strokeWidth: 0, pattern: 'diagonal', fillOpacity: 0.35 },
              { type: 'line', dataKey: 'actual', label: '实际', unit: '万', hue: 'accent' },
              { type: 'line', dataKey: 'forecast', label: '预测', unit: '万', hue: 'accent', dashed: true, showDots: false },
              { type: 'scatter', dataKey: 'sample', label: '抽样', unit: '万', hue: 'peach' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="month"
      annotations={[{ x: '4月', label: '预测起点' }]}
      series={[
        { type: 'area', dataKey: 'range', label: '预测区间', unit: '万', strokeWidth: 0, pattern: 'diagonal', fillOpacity: 0.35 },
        { type: 'line', dataKey: 'actual', label: '实际', unit: '万', hue: 'accent' },
        { type: 'line', dataKey: 'forecast', label: '预测', unit: '万', hue: 'accent', dashed: true, showDots: false },
        { type: 'scatter', dataKey: 'sample', label: '抽样', unit: '万', hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'pareto',
        title: '帕累托图',
        align: 'start',
        render: () => (
          <ComposedChart
            data={PARETO_DATA}
            xKey="reason"
            rightYTickFormatter={(v) => `${v}%`}
            rightYAxisProps={{ domain: [0, 100] }}
            series={[
              { type: 'bar', dataKey: 'count', label: '退货单', unit: '单', barSize: 32, showLabels: true },
              { type: 'line', dataKey: 'share', label: '累计占比', unit: '%', yAxisId: 'right', hue: 'peach' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="reason"
      rightYTickFormatter={(v) => \`\${v}%\`}
      rightYAxisProps={{ domain: [0, 100] }}
      series={[
        { type: 'bar', dataKey: 'count', label: '退货单', unit: '单', barSize: 32, showLabels: true },
        { type: 'line', dataKey: 'share', label: '累计占比', unit: '%', yAxisId: 'right', hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'horizontal',
        title: '横向',
        align: 'start',
        render: () => (
          <ComposedChart
            data={PARETO_DATA}
            xKey="reason"
            orientation="horizontal"
            series={[
              { type: 'bar', dataKey: 'count', label: '本月', unit: '单', barSize: 14 },
              { type: 'line', dataKey: 'prev', label: '上月', unit: '单', hue: 'peach' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="reason"
      orientation="horizontal"
      series={[
        { type: 'bar', dataKey: 'count', label: '本月', unit: '单', barSize: 14 },
        { type: 'line', dataKey: 'prev', label: '上月', unit: '单', hue: 'peach' },
      ]}
    />
  )
}`,
      },
      {
        id: 'brush',
        title: '范围滑块',
        description: '拖动两端改变显示范围，拖动中间平移。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={LOAD_DATA}
            xKey="hour"
            className="h-76"
            brush={{ startIndex: 12, endIndex: 36 }}
            series={[
              { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
              { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="hour"
      className="h-76"
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[
        { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
        { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
      ]}
    />
  )
}`,
      },
      {
        id: 'drag-zoom',
        title: '框选缩放',
        description: '在图上按住拖动选出一段，右上角的按钮恢复全部数据。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={LOAD_DATA}
            xKey="hour"
            zoomable
            series={[
              { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
              { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="hour"
      zoomable
      series={[
        { type: 'bar', dataKey: 'requests', label: '请求数', unit: '次/秒' },
        { type: 'line', dataKey: 'latency', label: 'P95 延迟', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
      ]}
    />
  )
}`,
      },
      {
        id: 'bands-and-titles',
        title: '区间、标记点与轴标题',
        description: 'yTitle 和 rightYTitle 分别设置左右坐标轴的标题。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={REVENUE_DATA}
            xKey="quarter"
            className="h-76"
            xTitle="季度"
            yTitle="营收（万元）"
            rightYTitle="毛利率（%）"
            bands={[{ x1: 'Q3', x2: 'Q4', label: '旺季', hue: 'peach' }]}
            markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
            yAxisProps={{ domain: [0, 500] }}
            rightYAxisProps={{ domain: [40, 80] }}
            series={[
              { type: 'bar', dataKey: 'enterprise', label: '企业订阅', unit: '万', barSize: 32 },
              { type: 'line', dataKey: 'margin', label: '毛利率', unit: '%', yAxisId: 'right', hue: 'aqua' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      className="h-76"
      xTitle="季度"
      yTitle="营收（万元）"
      rightYTitle="毛利率（%）"
      bands={[{ x1: 'Q3', x2: 'Q4', label: '旺季', hue: 'peach' }]}
      markers={[{ x: 'Q4', y: 396, label: '年内最高', hue: 'coral' }]}
      yAxisProps={{ domain: [0, 500] }}
      rightYAxisProps={{ domain: [40, 80] }}
      series={[
        { type: 'bar', dataKey: 'enterprise', label: '企业订阅', unit: '万', barSize: 32 },
        { type: 'line', dataKey: 'margin', label: '毛利率', unit: '%', yAxisId: 'right', hue: 'aqua' },
      ]}
    />
  )
}`,
      },
      {
        id: 'error-bars',
        title: '误差线',
        description: 'errorKey 指向误差字段，值是距离或 [下, 上]。',
        align: 'start',
        render: () => (
          <ComposedChart
            data={TRIAL_DATA}
            xKey="day"
            series={[
              { type: 'bar', dataKey: 'score', label: '实验组', unit: '分', errorKey: 'error', barSize: 28 },
              { type: 'line', dataKey: 'control', label: '对照组', unit: '分', hue: 'peach' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="day"
      series={[
        { type: 'bar', dataKey: 'score', label: '实验组', unit: '分', errorKey: 'error', barSize: 28 },
        { type: 'line', dataKey: 'control', label: '对照组', unit: '分', hue: 'peach' },
      ]}
    />
  )
}`,
      },
    ],
  },

  'spark-chart': {
    hero: {
      render: () => (
        <div className="grid w-full max-w-lg grid-cols-3 gap-4">
          <div className="rounded-inner bg-glaze-n25 p-3">
            <span className="text-2xs font-medium text-glaze-n700">面积</span>
            <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" className="h-12" />
          </div>
          <div className="rounded-inner bg-glaze-n25 p-3">
            <span className="text-2xs font-medium text-glaze-n700">折线</span>
            <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" className="h-12" />
          </div>
          <div className="rounded-inner bg-glaze-n25 p-3">
            <span className="text-2xs font-medium text-glaze-n700">柱状</span>
            <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" className="h-12" />
          </div>
        </div>
      ),
      code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" className="h-12" />
      <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" className="h-12" />
      <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" className="h-12" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'inside-metric-tiles',
        title: '指标卡片',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            <Tile tone="white" className="p-5 min-h-32">
              <span className="text-xs font-medium text-glaze-n600">活跃用户</span>
              <span className="font-glaze-display text-2xl font-semibold">12,480</span>
              <SparkChart data={[82, 91, 88, 102, 114, 124]} variant="area" className="h-9.5" unit="k" />
            </Tile>
            <Tile tone="accent" className="p-5 min-h-32">
              <span className="text-xs font-medium opacity-75">缓存命中率</span>
              <span className="font-glaze-display text-2xl font-semibold">96.4%</span>
              <SparkChart data={[91, 93, 92, 95, 94, 96.4]} variant="line" curve="linear" className="h-9.5" unit="%" />
            </Tile>
            <Tile tone="ink" className="p-5 min-h-32">
              <span className="text-xs font-medium opacity-75">每秒请求</span>
              <span className="font-glaze-display text-2xl font-semibold">48.2k</span>
              <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" className="h-9.5" unit="k/s" />
            </Tile>
          </div>
        ),
        code: `import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <span className="text-xs opacity-75">每秒请求</span>
      <span className="font-glaze-display text-2xl font-semibold">48.2k</span>
      <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" className="h-9.5" unit="k/s" />
    </Tile>
  )
}`,
      },
      {
        id: 'curve-and-highlight',
        title: '末项高亮',
        description: 'highlightLast 默认开启，传 false 关闭。',
        render: () => (
          <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1 rounded-inner bg-glaze-n25 p-3.5">
              <span className="text-xs font-medium text-glaze-n700">高亮末项</span>
              <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast className="h-12" />
            </div>
            <div className="flex flex-col gap-1 rounded-inner bg-glaze-n25 p-3.5">
              <span className="text-xs font-medium text-glaze-n700">不高亮</span>
              <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast={false} className="h-12" />
            </div>
          </div>
        ),
        code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast className="h-12" />
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast={false} className="h-12" />
    </div>
  )
}`,
      },
      {
        id: 'labeled-and-no-tooltip',
        title: '带标签数据、自定义格式与静默态',
        description: 'data 传 { label, value } 对象数组时悬停提示显示对应日期标签；showTooltip={false} 用于表格行内嵌静态趋势。',
        render: () => (
          <div className="flex w-full max-w-lg flex-col gap-4">
            <div className="rounded-inner bg-glaze-n25 p-3.5">
              <div className="mb-1 text-xs font-medium text-glaze-n700">带标签悬停提示</div>
              <SparkChart
                data={[
                  { label: '周一', value: 124 },
                  { label: '周二', value: 168 },
                  { label: '周三', value: 152 },
                  { label: '周四', value: 210 },
                  { label: '周五', value: 248 },
                ]}
                variant="area"
               
                label="订单量"
                strokeWidth={2.8}
                valueFormatter={(v) => `${v} 单`}
                className="h-14"
              />
            </div>
            <div className="flex items-center justify-between rounded-inner bg-glaze-n25 px-4 py-2.5">
              <span className="text-sm font-medium">静默内嵌（showTooltip=false）</span>
              <SparkChart
                data={[18, 24, 21, 29, 34, 38]}
                variant="line"
               
                showTooltip={false}
                className="h-8 w-28"
              />
            </div>
          </div>
        ),
        code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <SparkChart
        data={[
          { label: '周一', value: 124 },
          { label: '周二', value: 168 },
          { label: '周三', value: 248 },
        ]}
        variant="area"
       
        label="订单量"
        valueFormatter={(v) => \`\${v} 单\`}
        className="h-14"
      />
      <SparkChart data={[18, 24, 21, 29, 34]} variant="line" showTooltip={false} className="h-8 w-28" />
    </div>
  )
}`,
      },
    ],
  },

  'heatmap-chart': {
    hero: {
      align: 'start',
      render: () => (
        <HeatmapChart
          rows={5}
          columns={14}
          rowLabels={['周一', '周二', '周三', '周四', '周五']}
          axisLabels={['08 时', '12 时', '16 时', '20 时']}
          showLegend
          values={[
            1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0,
            0, 1, 2, 3, 4, 4, 2, 1, 2, 3, 4, 2, 1, 1,
            1, 2, 4, 4, 3, 2, 1, 3, 4, 3, 2, 1, 1, 0,
            0, 2, 3, 3, 2, 1, 2, 3, 4, 4, 3, 2, 1, 0,
            1, 3, 4, 3, 2, 1, 1, 2, 2, 3, 2, 1, 0, 0,
          ]}
        />
      ),
      code: `import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  return (
    <HeatmapChart
      rows={5}
      columns={14}
      rowLabels={['周一', '周二', '周三', '周四', '周五']}
      axisLabels={['08 时', '12 时', '16 时', '20 时']}
      showLegend
      values={[1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'custom-tooltip-and-scale',
        title: '连续数值自动分档与自定义提示',
        description: '不传 hue 时使用内置多色阶；values 传真实连续数值会自动分 4 档，cellTooltip 自定义单元格悬浮提示。',
        align: 'start',
        render: () => (
          <HeatmapChart
            rows={4}
            columns={12}
            rowLabels={['华东', '华北', '华南', '海外']}
            axisLabels={['00:00', '06:00', '12:00', '18:00']}
            showLegend
            cellTooltip={({ row, col, value }) => `${['华东', '华北', '华南', '海外'][row]} · ${String(col * 2).padStart(2, '0')}:00 · ${value} req/s`}
            values={[
              80, 120, 260, 480, 620, 810, 920, 740, 560, 410, 220, 110,
              60, 95, 210, 390, 540, 760, 840, 680, 490, 320, 180, 90,
              40, 70, 180, 310, 460, 650, 710, 580, 420, 290, 150, 80,
              110, 180, 340, 520, 480, 390, 420, 610, 780, 640, 390, 190,
            ]}
          />
        ),
        code: `import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  const regions = ['华东', '华北', '华南', '海外']
  return (
    <HeatmapChart
      rows={4}
      columns={12}
      rowLabels={regions}
      axisLabels={['00:00', '06:00', '12:00', '18:00']}
      showLegend
      cellTooltip={({ row, col, value }) => \`\${regions[row]} · \${col * 2}:00 · \${value} req/s\`}
      values={[80, 120, 260, 480, 620, 810, 920, 740, 560, 410, 220, 110]}
    />
  )
}`,
      },
      {
        id: 'dark-heatmap',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <HeatmapChart
            rows={4}
            columns={12}
            tone="ink"
            rowLabels={['周一', '周二', '周三', '周四']}
            axisLabels={['上午', '午间', '下午', '晚间']}
            showLegend
            values={[
              0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 0,
              1, 2, 3, 4, 4, 3, 2, 2, 3, 4, 1, 1,
              0, 1, 3, 4, 3, 2, 1, 2, 4, 3, 2, 0,
              1, 2, 2, 3, 4, 4, 3, 2, 3, 2, 1, 0,
            ]}
          />
        ),
        code: `import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  return (
    <HeatmapChart
      rows={4}
      columns={12}
      tone="ink"
      rowLabels={['周一', '周二', '周三', '周四']}
      showLegend
      values={[0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 0]}
    />
  )
}`,
      },
    ],
  },

  'funnel-chart': {
    hero: {
      render: () => (
        <div className="mx-auto w-full max-w-lg">
          <FunnelChart
            showConversion
            hue="accent"
            steps={[
              { label: '访问落地页', value: 12480 },
              { label: '注册试用', value: 4860 },
              { label: '完成首次部署', value: 2180 },
              { label: '付费订阅', value: 740 },
            ]}
          />
        </div>
      ),
      code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      showConversion
      hue="accent"
      steps={[
        { label: '访问落地页', value: 12480 },
        { label: '注册试用', value: 4860 },
        { label: '完成首次部署', value: 2180 },
        { label: '付费订阅', value: 740 },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'centered',
        title: '居中形态',
        render: () => (
          <div className="mx-auto w-full max-w-lg">
            <FunnelChart
              variant="centered"
              steps={[
                { label: '线索进入', value: 820 },
                { label: '方案演示', value: 490 },
                { label: '商务报价', value: 240 },
                { label: '正式签约', value: 128 },
              ]}
            />
          </div>
        ),
        code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      variant="centered"
      steps={[
        { label: '线索进入', value: 820 },
        { label: '方案演示', value: 490 },
        { label: '商务报价', value: 240 },
        { label: '正式签约', value: 128 },
      ]}
    />
  )
}`,
      },
      {
        id: 'display-value-and-dark',
        title: '自定义显示文本与深色背景',
        description: '步骤支持 displayValue 与显式 pct；tone="ink" 适配深色卡片。',
        surface: 'dark',
        render: () => (
          <div className="mx-auto w-full max-w-lg">
            <FunnelChart
              tone="ink"
              variant="centered"
              showConversion
              hue="accent"
              steps={[
                { label: '商机总额', displayValue: '¥480万', pct: 100 },
                { label: '进入 POC', displayValue: '¥290万', pct: 60 },
                { label: '法务审批', displayValue: '¥165万', pct: 34 },
                { label: '回款确认', displayValue: '¥128万', pct: 27 },
              ]}
            />
          </div>
        ),
        code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      tone="ink"
      variant="centered"
      showConversion
      hue="accent"
      steps={[
        { label: '商机总额', displayValue: '¥480万', pct: 100 },
        { label: '进入 POC', displayValue: '¥290万', pct: 60 },
        { label: '法务审批', displayValue: '¥165万', pct: 34 },
        { label: '回款确认', displayValue: '¥128万', pct: 27 },
      ]}
    />
  )
}`,
      },
      {
        id: 'trapezoid',
        title: '梯形漏斗',
        align: 'start',
        render: () => (
          <FunnelChart
            variant="trapezoid"
            steps={[
              { label: '浏览商品', value: 12480, displayValue: '12,480' },
              { label: '加入购物车', value: 5210, displayValue: '5,210' },
              { label: '提交订单', value: 2860, displayValue: '2,860' },
              { label: '完成支付', value: 2390, displayValue: '2,390' },
            ]}
          />
        ),
        code: `import { FunnelChart } from '@/components/ui/funnel-chart'

export function Example() {
  return (
    <FunnelChart
      variant="trapezoid"
      steps={[
        { label: '浏览商品', value: 12480, displayValue: '12,480' },
        { label: '加入购物车', value: 5210, displayValue: '5,210' },
        { label: '提交订单', value: 2860, displayValue: '2,860' },
        { label: '完成支付', value: 2390, displayValue: '2,390' },
      ]}
    />
  )
}`,
      },
    ],
  },

  'treemap-chart': {
    hero: {
      align: 'start',
      render: () => (
        <TreemapChart
          data={[
            { name: 'GPU 推理集群', size: 420 },
            { name: '对象存储', size: 260 },
            { name: '边缘带宽', size: 190 },
            { name: '托管数据库', size: 150 },
            { name: '日志检索', size: 95 },
            { name: '监控告警', size: 65 },
          ]}
          valueFormatter={(v) => `¥${Number(v).toLocaleString()}`}
        />
      ),
      code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      data={[
        { name: 'GPU 推理集群', size: 420 },
        { name: '对象存储', size: 260 },
        { name: '边缘带宽', size: 190 },
      ]}
      valueFormatter={(v) => \`¥\${v}\`}
    />
  )
}`,
    },
    examples: [
      {
        id: 'nested-and-datakey',
        title: '层级分组与自定义数值键',
        description: '通过 children 构建分组层级，dataKey 指定数值字段名；不传 hue 时自动循环分配色系。',
        align: 'start',
        render: () => (
          <TreemapChart
            dataKey="gb"
            valueFormatter={(v) => `${v} GB`}
            data={[
              {
                name: '数据库',
                children: [
                  { name: '订单主库', gb: 320 },
                  { name: '分析只读库', gb: 210 },
                ],
              },
              {
                name: '对象存储',
                children: [
                  { name: '媒体资源', gb: 280 },
                  { name: '冷备归档', gb: 160 },
                ],
              },
              { name: '日志索引', gb: 120 },
            ]}
          />
        ),
        code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      dataKey="gb"
      valueFormatter={(v) => \`\${v} GB\`}
      data={[
        {
          name: '数据库',
          children: [
            { name: '订单主库', gb: 320 },
            { name: '分析只读库', gb: 210 },
          ],
        },
        {
          name: '对象存储',
          children: [
            { name: '媒体资源', gb: 280 },
            { name: '冷备归档', gb: 160 },
          ],
        },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-treemap',
        title: '深色背景与高亮色块',
        description: 'tone="ink" 适配深色容器；单项传 color 可用实色突出重点。',
        align: 'start',
        surface: 'dark',
        render: () => (
          <TreemapChart
            tone="ink"
            data={[
              { name: '推理算力', size: 480, color: 'var(--glaze-accent-500)' },
              { name: '向量检索', size: 220 },
              { name: '带宽分发', size: 170 },
              { name: '对象存储', size: 130 },
            ]}
            valueFormatter={(v) => `¥${v} 万`}
          />
        ),
        code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      tone="ink"
      data={[
        { name: '推理算力', size: 480, color: 'var(--glaze-accent-500)' },
        { name: '向量检索', size: 220 },
        { name: '带宽分发', size: 170 },
      ]}
      valueFormatter={(v) => \`¥\${v} 万\`}
    />
  )
}`,
      },
      {
        id: 'drilldown',
        title: '逐级下钻',
        description: '点击分组进入下一级，面包屑返回。',
        align: 'start',
        render: () => (
          <TreemapChart drilldown data={BUDGET_TREE} valueFormatter={(v) => `¥${v} 万`} />
        ),
        code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart drilldown data={data} valueFormatter={(v) => \`¥\${v} 万\`} />
  )
}`,
      },
    ],
  },

  'sunburst-chart': {
    hero: {
      align: 'start',
      render: () => (
        <SunburstChart
          data={EXPENSE_RINGS}
          centerValue="¥9,180"
          centerLabel="本月支出"
          valueFormatter={(v) => `¥${Number(v).toLocaleString('en-US')}`}
        />
      ),
      code: `import { SunburstChart } from '@/components/ui/sunburst-chart'

export function Example() {
  return (
    <SunburstChart
      data={data}
      centerValue="¥9,180"
      centerLabel="本月支出"
      valueFormatter={(v) => \`¥\${Number(v).toLocaleString('en-US')}\`}
    />
  )
}`,
    },
    examples: [
      {
        id: 'three-levels',
        title: '三层结构',
        description: 'hue 设在哪一层，下面几层就沿用它的色系。',
        align: 'start',
        render: () => (
          <SunburstChart
            className="h-88"
            innerRadius={34}
            data={[
              {
                name: '东区',
                hue: 'accent',
                children: [
                  { name: '上海', children: [{ name: '徐汇', value: 42 }, { name: '浦东', value: 58 }] },
                  { name: '杭州', children: [{ name: '西湖', value: 36 }, { name: '滨江', value: 28 }] },
                ],
              },
              {
                name: '南区',
                hue: 'aqua',
                children: [
                  { name: '深圳', children: [{ name: '南山', value: 46 }, { name: '福田', value: 30 }] },
                  { name: '广州', value: 40 },
                ],
              },
              { name: '北区', hue: 'peach', children: [{ name: '北京', value: 62 }, { name: '天津', value: 24 }] },
            ]}
          />
        ),
        code: `import { SunburstChart } from '@/components/ui/sunburst-chart'

export function Example() {
  return (
    <SunburstChart
      className="h-88"
      innerRadius={34}
      data={[
        {
          name: '东区',
          hue: 'accent',
          children: [
            { name: '上海', children: [{ name: '徐汇', value: 42 }, { name: '浦东', value: 58 }] },
            { name: '杭州', children: [{ name: '西湖', value: 36 }, { name: '滨江', value: 28 }] },
          ],
        },
        {
          name: '南区',
          hue: 'aqua',
          children: [
            { name: '深圳', children: [{ name: '南山', value: 46 }, { name: '福田', value: 30 }] },
            { name: '广州', value: 40 },
          ],
        },
        { name: '北区', hue: 'peach', children: [{ name: '北京', value: 62 }, { name: '天津', value: 24 }] },
      ]}
    />
  )
}`,
      },
      {
        id: 'half-circle',
        title: '半圆',
        align: 'start',
        render: () => (
          <SunburstChart
            className="aspect-auto h-64 w-full"
            data={EXPENSE_RINGS}
            startAngle={0}
            endAngle={180}
          />
        ),
        code: `import { SunburstChart } from '@/components/ui/sunburst-chart'

export function Example() {
  return (
    <SunburstChart
      className="aspect-auto h-64 w-full"
      data={data}
      startAngle={0}
      endAngle={180}
    />
  )
}`,
      },
      {
        id: 'dark-sunburst',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <SunburstChart tone="ink" data={EXPENSE_RINGS} centerLabel="支出" />
        ),
        code: `import { SunburstChart } from '@/components/ui/sunburst-chart'

export function Example() {
  return (
    <SunburstChart tone="ink" data={data} centerLabel="支出" />
  )
}`,
      },
      {
        id: 'selectable',
        title: '点击选中',
        description: 'onNodeClick 返回点中的扇区。',
        align: 'start',
        render: () => <SelectableSunburstDemo />,
        code: `import * as React from 'react'
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

const total = (node: SunburstNode): number =>
  node.children?.reduce((sum, child) => sum + total(child), 0) ?? node.value ?? 0

export function Example() {
  const [node, setNode] = React.useState<SunburstNode>(data[0]!)
  return (
    <SunburstChart
      data={data}
      centerValue={\`¥\${total(node).toLocaleString('en-US')}\`}
      centerLabel={node.name}
      onNodeClick={setNode}
    />
  )
}`,
      },
    ],
  },

  'candlestick-chart': {
    hero: {
      align: 'start',
      render: () => (
        <CandlestickChart data={CANDLES} averages={[{ period: 5 }, { period: 10 }]} />
      ),
      code: `import { CandlestickChart } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <CandlestickChart data={data} averages={[{ period: 5 }, { period: 10 }]} />
  )
}`,
    },
    examples: [
      {
        id: 'brush-and-lines',
        title: '范围滑块与价格线',
        align: 'start',
        render: () => (
          <CandlestickChart
            className="h-80"
            data={CANDLES}
            brush={{ startIndex: 14 }}
            annotations={[{ y: 196, label: '成本价', hue: 'accent' }]}
          />
        ),
        code: `import { CandlestickChart } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <CandlestickChart
      className="h-80"
      data={data}
      brush={{ startIndex: 14 }}
      annotations={[{ y: 196, label: '成本价', hue: 'accent' }]}
    />
  )
}`,
      },
      {
        id: 'colors-and-zoom',
        title: '涨跌颜色与框选缩放',
        description: '默认红涨绿跌，用 upHue 和 downHue 改成绿涨红跌。',
        align: 'start',
        render: () => (
          <CandlestickChart data={CANDLES} upHue="mint" downHue="coral" showVolume={false} zoomable />
        ),
        code: `import { CandlestickChart } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <CandlestickChart data={data} upHue="mint" downHue="coral" showVolume={false} zoomable />
  )
}`,
      },
      {
        id: 'dark-candles',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <CandlestickChart tone="ink" data={CANDLES} averages={[{ period: 10, hue: 'lemon' }]} />
        ),
        code: `import { CandlestickChart } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <CandlestickChart tone="ink" data={data} averages={[{ period: 10, hue: 'lemon' }]} />
  )
}`,
      },
      {
        id: 'sync',
        title: '多图联动',
        description: 'syncId 相同的图表共用悬停位置。',
        align: 'start',
        render: () => (
          <div className="flex w-full flex-col gap-3">
            <CandlestickChart data={CANDLES} className="h-60" syncId="stock" showVolume={false} showXAxis={false} yAxisWidth={56} />
            <BarChart
              data={FLOW_DATA}
              xKey="time"
              className="h-36"
              syncId="stock"
              showYAxis
              yAxisWidth={56}
              yAxisProps={{ orientation: 'right' }}
              margin={{ right: 4 }}
              annotations={[{ y: 0 }]}
              series={[{ dataKey: 'flow', label: '主力净流入', unit: '万', hue: 'coral', negativeHue: 'mint' }]}
            />
          </div>
        ),
        code: `import { BarChart } from '@/components/ui/bar-chart'
import { CandlestickChart } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <CandlestickChart data={candles} className="h-60" syncId="stock" showVolume={false} showXAxis={false} yAxisWidth={56} />
      <BarChart
        data={flows}
        xKey="time"
        className="h-36"
        syncId="stock"
        showYAxis
        yAxisWidth={56}
        yAxisProps={{ orientation: 'right' }}
        margin={{ right: 4 }}
        annotations={[{ y: 0 }]}
        series={[{ dataKey: 'flow', label: '主力净流入', unit: '万', hue: 'coral', negativeHue: 'mint' }]}
      />
    </div>
  )
}`,
      },
    ],
  },

  'sankey-chart': {
    hero: {
      align: 'start',
      render: () => (
        <SankeyChart
          nodes={[
            { name: '自然搜索' },
            { name: '社区推荐' },
            { name: '付费推广' },
            { name: '注册试用' },
            { name: '未注册离开' },
            { name: '继续免费' },
            { name: '专业版' },
            { name: '企业版' },
          ]}
          links={[
            { source: 0, target: 3, value: 360 },
            { source: 0, target: 4, value: 160 },
            { source: 1, target: 3, value: 240 },
            { source: 1, target: 4, value: 80 },
            { source: 2, target: 3, value: 100 },
            { source: 2, target: 4, value: 60 },
            { source: 3, target: 5, value: 490 },
            { source: 3, target: 6, value: 150 },
            { source: 3, target: 7, value: 60 },
          ]}
          valueFormatter={(v) => `${v} 人`}
        />
      ),
      code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      nodes={[
        { name: '自然搜索' },
        { name: '社区推荐' },
        { name: '付费推广' },
        { name: '注册试用' },
        { name: '未注册离开' },
        { name: '继续免费' },
        { name: '专业版' },
        { name: '企业版' },
      ]}
      links={[
        { source: 0, target: 3, value: 360 },
        { source: 0, target: 4, value: 160 },
        { source: 1, target: 3, value: 240 },
        { source: 1, target: 4, value: 80 },
        { source: 2, target: 3, value: 100 },
        { source: 2, target: 4, value: 60 },
        { source: 3, target: 5, value: 490 },
        { source: 3, target: 6, value: 150 },
        { source: 3, target: 7, value: 60 },
      ]}
      valueFormatter={(v) => \`\${v} 人\`}
    />
  )
}`,
    },
    examples: [
      {
        id: 'sizing-and-budget',
        title: '节点尺寸与预算分配',
        description: 'nodeWidth 和 nodePadding 调整节点宽窄与间距；节点不传 hue 时自动分配配色。',
        align: 'start',
        render: () => (
          <SankeyChart
            nodeWidth={16}
            nodePadding={28}
            valueFormatter={(v) => `¥${v}万`}
            nodes={[
              { name: '年度研发预算' },
              { name: '基础设施' },
              { name: '模型与算法' },
              { name: '产品工程' },
              { name: '算力租赁' },
              { name: '存储与网络' },
            ]}
            links={[
              { source: 0, target: 1, value: 420 },
              { source: 0, target: 2, value: 360 },
              { source: 0, target: 3, value: 220 },
              { source: 1, target: 4, value: 260 },
              { source: 1, target: 5, value: 160 },
              { source: 2, target: 4, value: 240 },
            ]}
          />
        ),
        code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      nodeWidth={16}
      nodePadding={28}
      valueFormatter={(v) => \`¥\${v}万\`}
      nodes={[
        { name: '年度研发预算' },
        { name: '基础设施' },
        { name: '模型与算法' },
        { name: '产品工程' },
        { name: '算力租赁' },
        { name: '存储与网络' },
      ]}
      links={[
        { source: 0, target: 1, value: 420 },
        { source: 0, target: 2, value: 360 },
        { source: 0, target: 3, value: 220 },
        { source: 1, target: 4, value: 260 },
        { source: 1, target: 5, value: 160 },
        { source: 2, target: 4, value: 240 },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-sankey',
        title: '深色背景',
        align: 'start',
        surface: 'dark',
        render: () => (
          <SankeyChart
            tone="ink"
            valueFormatter={(v) => `${v} GB/s`}
            nodes={[
              { name: '公网入口' },
              { name: 'CDN 命中' },
              { name: '源站网关' },
              { name: '静态桶' },
              { name: 'API 集群' },
            ]}
            links={[
              { source: 0, target: 1, value: 680 },
              { source: 0, target: 2, value: 320 },
              { source: 2, target: 3, value: 140 },
              { source: 2, target: 4, value: 180 },
            ]}
          />
        ),
        code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      tone="ink"
      valueFormatter={(v) => \`\${v} GB/s\`}
      nodes={[
        { name: '公网入口' },
        { name: 'CDN 命中' },
        { name: '源站网关' },
      ]}
      links={[
        { source: 0, target: 1, value: 680 },
        { source: 0, target: 2, value: 320 },
      ]}
    />
  )
}`,
      },
      {
        id: 'align-left',
        title: '按层级对齐',
        description: 'align="left" 让每个节点停在自己的层级，不推到最右。',
        align: 'start',
        render: () => (
          <SankeyChart
            align="left"
            linkCurvature={0.62}
            nodes={[
              { name: '首页' },
              { name: '搜索' },
              { name: '商品页' },
              { name: '离开', color: 'var(--glaze-n400)' },
              { name: '下单', hue: 'mint' },
            ]}
            links={[
              { source: 0, target: 1, value: 420 },
              { source: 0, target: 3, value: 180 },
              { source: 1, target: 2, value: 320 },
              { source: 1, target: 3, value: 100 },
              { source: 2, target: 4, value: 210 },
            ]}
          />
        ),
        code: `import { SankeyChart } from '@/components/ui/sankey-chart'

export function Example() {
  return (
    <SankeyChart
      align="left"
      linkCurvature={0.62}
      nodes={[
        { name: '首页' },
        { name: '搜索' },
        { name: '商品页' },
        { name: '离开', color: 'var(--glaze-n400)' },
        { name: '下单', hue: 'mint' },
      ]}
      links={[
        { source: 0, target: 1, value: 420 },
        { source: 0, target: 3, value: 180 },
        { source: 1, target: 2, value: 320 },
        { source: 1, target: 3, value: 100 },
        { source: 2, target: 4, value: 210 },
      ]}
    />
  )
}`,
      },
    ],
  },

  'waterfall-chart': {
    hero: {
      align: 'start',
      render: () => (
        <WaterfallChart
          showYAxis
          data={[
            { label: '期初 ARR', value: 420, isTotal: true },
            { label: '新客签约', value: 145 },
            { label: '增购席位', value: 68 },
            { label: '降配缩减', value: -34 },
            { label: '客户流失', value: -29 },
            { label: '期末 ARR', isTotal: true },
          ]}
          yTickFormatter={(v) => `¥${v}万`}
          valueFormatter={(v, kind) =>
            kind === 'total'
              ? `¥${v}万`
              : `${v > 0 ? '+' : '-'}¥${Math.abs(v)}万`
          }
        />
      ),
      code: `import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      showYAxis
      data={[
        { label: '期初 ARR', value: 420, isTotal: true },
        { label: '新客签约', value: 145 },
        { label: '增购席位', value: 68 },
        { label: '降配缩减', value: -34 },
        { label: '客户流失', value: -29 },
        { label: '期末 ARR', isTotal: true },
      ]}
      valueFormatter={(v, kind) =>
        kind === 'total' ? \`¥\${v}万\` : \`\${v > 0 ? '+' : '-'}¥\${Math.abs(v)}万\`
      }
    />
  )
}`,
    },
    examples: [
      {
        id: 'subtotals-and-hue',
        title: '中间小计与自定义汇总色',
        description: '在中间节点设 isTotal: true 自动汇总截至当前的累计值；totalHue 更改汇总柱色系。',
        align: 'start',
        render: () => (
          <WaterfallChart
            totalHue="sky"
            showYAxis
            data={[
              { label: '营业收入', value: 860, isTotal: true },
              { label: '云资源成本', value: -240 },
              { label: '毛利', isTotal: true, hue: 'accent' },
              { label: '研发费用', value: -210 },
              { label: '销售与管理', value: -140 },
              { label: '净利润', isTotal: true },
            ]}
            yTickFormatter={(v) => `¥${v}万`}
            valueFormatter={(v, kind) =>
              kind === 'total' ? `¥${v}万` : `${v > 0 ? '+' : '-'}¥${Math.abs(v)}万`
            }
          />
        ),
        code: `import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      totalHue="sky"
      showYAxis
      data={[
        { label: '营业收入', value: 860, isTotal: true },
        { label: '云资源成本', value: -240 },
        { label: '毛利', isTotal: true, hue: 'accent' },
        { label: '研发费用', value: -210 },
        { label: '销售与管理', value: -140 },
        { label: '净利润', isTotal: true },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-minimal',
        title: '深色精简模式',
        description: 'tone="ink" 适配深色容器，关闭 showLegend 与 showLabels 保持紧凑。',
        align: 'start',
        surface: 'dark',
        render: () => (
          <WaterfallChart
            tone="ink"
            showLegend={false}
            showLabels={false}
            showYAxis
            data={[
              { label: '期初', value: 120, isTotal: true },
              { label: '新增', value: 54 },
              { label: '扩容', value: 28 },
              { label: '退订', value: -19 },
              { label: '期末', isTotal: true },
            ]}
          />
        ),
        code: `import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      tone="ink"
      showLegend={false}
      showLabels={false}
      showYAxis
      data={[
        { label: '期初', value: 120, isTotal: true },
        { label: '新增', value: 54 },
        { label: '退订', value: -19 },
        { label: '期末', isTotal: true },
      ]}
    />
  )
}`,
      },
    ],
  },

  'bullet-chart': {
    hero: {
      render: () => (
        <div className="mx-auto w-full max-w-xl">
          <BulletChart
            items={[
              { label: '季度营收完成', subtitle: 'Q4 累计', value: 86, target: 90, max: 100, ranges: [55, 80, 100], unit: '%' },
              { label: '缓存命中率', subtitle: '华东边缘', value: 76, target: 80, max: 100, ranges: [50, 75, 100], unit: '%' },
              { label: 'P99 响应耗时', subtitle: '网关层', value: 42, target: 50, max: 100, ranges: [40, 70, 100], unit: 'ms' },
            ]}
          />
        </div>
      ),
      code: `import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      items={[
        { label: 'API 可用率', value: 99.94, target: 99.9, max: 100, unit: '%' },
        { label: '缓存命中率', value: 76, target: 80, max: 100, unit: '%' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'uniform-hue-and-overtarget',
        title: '统一色系、自动区间与超额达成',
        description: '图表级 hue 统一所有条目配色；省略 ranges / max 时自动推算刻度区间，支持超额值与无目标线项。',
        render: () => (
          <div className="mx-auto w-full max-w-xl">
            <BulletChart
              hue="sky"
              items={[
                { label: '新客签约额', value: 118, target: 100, unit: '万' },
                { label: '工单一次解决率', value: 84, target: 88, unit: '%' },
                { label: '月活跃团队（无目标线）', value: 640, max: 800, unit: '个' },
              ]}
            />
          </div>
        ),
        code: `import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      hue="sky"
      items={[
        { label: '新客签约额', value: 118, target: 100, unit: '万' },
        { label: '工单一次解决率', value: 84, target: 88, unit: '%' },
        { label: '月活跃团队', value: 640, max: 800, unit: '个' },
      ]}
    />
  )
}`,
      },
      {
        id: 'dark-bullet',
        title: '深色背景',
        surface: 'dark',
        render: () => (
          <div className="mx-auto w-full max-w-xl">
            <BulletChart
              tone="ink"
              items={[
                { label: '边缘节点可用率', subtitle: 'SLA 99.9%', value: 99.95, target: 99.9, max: 100, ranges: [95, 99, 100], unit: '%' },
                { label: '缓存命中率', subtitle: '静态资源', value: 91, target: 95, max: 100, ranges: [60, 85, 100], unit: '%' },
              ]}
            />
          </div>
        ),
        code: `import { BulletChart } from '@/components/ui/bullet-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

export function Example() {
  return (
    <BulletChart
      tone="ink"
      items={[
        { label: '边缘节点可用率', subtitle: 'SLA 99.9%', value: 99.95, target: 99.9, max: 100, unit: '%' },
        { label: '缓存命中率', subtitle: '静态资源', value: 91, target: 95, max: 100, unit: '%' },
      ]}
    />
  )
}`,
      },
    ],
  },
}
