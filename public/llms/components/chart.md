# Chart

> Building blocks for your own Recharts charts: container, tooltip, legend, bands and markers, range slider, drag to zoom, and pattern fills.

- Install: `npx shadcn@latest add @glaze/chart`
- Import from: `@/components/ui/chart`
- Exports: `CHART_ANIMATION_DURATION`, `CHART_ANIMATION_EASING`, `usePrefersReducedMotion`, `referenceHeadroom`, `useChartAnimate`, `getChartTheme`, `useChartTheme`, `resolveSeriesColor`, `chartLegendOrder`, `formatChartValue`, `chartFill`, `useChart`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartCenter`, `chartAxisTitle`, `ChartMarks`, `ChartBrush`, `ChartErrorBar`, `ChartValueLabels`, `useChartInteraction`, `ChartZoom`, `useChartHiddenKeys`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `recharts`
- Registry dependencies: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/chart-demo.json

## Usage

```tsx
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260 },
  { month: 'Feb', inbound: 495, outbound: 310 },
  { month: 'Mar', inbound: 612, outbound: 380 },
]

const config = {
  inbound: { label: 'Inbound', unit: 'MB/s' },
  outbound: { label: 'Outbound', unit: 'MB/s' },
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
}
```

## Examples

### Interactive legend

Pass onToggleKey to ChartLegendContent and toggle series visibility with hide.

```tsx
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  useChartHiddenKeys,
  type ChartConfig,
} from '@/components/ui/chart'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: 'Feb', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: 'Mar', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: 'Apr', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: 'May', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: 'Jun', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

const config = {
  inbound: { label: 'Inbound' },
  outbound: { label: 'Outbound' },
  cache: { label: 'Edge cache' },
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
            stroke={`var(--color-${key})`}
            fill={`var(--color-${key})`}
            fillOpacity={0.16}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  )
}
```

### Dark tile

Inside a dark Tile, charts automatically adopt the dark palette without passing tone.

```tsx
import { AreaChart } from '@/components/ui/area-chart'
import { Tile } from '@/components/ui/tile'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: 'Feb', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: 'Mar', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: 'Apr', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: 'May', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: 'Jun', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

export function Example() {
  return (
    <Tile tone="ink" className="w-full">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="font-glaze-display text-base font-semibold">Traffic</span>
        <span className="text-xs opacity-75">Last 6 months</span>
      </div>
      <AreaChart
        data={data}
        xKey="month"
        className="h-53"
        showLegend
        series={[
          { dataKey: 'inbound', label: 'Inbound', unit: 'MB/s' },
          { dataKey: 'outbound', label: 'Outbound', unit: 'MB/s' },
        ]}
      />
    </Tile>
  )
}
```

### Dark tooltip, dashed indicator, and keyboard navigation

ChartTooltipContent accepts surface="ink", indicator="dashed", and formatter callbacks. Pass a nonempty a11ySummary array to ChartContainer, then focus the chart and use the arrow keys to read each point.

```tsx
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: 'Feb', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: 'Mar', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: 'Apr', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: 'May', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: 'Jun', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

const config = {
  inbound: { label: 'Inbound', unit: 'MB/s' },
  outbound: { label: 'Outbound', unit: 'MB/s' },
  cache: { label: 'Edge cache', unit: 'MB/s' },
} satisfies ChartConfig

