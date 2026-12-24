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
  XAxis,
  YAxis,
} from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'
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
import { Tile } from '@/components/ui/tile'
import {
  TRAFFIC_DATA,
  TRAFFIC_DATA_CODE,
  PIE_DATA,
  PIE_DATA_CODE,
  LOAD_DATA,
  LOAD_DATA_CODE,
  TRIAL_DATA,
  TRIAL_DATA_CODE,
} from './shared-charts'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const PATTERNS: ChartPattern[] = ['diagonal', 'crosshatch', 'horizontal', 'vertical', 'grid', 'dots', 'zigzag']

const PATTERN_DATA = [{ diagonal: 92, crosshatch: 84, horizontal: 77, vertical: 70, grid: 62, dots: 55, zigzag: 48 }]

const PATTERN_CONFIG = Object.fromEntries(PATTERNS.map((name) => [name, { label: name }])) satisfies ChartConfig

const TRAFFIC_CONFIG = {
  inbound: { label: '入站流量', unit: 'MB/s' },
  outbound: { label: '出站流量', unit: 'MB/s' },
  cache: { label: '边缘缓存', unit: 'MB/s' },
} satisfies ChartConfig

const LOAD_CONFIG = { requests: { label: '请求数', unit: '次/秒' } } satisfies ChartConfig

const P95_CONFIG = { p95: { label: 'P95 延迟', unit: 'ms' } } satisfies ChartConfig

const TRIAL_CONFIG = { score: { label: '记忆得分', unit: '分' } } satisfies ChartConfig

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

const TRAFFIC_CONFIG_CODE = `const config = {
  inbound: { label: '入站流量', unit: 'MB/s' },
  outbound: { label: '出站流量', unit: 'MB/s' },
  cache: { label: '边缘缓存', unit: 'MB/s' },
} satisfies ChartConfig`

const LOAD_CONFIG_CODE = `const config = { requests: { label: '请求数', unit: '次/秒' } } satisfies ChartConfig`

const demo: ComponentDemoGroup = {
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

${TRAFFIC_DATA_CODE}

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

${TRAFFIC_DATA_CODE}

export function Example() {
  return (
    <Tile tone="ink" className="w-full">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="font-glaze-display text-base font-semibold">流量趋势</span>
        <span className="text-xs opacity-75">近 6 个月</span>
      </div>
      <AreaChart
        data={data}
        xKey="month"
        className="h-53"
        showLegend
        series={[
          { dataKey: 'inbound', label: '入站流量', unit: 'MB/s' },
          { dataKey: 'outbound', label: '出站流量', unit: 'MB/s' },
        ]}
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
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

${TRAFFIC_DATA_CODE}

${TRAFFIC_CONFIG_CODE}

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
import {
  ChartCenter,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

${PIE_DATA_CODE}

// One entry per slice, keyed by its name
const config = {
  企业订阅: { label: '企业订阅', color: 'var(--glaze-accent-700)' },
  自助专业版: { label: '自助专业版', color: 'var(--glaze-accent-500)' },
  私有化授权: { label: '私有化授权', color: 'var(--glaze-accent-300)' },
  'API 用量': { label: 'API 用量', color: 'var(--glaze-n300)' },
} satisfies ChartConfig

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

${TRAFFIC_DATA_CODE}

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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartValueLabels,
  chartFill,
  type ChartConfig,
  type ChartPattern,
} from '@/components/ui/chart'

const patterns: ChartPattern[] = ['diagonal', 'crosshatch', 'horizontal', 'vertical', 'grid', 'dots', 'zigzag']

const data = [{ diagonal: 92, crosshatch: 84, horizontal: 77, vertical: 70, grid: 62, dots: 55, zigzag: 48 }]

const config = Object.fromEntries(patterns.map((name) => [name, { label: name }])) satisfies ChartConfig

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
import { ChartContainer, ChartMarks, ChartTooltip, chartAxisTitle, type ChartConfig } from '@/components/ui/chart'

${TRAFFIC_DATA_CODE}

const config = { p95: { label: 'P95 延迟', unit: 'ms' } } satisfies ChartConfig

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
import { ChartBrush, ChartContainer, ChartTooltip, type ChartConfig } from '@/components/ui/chart'

${LOAD_DATA_CODE}

${LOAD_CONFIG_CODE}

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
import { ChartContainer, ChartTooltip, ChartZoom, useChartInteraction, type ChartConfig } from '@/components/ui/chart'

${LOAD_DATA_CODE}

${LOAD_CONFIG_CODE}

export function Example() {
  const [picked, setPicked] = React.useState(data[20]!)
  const interaction = useChartInteraction({ data, zoomable: true, onPointClick: setPicked })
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
import { ChartContainer, ChartErrorBar, ChartTooltip, ChartValueLabels, type ChartConfig } from '@/components/ui/chart'

${TRIAL_DATA_CODE}

const config = { score: { label: '记忆得分', unit: '分' } } satisfies ChartConfig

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
}

export default demo
