import { Area, AreaChart as RechartsAreaChart, CartesianGrid, XAxis } from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'
import { BulletChart } from '@/components/ui/bullet-chart'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  useChartHiddenKeys,
  type ChartConfig,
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
  { name: '企业订阅', value: 540, hue: 'periwinkle' as const },
  { name: '自助专业版', value: 280, hue: 'aqua' as const },
  { name: '私有化授权', value: 190, hue: 'peach' as const },
  { name: 'API 用量', value: 110, hue: 'rose' as const },
]

const RADAR_DATA = [
  { skill: '响应速度', current: 92, benchmark: 76 },
  { skill: '解决率', current: 96, benchmark: 70 },
  { skill: '满意度', current: 88, benchmark: 72 },
  { skill: '专业度', current: 94, benchmark: 78 },
  { skill: '沟通', current: 90, benchmark: 80 },
  { skill: '合规', current: 95, benchmark: 68 },
]

const TRAFFIC_CONFIG = {
  inbound: { label: '入站流量', hue: 'periwinkle', unit: 'MB/s' },
  outbound: { label: '出站流量', hue: 'aqua', unit: 'MB/s' },
  cache: { label: '边缘缓存', hue: 'peach', unit: 'MB/s' },
} satisfies ChartConfig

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
  inbound: { label: '入站流量', hue: 'periwinkle', unit: 'MB/s' },
  outbound: { label: '出站流量', hue: 'aqua', unit: 'MB/s' },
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
  inbound: { label: '入站流量', hue: 'periwinkle' },
  outbound: { label: '出站流量', hue: 'aqua' },
  cache: { label: '边缘缓存', hue: 'peach' },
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
          <Tile tone="sky-dark" className="w-full">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="font-glaze-display text-[17px] font-semibold">流量趋势</span>
              <span className="text-[12px] opacity-75">近 6 个月</span>
            </div>
            <AreaChart
              data={TRAFFIC_DATA}
              xKey="month"
              className="h-53"
              showLegend
              series={[
                { dataKey: 'inbound', label: '入站流量', hue: 'sky', unit: 'MB/s' },
                { dataKey: 'outbound', label: '出站流量', hue: 'mint', unit: 'MB/s' },
              ]}
            />
          </Tile>
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="sky-dark">
      <AreaChart
        data={data}
        xKey="month"
        className="h-53"
        showLegend
        series={[{ dataKey: 'inbound', label: '入站流量', hue: 'sky' }]}
      />
    </Tile>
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
            { dataKey: 'inbound', label: '入站流量', hue: 'periwinkle', unit: 'MB/s' },
            { dataKey: 'outbound', label: '出站流量', hue: 'aqua', unit: 'MB/s' },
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
        { dataKey: 'inbound', label: '入站流量', hue: 'periwinkle', unit: 'MB/s' },
        { dataKey: 'outbound', label: '出站流量', hue: 'aqua', unit: 'MB/s' },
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
              { dataKey: 'inbound', label: '公网入站', hue: 'periwinkle', unit: 'MB/s' },
              { dataKey: 'outbound', label: '专线回源', hue: 'aqua', unit: 'MB/s' },
              { dataKey: 'cache', label: '边缘缓存', hue: 'mint', unit: 'MB/s' },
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
        { dataKey: 'inbound', label: '公网入站', hue: 'periwinkle' },
        { dataKey: 'outbound', label: '专线回源', hue: 'aqua' },
        { dataKey: 'cache', label: '边缘缓存', hue: 'mint' },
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
            series={[{ dataKey: 'inbound', label: '峰值带宽', hue: 'sky', unit: 'MB/s' }]}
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
      series={[{ dataKey: 'inbound', label: '峰值带宽', hue: 'sky', unit: 'MB/s' }]}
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
            series={[{ dataKey: 'inbound', label: '入站流量', hue: 'periwinkle', unit: 'MB/s' }]}
            annotations={[{ x: '4月', label: 'v4.0 上线', hue: 'peach' }]}
          />
        ),
        code: `import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      series={[{ dataKey: 'inbound', label: '入站流量', hue: 'periwinkle' }]}
      annotations={[{ x: '4月', label: 'v4.0 上线', hue: 'peach' }]}
    />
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
          series={[{ dataKey: 'p95', label: 'P95 延迟', hue: 'sky', unit: 'ms' }]}
        />
      ),
      code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[{ month: '1月', p95: 32 }, { month: '2月', p95: 29 }, { month: '3月', p95: 21 }]}
      xKey="month"
      referenceLine={{ y: 30, label: 'SLA 基线', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'p95', label: 'P95 延迟', hue: 'sky', unit: 'ms' }]}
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
              { dataKey: 'p95', label: 'P95 延迟', hue: 'periwinkle', unit: 'ms', showDots: true },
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
        { dataKey: 'p95', label: 'P95 延迟', hue: 'periwinkle', unit: 'ms', showDots: true },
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
            annotations={[{ x: '20日', label: '今日', hue: 'periwinkle' }]}
            series={[
              { dataKey: 'actual', label: '实际用量', hue: 'periwinkle', unit: '万次' },
              { dataKey: 'forecast', label: '预测趋势', hue: 'peach', unit: '万次', dashed: true },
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
      annotations={[{ x: '20日', label: '今日', hue: 'periwinkle' }]}
      series={[
        { dataKey: 'actual', label: '实际用量', hue: 'periwinkle' },
        { dataKey: 'forecast', label: '预测趋势', hue: 'peach', dashed: true },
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
            tone="sky-dark"
            curve="stepAfter"
            showYAxis
            series={[{ dataKey: 'inbound', label: '网关吞吐', hue: 'mint', unit: 'MB/s', strokeWidth: 2.5 }]}
          />
        ),
        code: `import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="month"
      tone="sky-dark"
      curve="stepAfter"
      showYAxis
      series={[{ dataKey: 'inbound', label: '网关吞吐', hue: 'mint' }]}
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
            { dataKey: 'enterprise', label: '企业订阅', hue: 'periwinkle', unit: '万' },
            { dataKey: 'selfServe', label: '自助专业版', hue: 'mint', unit: '万' },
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
        { dataKey: 'enterprise', label: '企业订阅', hue: 'periwinkle', unit: '万' },
        { dataKey: 'selfServe', label: '自助版', hue: 'mint', unit: '万' },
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
              { dataKey: 'enterprise', label: '企业订阅', hue: 'periwinkle', unit: '万' },
              { dataKey: 'selfServe', label: '自助版', hue: 'aqua', unit: '万' },
              { dataKey: 'addon', label: '增值包', hue: 'peach', unit: '万' },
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
        { dataKey: 'enterprise', label: '企业订阅', hue: 'periwinkle' },
        { dataKey: 'selfServe', label: '自助版', hue: 'aqua' },
        { dataKey: 'addon', label: '增值包', hue: 'peach' },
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
            series={[{ dataKey: 'qps', label: '实时 QPS', hue: 'sky', unit: 'req/s' }]}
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
      series={[{ dataKey: 'qps', label: '实时 QPS', hue: 'sky', unit: 'req/s' }]}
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
        { name: '企业订阅', value: 540, hue: 'periwinkle' },
        { name: '自助版', value: 280, hue: 'aqua' },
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
            tone="sky-dark"
            centerValue="1,120万"
            centerLabel="年度 ARR"
            showLegend
            data={PIE_DATA}
          />
        ),
        code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return <PieChart tone="sky-dark" centerValue="1,120万" centerLabel="年度 ARR" showLegend data={data} />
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
            { dataKey: 'current', label: '本季度', hue: 'periwinkle' },
            { dataKey: 'benchmark', label: '上季度', hue: 'aqua' },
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
        { dataKey: 'current', label: '本季度', hue: 'periwinkle' },
        { dataKey: 'benchmark', label: '上季度', hue: 'aqua' },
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
            series={[{ dataKey: 'current', label: '综合评分', hue: 'sky', fillOpacity: 0.28 }]}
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
      series={[{ dataKey: 'current', label: '综合评分', hue: 'sky', fillOpacity: 0.28 }]}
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
            tone="sky-dark"
            angleKey="skill"
            showLegend
            data={RADAR_DATA}
            series={[
              { dataKey: 'current', label: '本季度', hue: 'mint' },
              { dataKey: 'benchmark', label: '上季度', hue: 'sky' },
            ]}
          />
        ),
        code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      tone="sky-dark"
      angleKey="skill"
      showLegend
      data={data}
      series={[{ dataKey: 'current', label: '本季度', hue: 'mint' }]}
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
              { name: '可用性', value: 94, hue: 'mint' },
              { name: '吞吐达成', value: 82, hue: 'periwinkle' },
              { name: '缓存命中', value: 76, hue: 'sky' },
            ]}
          />
          <GaugeChart value={78} className="h-52.5 w-37" hue="sky" label="带宽利用率" />
        </div>
      ),
      code: `import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return <GaugeChart value={78} hue="sky" label="带宽利用率" />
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
            <GaugeChart value={68} variant="ring" hue="periwinkle" label="CPU 负载" unit="%" subLabel="平稳" className="h-42.5 w-24" />
            <GaugeChart value={88} variant="semicircle" hue="coral" label="存储水位" unit="%" subLabel="建议扩容" className="h-42.5 w-37" />
          </div>
        ),
        code: `import { GaugeChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <GaugeChart value={92} variant="ring" hue="mint" label="健康度" unit="%" subLabel="极佳" />
      <GaugeChart value={68} variant="ring" hue="periwinkle" label="CPU 负载" unit="%" />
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
            tone="sky-dark"
            centerValue="91%"
            centerLabel="季度 OKR"
            showLegend
            data={[
              { name: '营收', value: 96, hue: 'mint' },
              { name: '新客户', value: 92, hue: 'sky' },
              { name: '续约率', value: 85, hue: 'peach' },
            ]}
          />
        ),
        code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      tone="sky-dark"
      centerValue="91%"
      centerLabel="季度 OKR"
      showLegend
      data={[
        { name: '营收', value: 96, hue: 'mint' },
        { name: '新客户', value: 92, hue: 'sky' },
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
              hue: 'periwinkle',
              data: [
                { latency: 14, qps: 1200, size: 180 },
                { latency: 22, qps: 2900, size: 310 },
                { latency: 31, qps: 4200, size: 360 },
              ],
            },
            {
              name: '灰度节点',
              hue: 'aqua',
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
      series={[{ name: '主集群', hue: 'periwinkle', data: [{ latency: 14, qps: 1200, size: 180 }] }]}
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
                hue: 'sky',
                data: [
                  { cpu: 25, temp: 34 },
                  { cpu: 45, temp: 41 },
                  { cpu: 65, temp: 48 },
                  { cpu: 85, temp: 54 },
                ],
              },
              {
                name: '风冷机柜',
                hue: 'coral',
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
        { name: '液冷机柜', hue: 'sky', data: [{ cpu: 25, temp: 34 }, { cpu: 85, temp: 54 }] },
        { name: '风冷机柜', hue: 'coral', data: [{ cpu: 25, temp: 42 }, { cpu: 85, temp: 78 }] },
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
            tone="sky-dark"
            xKey="latency"
            yKey="qps"
            xUnit="ms"
            yUnit="QPS"
            showLegend
            series={[
              {
                name: '华东边缘',
                hue: 'mint',
                data: [
                  { latency: 10, qps: 2400 },
                  { latency: 15, qps: 3600 },
                  { latency: 21, qps: 4500 },
                ],
              },
              {
                name: '海外节点',
                hue: 'peach',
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
      tone="sky-dark"
      xKey="latency"
      yKey="qps"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: '华东边缘', hue: 'mint', data: [{ latency: 10, qps: 2400 }] }]}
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
            { dataKey: 'enterprise', type: 'bar', label: '企业订阅', hue: 'periwinkle', unit: '万' },
            { dataKey: 'selfServe', type: 'bar', label: '自助版', hue: 'aqua', unit: '万' },
            { dataKey: 'margin', type: 'line', label: '毛利率', hue: 'coral', yAxisId: 'right', unit: '%' },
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
        { dataKey: 'enterprise', type: 'bar', label: '企业订阅', hue: 'periwinkle', unit: '万' },
        { dataKey: 'selfServe', type: 'bar', label: '自助版', hue: 'aqua', unit: '万' },
        { dataKey: 'margin', type: 'line', label: '毛利率', hue: 'coral', yAxisId: 'right', unit: '%' },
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
              { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: '企业订阅', hue: 'periwinkle', unit: '万' },
              { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: '自助版', hue: 'mint', unit: '万' },
              { dataKey: 'forecast', type: 'line', label: '营收目标', hue: 'peach', dashed: true, unit: '万' },
              { dataKey: 'margin', type: 'area', label: '毛利率', hue: 'sky', yAxisId: 'right', unit: '%', fillOpacity: 0.14 },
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
        { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: '企业订阅', hue: 'periwinkle' },
        { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: '自助版', hue: 'mint' },
        { dataKey: 'forecast', type: 'line', label: '营收目标', hue: 'peach', dashed: true },
        { dataKey: 'margin', type: 'area', label: '毛利率', hue: 'sky', yAxisId: 'right' },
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
            tone="sky-dark"
            showLegend
            series={[
              { dataKey: 'enterprise', type: 'bar', label: '企业营收', hue: 'sky', unit: '万' },
              { dataKey: 'margin', type: 'line', label: '毛利率', hue: 'mint', yAxisId: 'right', unit: '%' },
            ]}
          />
        ),
        code: `import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      tone="sky-dark"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: '企业营收', hue: 'sky' },
        { dataKey: 'margin', type: 'line', label: '毛利率', hue: 'mint', yAxisId: 'right' },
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
          <div className="rounded-[16px] bg-glaze-sky-50 p-3">
            <span className="text-[11px] font-semibold text-glaze-sky-700">面积</span>
            <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" hue="sky" className="h-12" />
          </div>
          <div className="rounded-[16px] bg-glaze-mint-50 p-3">
            <span className="text-[11px] font-semibold text-glaze-mint-700">折线</span>
            <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" hue="mint" className="h-12" />
          </div>
          <div className="rounded-[16px] bg-glaze-periwinkle-50 p-3">
            <span className="text-[11px] font-semibold text-glaze-periwinkle-700">柱状</span>
            <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" hue="periwinkle" className="h-12" />
          </div>
        </div>
      ),
      code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" hue="sky" className="h-12" />
      <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" hue="mint" className="h-12" />
      <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" hue="periwinkle" className="h-12" />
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
              <span className="text-[12px] font-semibold text-glaze-n600">活跃用户</span>
              <span className="font-glaze-display text-[26px] font-semibold">12,480</span>
              <SparkChart data={[82, 91, 88, 102, 114, 124]} variant="area" hue="periwinkle" className="h-9.5" unit="k" />
            </Tile>
            <Tile tone="mint" className="p-5 min-h-32">
              <span className="text-[12px] font-semibold opacity-75">缓存命中率</span>
              <span className="font-glaze-display text-[26px] font-semibold">96.4%</span>
              <SparkChart data={[91, 93, 92, 95, 94, 96.4]} variant="line" curve="linear" hue="mint" className="h-9.5" unit="%" />
            </Tile>
            <Tile tone="sky-dark" className="p-5 min-h-32">
              <span className="text-[12px] font-semibold opacity-75">每秒请求</span>
              <span className="font-glaze-display text-[26px] font-semibold">48.2k</span>
              <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" hue="sky" className="h-9.5" unit="k/s" />
            </Tile>
          </div>
        ),
        code: `import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="sky-dark" className="p-5">
      <span className="text-[12px] opacity-75">每秒请求</span>
      <span className="font-glaze-display text-[26px] font-semibold">48.2k</span>
      <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" hue="sky" className="h-9.5" unit="k/s" />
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
            <div className="flex flex-col gap-1 rounded-[16px] bg-glaze-n25 p-3.5">
              <span className="text-[12px] font-semibold text-glaze-n700">高亮末项</span>
              <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" hue="coral" highlightLast className="h-12" />
            </div>
            <div className="flex flex-col gap-1 rounded-[16px] bg-glaze-n25 p-3.5">
              <span className="text-[12px] font-semibold text-glaze-n700">不高亮</span>
              <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" hue="aqua" highlightLast={false} className="h-12" />
            </div>
          </div>
        ),
        code: `import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" hue="coral" highlightLast className="h-12" />
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" hue="aqua" highlightLast={false} className="h-12" />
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
          hue="mint"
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
      hue="mint"
      values={[1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0]}
    />
  )
}`,
    },
    examples: [],
  },

  'funnel-chart': {
    hero: {
      render: () => (
        <div className="mx-auto w-full max-w-lg">
          <FunnelChart
            showConversion
            hue="periwinkle"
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
      hue="periwinkle"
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
                { label: '线索进入', value: 820, hue: 'sky' },
                { label: '方案演示', value: 490, hue: 'periwinkle' },
                { label: '商务报价', value: 240, hue: 'lilac' },
                { label: '正式签约', value: 128, hue: 'mint' },
              ]}
            />
          </div>
        ),
        code: `<FunnelChart variant="centered" steps={steps} />`,
      },
    ],
  },

  'treemap-chart': {
    hero: {
      align: 'start',
      render: () => (
        <TreemapChart
          data={[
            { name: 'GPU 推理集群', size: 420, hue: 'periwinkle' },
            { name: '对象存储', size: 260, hue: 'sky' },
            { name: '边缘带宽', size: 190, hue: 'aqua' },
            { name: '托管数据库', size: 150, hue: 'mint' },
            { name: '日志检索', size: 95, hue: 'peach' },
            { name: '监控告警', size: 65, hue: 'lilac' },
          ]}
          valueFormatter={(v) => `¥${Number(v).toLocaleString()}`}
        />
      ),
      code: `import { TreemapChart } from '@/components/ui/treemap-chart'

export function Example() {
  return (
    <TreemapChart
      data={[
        { name: 'GPU 推理集群', size: 420, hue: 'periwinkle' },
        { name: '对象存储', size: 260, hue: 'sky' },
        { name: '边缘带宽', size: 190, hue: 'aqua' },
      ]}
      valueFormatter={(v) => \`¥\${v}\`}
    />
  )
}`,
    },
    examples: [],
  },

  'sankey-chart': {
    hero: {
      align: 'start',
      render: () => (
        <SankeyChart
          nodes={[
            { name: '自然搜索', hue: 'sky' },
            { name: '社区推荐', hue: 'periwinkle' },
            { name: '付费推广', hue: 'peach' },
            { name: '注册试用', hue: 'aqua' },
            { name: '未注册离开', hue: 'rose' },
            { name: '继续免费', hue: 'lilac' },
            { name: '专业版', hue: 'mint' },
            { name: '企业版', hue: 'periwinkle' },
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
        { name: '自然搜索', hue: 'sky' },
        { name: '社区推荐', hue: 'periwinkle' },
        { name: '付费推广', hue: 'peach' },
        { name: '注册试用', hue: 'aqua' },
        { name: '未注册离开', hue: 'rose' },
        { name: '继续免费', hue: 'lilac' },
        { name: '专业版', hue: 'mint' },
        { name: '企业版', hue: 'periwinkle' },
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
    examples: [],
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
    examples: [],
  },

  'bullet-chart': {
    hero: {
      render: () => (
        <div className="mx-auto w-full max-w-xl">
          <BulletChart
            items={[
              { label: '季度营收完成', subtitle: 'Q4 累计', value: 86, target: 90, max: 100, ranges: [55, 80, 100], unit: '%', hue: 'mint' },
              { label: '缓存命中率', subtitle: '华东边缘', value: 76, target: 80, max: 100, ranges: [50, 75, 100], unit: '%', hue: 'periwinkle' },
              { label: 'P99 响应耗时', subtitle: '网关层', value: 42, target: 50, max: 100, ranges: [40, 70, 100], unit: 'ms', hue: 'sky' },
            ]}
          />
        </div>
      ),
      code: `import { BulletChart } from '@/components/ui/bullet-chart'

export function Example() {
  return (
    <BulletChart
      items={[
        { label: 'API 可用率', value: 99.94, target: 99.9, max: 100, unit: '%', hue: 'mint' },
        { label: '缓存命中率', value: 76, target: 80, max: 100, unit: '%', hue: 'periwinkle' },
      ]}
    />
  )
}`,
    },
    examples: [],
  },
}