export function Example() {
  return (
    <ChartContainer
      config={config}
      a11ySummary={data.map((d) => `${d.month}: inbound ${d.inbound} MB/s`)}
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
              labelFormatter={(label) => `${label} 2026`}
              valueFormatter={(v) => `${v} MB/s`}
            />
          }
        />
        <Area dataKey="inbound" type="monotone" stroke="var(--color-inbound)" fill="var(--color-inbound)" fillOpacity={0.14} />
        <Area dataKey="outbound" type="monotone" stroke="var(--color-outbound)" fill="var(--color-outbound)" fillOpacity={0.12} strokeDasharray="4 4" />
      </AreaChart>
    </ChartContainer>
  )
}
```

### ChartCenter slot and vertical legend

ChartCenter overlays custom content in the plot center; set layout="vertical" on ChartLegendContent for a vertical legend.

```tsx
import { Cell, Pie, PieChart } from 'recharts'
import {
  ChartCenter,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const data = [
  { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
  { name: 'Self-serve Pro', value: 280, color: 'var(--glaze-accent-500)' },
  { name: 'On-prem licenses', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API usage', value: 110, color: 'var(--glaze-n300)' },
]

// One entry per slice, keyed by its name
const config = {
  Enterprise: { label: 'Enterprise', color: 'var(--glaze-accent-700)' },
  'Self-serve Pro': { label: 'Self-serve Pro', color: 'var(--glaze-accent-500)' },
  'On-prem licenses': { label: 'On-prem licenses', color: 'var(--glaze-accent-300)' },
  'API usage': { label: 'API usage', color: 'var(--glaze-n300)' },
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
          <span className="font-glaze-display text-xl font-semibold">$1.12M</span>
          <span className="text-2xs text-glaze-n600">Annual revenue</span>
        </ChartCenter>
      </PieChart>
    </ChartContainer>
  )
}
```

### Shares and total

Use showPercent and showTotal of ChartTooltipContent on stacked charts.

```tsx
import { AreaChart } from '@/components/ui/area-chart'
import { ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: 'Feb', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: 'Mar', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: 'Apr', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: 'May', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: 'Jun', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      stacked
      showTooltip={false}
      series={[
        { dataKey: 'inbound', label: 'Inbound', unit: 'MB/s' },
        { dataKey: 'outbound', label: 'Outbound', unit: 'MB/s' },
        { dataKey: 'cache', label: 'Edge cache', unit: 'MB/s' },
      ]}
    >
      <ChartTooltip defaultIndex={3} content={<ChartTooltipContent showPercent showTotal />} />
    </AreaChart>
  )
}
```

### Fill patterns

chartFill draws a color as a pattern, so series differ without relying on color.

```tsx
import { Bar, BarChart } from 'recharts'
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
          <Bar key={name} dataKey={name} radius={[8, 8, 0, 0]} fill={chartFill(`var(--color-${name})`, name)}>
            <ChartValueLabels dataKey={name} formatter={() => name} />
          </Bar>
        ))}
      </BarChart>
    </ChartContainer>
  )
}
```

### Bands, marker lines, and points

ChartMarks draws bands, marker lines, and points; chartAxisTitle adds a title to an axis.

```tsx
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts'
import { ChartContainer, ChartMarks, ChartTooltip, chartAxisTitle, type ChartConfig } from '@/components/ui/chart'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: 'Feb', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: 'Mar', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: 'Apr', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: 'May', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: 'Jun', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

const config = { p95: { label: 'P95 latency', unit: 'ms' } } satisfies ChartConfig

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
          label={chartAxisTitle('Month', 'bottom', 'var(--chart-axis)')}
        />
        <YAxis
          domain={[10, 40]}
          axisLine={false}
          tickLine={false}
          width="auto"
          label={chartAxisTitle('Latency (ms)', 'left', 'var(--chart-axis)')}
        />
        <ChartTooltip />
        <Line dataKey="p95" type="monotone" stroke="var(--color-p95)" strokeWidth={2.5} dot={false} />
        <ChartMarks
          bands={[{ y1: 20, y2: 28, label: 'Target range', hue: 'mint' }]}
          annotations={[{ x: 'Apr', label: 'Scale-up', hue: 'peach' }]}
          markers={[{ x: 'Mar', y: 34, label: 'Highest', hue: 'coral' }]}
        />
      </LineChart>
    </ChartContainer>
  )
}
```

### Range slider

onChange of ChartBrush returns the first and last visible index.

```tsx
import * as React from 'react'
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'
import { ChartBrush, ChartContainer, ChartTooltip, type ChartConfig } from '@/components/ui/chart'

// Half-hourly gateway load, long enough to need a range slider
const data = Array.from({ length: 48 }, (_, i) => {
  const hour = `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
  const wave = Math.sin(((i - 14) / 48) * Math.PI * 2)
  return {
    hour,
    requests: Math.round(520 + wave * 310 + ((i * 37) % 11) * 14),
    latency: Math.round(46 + wave * 18 + ((i * 37) % 11) * 1.1),
  }
})

const config = { requests: { label: 'Requests', unit: 'req/s' } } satisfies ChartConfig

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
}
```

### Drag to zoom and click

Drag to zoom into a range, or click a bar to read its row.

```tsx
import * as React from 'react'
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartTooltip, ChartZoom, useChartInteraction, type ChartConfig } from '@/components/ui/chart'

// Half-hourly gateway load, long enough to need a range slider
const data = Array.from({ length: 48 }, (_, i) => {
  const hour = `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`
  const wave = Math.sin(((i - 14) / 48) * Math.PI * 2)
  return {
    hour,
    requests: Math.round(520 + wave * 310 + ((i * 37) % 11) * 14),
    latency: Math.round(46 + wave * 18 + ((i * 37) % 11) * 1.1),
  }
})

const config = { requests: { label: 'Requests', unit: 'req/s' } } satisfies ChartConfig

export function Example() {
  const [picked, setPicked] = React.useState(data[20]!)
  const interaction = useChartInteraction({ data, zoomable: true, onPointClick: setPicked })
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-sm font-medium text-glaze-n700 tabular-nums">
        {picked.hour} · {picked.requests} req/s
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
}
```

### Value labels and error bars

Place them inside a Bar, Line, Area, or Scatter.

```tsx
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { ChartContainer, ChartErrorBar, ChartTooltip, ChartValueLabels, type ChartConfig } from '@/components/ui/chart'

const data = [
  { day: 'Day 1', score: 42, control: 40, error: 6 },
  { day: 'Day 3', score: 51, control: 44, error: 5 },
  { day: 'Day 7', score: 63, control: 49, error: [4, 7] },
  { day: 'Day 14', score: 70, control: 52, error: 4 },
  { day: 'Day 28', score: 74, control: 53, error: 3 },
]

const config = { score: { label: 'Recall score', unit: 'pts' } } satisfies ChartConfig

export function Example() {
  return (
    <ChartContainer config={config} className="h-60">
      <BarChart data={data} margin={{ top: 8, right: 12, left: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={8} />
        <ChartTooltip />
        <Bar dataKey="score" fill="var(--color-score)" barSize={36} radius={[8, 8, 0, 0]}>
          <ChartErrorBar dataKey="error" />
          <ChartValueLabels dataKey="score" position="center" color="var(--glaze-on-accent)" formatter={(v) => `${v}`} />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
```

## When to Use & Alternatives

- Shared wrapper (ChartContainer), palette mapping, legends, and tooltips for all Recharts visualizations
- Pass a nonempty a11ySummary array to ChartContainer to focus the chart and read each point with the arrow keys

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | Ready-to-use time-series line chart without wiring Recharts manually |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Ready-to-use categorical comparison bar chart |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### CHART_ANIMATION_DURATION

No props.

### CHART_ANIMATION_EASING

No props.

### usePrefersReducedMotion

Hook; see the examples above.

### referenceHeadroom

No props.

### useChartAnimate

Hook; see the examples above.

### getChartTheme

No props.

### useChartTheme

Hook; see the examples above.

### resolveSeriesColor

No props.

### chartLegendOrder

No props.

### formatChartValue

No props.

### chartFill

No props.

### useChart

Hook; see the examples above.

### ChartContainer

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `config?` | `ChartConfig` | `{}` | Name, color and unit of each series, keyed by dataKey; colors are written as `--color-<key>` variables |
| `tone?` | `TileTone` | — | Card theme the colors follow; inherits from the enclosing Tile by default |
| `a11ySummary?` | `readonly string[]` | — | Data point summaries. A nonempty array enables chart focus, keyboard navigation and aria-live announcements |
| `onPointActivate?` | `(index: number) => void` | — | Called with the visible point index when Enter or Space activates the keyboard cursor |
| `children` | `React.ReactNode` | — | Recharts chart, e.g. `<AreaChart>`, `<BarChart>` |

### ChartTooltip

No props.

### ChartTooltipContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children' \| 'content'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | — | Whether the tooltip is showing; passed by Recharts |
| `payload?` | `readonly TooltipPayloadEntry[]` | — | Series values at the hovered position; passed by Recharts |
| `label?` | `React.ReactNode` | — | Category at the hovered position; passed by Recharts |
| `indicator?` | `'dot' \| 'line' \| 'dashed'` | `'dot'` | Style of the series marker |
| `surface?` | `'white' \| 'ink'` | `'white'` | Popup background: white or dark |
| `compact?` | `boolean` | `false` | Compact size, for sparklines |
| `hideLabel?` | `boolean` | `false` | Hides the heading with the category |
| `hideIndicator?` | `boolean` | `false` | Hides the series markers |
| `unit?` | `string` | — | Default unit when config doesn't specify one |
| `showPercent?` | `boolean` | `false` | Appends each item's share of the total |
| `showTotal?` | `boolean` | `false` | Adds a row with the sum of all items, for stacked series |
| `totalLabel?` | `React.ReactNode` | `'Total'` | Label of the total row |
| `nameKey?` | `string` | — | Field of the data item used as the config key; defaults to dataKey |
| `labelFormatter?` | `(label: React.ReactNode, payload?: readonly TooltipPayloadEntry[]) => React.ReactNode` | — | Formats the heading; receives the label and the series entries |
| `valueFormatter?` | `(value: number \| string, name?: string, item?: unknown) => React.ReactNode` | — | Formats each value and the total; receives the value, series name and entry |

### ChartLegend

No props.

### ChartLegendContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children' \| 'content'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `payload?` | `readonly LegendPayload[]` | — | Legend items; passed by Recharts |
| `verticalAlign?` | `'top' \| 'middle' \| 'bottom'` | `'bottom'` | Vertical placement in the chart; sets the padding side |
| `align?` | `'left' \| 'center' \| 'right'` | `'center'` | Horizontal alignment of the items |
| `layout?` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction the items are laid out |
| `nameKey?` | `string` | — | Field of the data item used as the config key; defaults to dataKey |
| `hideIcon?` | `boolean` | `false` | Hides the series markers |
| `onToggleKey?` | `(key: string) => void` | — | Called with the item's dataKey when a legend item is clicked; when passed, legend items become toggle buttons |

### ChartCenter

No props.

### chartAxisTitle

No props.

### ChartMarks

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bands?` | `readonly ChartBand[]` | — | Shaded ranges |
| `annotations?` | `readonly ChartAnnotation[]` | — | Dashed marker lines |
| `markers?` | `readonly ChartMarker[]` | — | Highlighted points |
| `yAxisId?` | `string \| number` | — | Y axis the marks belong to, in charts with several axes |

### ChartBrush

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataKey?` | `string` | — | X field shown at the two ends while dragging |
| `startIndex?` | `number` | — | First visible data index |
| `endIndex?` | `number` | — | Last visible data index |
| `height?` | `number` | `28` | Height of the slider in px |
| `tickFormatter?` | `(value: unknown) => string` | — | Formats the labels at the two ends of the range |
| `onChange?` | `(range: { startIndex: number; endIndex: number }) => void` | — | Called with the first and last visible indexes when the range changes |

### ChartErrorBar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataKey` | `string` | — | Field holding the error distance |
| `direction?` | `'x' \| 'y'` | — | Axis the bars run along |

### ChartValueLabels

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataKey?` | `string` | — | Field shown as the label; the plotted value when omitted |
| `position?` | `React.ComponentProps<typeof LabelList>['position']` | `'top'` | Where the label sits relative to its shape |
| `formatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats numeric and text label values |
| `color?` | `string \| ((index: number) => string)` | — | Text color of the labels; a function picks it for each data point by index |

### useChartInteraction

Also takes the props of `ChartInteractionOptions` (this page).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly Row[]` | — | — |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom into a range |
| `onPointClick?` | `(row: Row, index: number) => void` | — | — |

### ChartZoom

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `interaction` | `Pick<ChartInteraction<object>, 'selection' \| 'zoomed' \| 'reset'>` | — | Result of `useChartInteraction` |
| `yAxisId?` | `string \| number` | — | Y axis the selection belongs to, in charts with several axes |
| `resetLabel?` | `string` | `'Reset zoom'` | Accessible name and tooltip of the reset button |

### useChartHiddenKeys

Hook; see the examples above.

### Types

**`ChartSeriesConfig`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `React.ReactNode` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `icon` | `React.ComponentType<{ className?: string }>` | No |

**`ChartTheme`**

| Field | Type | Required |
| --- | --- | --- |
| `tile` | `TileTheme` | Yes |
| `isDark` | `boolean` | Yes |
| `gridColor` | `string` | Yes |
| `axisColor` | `string` | Yes |
| `cursorFill` | `string` | Yes |
| `cursorStroke` | `string` | Yes |

**`ChartContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `config` | `ChartConfig` | Yes |
| `theme` | `ChartTheme` | Yes |
| `colors` | `Record<string, string>` | Yes |

**`ChartAnnotation`**

| Field | Type | Required |
| --- | --- | --- |
| `x` | `string \| number` | No |
| `y` | `string \| number` | No |
| `label` | `string` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

**`ChartBand`**

| Field | Type | Required |
| --- | --- | --- |
| `x1` | `string \| number` | No |
| `x2` | `string \| number` | No |
| `y1` | `string \| number` | No |
| `y2` | `string \| number` | No |
| `label` | `string` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

**`ChartMarker`**

| Field | Type | Required |
| --- | --- | --- |
| `x` | `string \| number` | Yes |
| `y` | `string \| number` | Yes |
| `label` | `string` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

**`ChartInteraction`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | `readonly Row[]` | Yes | Data of the zoomed range |
| `handlers` | `{ throttledEvents?: never[] onMouseDown?: (state: MouseHandlerDataParam) => void onMouseMove?: (state: MouseHandlerDataParam) => void onMouseUp?: () => void onClick?: (state: MouseHandlerDataParam) => void }` | Yes | Mouse handlers and event settings for the Recharts chart |
| `activatePoint` | `(index: number) => void` | No | — |
| `selection` | `{ from: string \| number; to: string \| number } \| null` | Yes | — |
| `zoomed` | `boolean` | Yes | — |
| `reset` | `() => void` | Yes | — |

- `ChartConfig` = `Record<string, ChartSeriesConfig>`
- `ChartPattern` = `'diagonal' \| 'crosshatch' \| 'horizontal' \| 'vertical' \| 'grid' \| 'dots' \| 'zigzag'` — Fill pattern that tells series apart without relying on color
- `ChartTooltipProps` = `React.ComponentProps<typeof RechartsTooltip>`
- `ChartLegendProps` = `React.ComponentProps<typeof RechartsLegend>`
- `ChartCenterProps` = `React.ComponentProps<'div'>`

### CSS Variables

- `--color-<key>`
- `--chart-grid`
- `--chart-axis`
- `--chart-cursor`
- `--chart-cursor-fill`
