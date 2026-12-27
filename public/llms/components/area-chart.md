# AreaChart

> Area chart with stacking, streams, value ranges, colors by sign, a range slider, drag to zoom, and synced charts.

- Install: `npx shadcn@latest add @glaze/area-chart`
- Import from: `@/components/ui/area-chart`
- Exports: `AreaChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/area-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/area-chart-demo.json

## Usage

```tsx
import { AreaChart } from '@/components/ui/area-chart'

export function Example() {
  return (
    <AreaChart
      data={[
        { month: 'Jan', inbound: 420, outbound: 260 },
        { month: 'Feb', inbound: 495, outbound: 310 },
        { month: 'Mar', inbound: 612, outbound: 380 },
      ]}
      xKey="month"
      showLegend
      series={[
        { dataKey: 'inbound', label: 'Inbound', unit: 'MB/s' },
        { dataKey: 'outbound', label: 'Outbound', unit: 'MB/s' },
      ]}
    />
  )
}
```

## Examples

### Stacked area

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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
      showYAxis
      showLegend
      series={[
        { dataKey: 'inbound', label: 'Public ingress' },
        { dataKey: 'outbound', label: 'Origin fetch' },
        { dataKey: 'cache', label: 'Edge cache' },
      ]}
    />
  )
}
```

### Linear curve and reference line

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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
      curve="linear"
      showDots
      showYAxis
      referenceLine={{ y: 700, label: 'Scale-up threshold 700', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'inbound', label: 'Peak bandwidth', unit: 'MB/s' }]}
    />
  )
}
```

### Event annotations

annotations draws vertical dashed lines along the x-axis to mark releases or key milestones.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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
      series={[{ dataKey: 'inbound', label: 'Inbound' }]}
      annotations={[{ x: 'Apr', label: 'v4.0 launch' }]}
    />
  )
}
```

### Solid fill, dashed comparison, and axis formatting

Set gradient={false} for solid fill; customize axes and tooltips with yDomain, yTickFormatter, valueFormatter, and labelFormatter.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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
      gradient={false}
      showYAxis
      showLegend
      yDomain={[0, 1000]}
      yTickFormatter={(v) => `${v}M`}
      valueFormatter={(v) => `${v} MB/s`}
      labelFormatter={(label) => `${label} 2026`}
      series={[
        { dataKey: 'inbound', label: 'Inbound peak', fillOpacity: 0.14 },
        { dataKey: 'outbound', label: 'Historical avg', dashed: true, fillOpacity: 0.06 },
      ]}
    />
  )
}
```

### Dark surface and highlighted range

Use tone="ink" on dark surfaces and pass a Recharts ReferenceArea as children to highlight peak periods.

```tsx
import { ReferenceArea } from 'recharts'
import { AreaChart } from '@/components/ui/area-chart'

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
      tone="ink"
      showYAxis
      series={[{ dataKey: 'inbound', label: 'Inbound', unit: 'MB/s' }]}
    >
      <ReferenceArea x1="Apr" x2="Jun" fill="var(--glaze-accent-500)" fillOpacity={0.14} />
    </AreaChart>
  )
}
```

### Stacked to 100%

The tooltip shows both the value and the share.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

const data = [
  { week: 'W1', search: 40, social: 24, direct: 30, ads: 12 },
  { week: 'W2', search: 46, social: 38, direct: 28, ads: 18 },
  { week: 'W3', search: 52, social: 60, direct: 31, ads: 34 },
  { week: 'W4', search: 49, social: 48, direct: 36, ads: 46 },
  { week: 'W5', search: 58, social: 30, direct: 40, ads: 30 },
  { week: 'W6', search: 64, social: 26, direct: 38, ads: 16 },
]

const series = [
  { dataKey: 'search', label: 'Search' },
  { dataKey: 'social', label: 'Social' },
  { dataKey: 'direct', label: 'Direct' },
  { dataKey: 'ads', label: 'Ads' },
]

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
}
```

### Streamgraph

stacked="stream" spreads the layers around a center line.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

const data = [
  { week: 'W1', search: 40, social: 24, direct: 30, ads: 12 },
  { week: 'W2', search: 46, social: 38, direct: 28, ads: 18 },
  { week: 'W3', search: 52, social: 60, direct: 31, ads: 34 },
  { week: 'W4', search: 49, social: 48, direct: 36, ads: 46 },
  { week: 'W5', search: 58, social: 30, direct: 40, ads: 30 },
  { week: 'W6', search: 64, social: 26, direct: 38, ads: 16 },
]

const series = [
  { dataKey: 'search', label: 'Search' },
  { dataKey: 'social', label: 'Social' },
  { dataKey: 'direct', label: 'Direct' },
  { dataKey: 'ads', label: 'Ads' },
]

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
}
```

### Value range

A field holding [low, high] is drawn as a range.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

const data = [
  { day: 'Mon', range: [18, 26], median: 22 },
  { day: 'Tue', range: [17, 27], median: 23 },
  { day: 'Wed', range: [19, 30], median: 25 },
  { day: 'Thu', range: [21, 31], median: 27 },
  { day: 'Fri', range: [20, 28], median: 24 },
]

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
        { dataKey: 'range', label: 'Low to high', unit: '°C', strokeWidth: 0 },
        { dataKey: 'median', label: 'Average', unit: '°C', fillOpacity: 0, hue: 'peach' },
      ]}
    />
  )
}
```

### Colors by sign

negativeHue sets the color below the zero line.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

const data = [
  { month: 'Jan', net: 42 },
  { month: 'Feb', net: 18 },
  { month: 'Mar', net: -26 },
  { month: 'Apr', net: -38 },
  { month: 'May', net: 12 },
  { month: 'Jun', net: 55 },
  { month: 'Jul', net: 31 },
]

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="month"
      showYAxis
      annotations={[{ y: 0 }]}
      series={[{ dataKey: 'net', label: 'Net cash flow', unit: 'K', hue: 'mint', negativeHue: 'coral' }]}
    />
  )
}
```

### Range slider

Drag either end to change the range, or the middle to pan.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="hour"
      className="h-68"
      showYAxis
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[{ dataKey: 'requests', label: 'Requests', unit: 'req/s' }]}
    />
  )
}
```

### Drag to zoom

Drag across the plot to select a range; the button in the top right restores all data.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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

export function Example() {
  return (
    <AreaChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 latency', unit: 'ms' }]}
    />
  )
}
```

### Synced charts

Charts with the same syncId share the hovered position and the slider range.

```tsx
import { AreaChart } from '@/components/ui/area-chart'
import { BarChart } from '@/components/ui/bar-chart'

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
        series={[{ dataKey: 'requests', label: 'Requests', unit: 'req/s' }]}
      />
      <BarChart
        data={data}
        xKey="hour"
        className="h-48"
        syncId="traffic"
        showYAxis
        yAxisWidth={44}
        brush
        series={[{ dataKey: 'latency', label: 'P95 latency', unit: 'ms', hue: 'aqua' }]}
      />
    </div>
  )
}
```

### Bands, markers, and axis titles

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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
      className="h-68"
      showYAxis
      yDomain={[0, 1000]}
      xTitle="Month"
      yTitle="Traffic (MB/s)"
      bands={[
        { y1: 800, y2: 1000, label: 'Over capacity', hue: 'coral' },
        { x1: 'Mar', x2: 'Apr', label: 'Sale', hue: 'peach' },
      ]}
      markers={[{ x: 'May', y: 735, label: 'New site live' }]}
      series={[{ dataKey: 'inbound', label: 'Inbound', unit: 'MB/s' }]}
    />
  )
}
```

### Pattern fills and value labels

pattern tells series apart without relying on color.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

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
      showLegend
      margin={{ top: 24, left: 20, right: 20 }}
      series={[
        { dataKey: 'inbound', label: 'Inbound', unit: 'MB/s', pattern: 'diagonal', showLabels: true },
        { dataKey: 'outbound', label: 'Outbound', unit: 'MB/s', pattern: 'dots', hue: 'aqua' },
      ]}
    />
  )
}
```

### Missing values

Areas break at missing values by default; connectNulls draws across them.

```tsx
import { AreaChart } from '@/components/ui/area-chart'

const data = [
  { hour: '08:00', p95: 22 },
  { hour: '10:00', p95: 26 },
  { hour: '12:00', p95: null },
  { hour: '14:00', p95: 34 },
  { hour: '16:00', p95: 29 },
  { hour: '18:00', p95: 24 },
]

export function Example() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      <AreaChart data={data} xKey="hour" className="h-44" showDots series={[{ dataKey: 'p95', label: 'Gap', unit: 'ms' }]} showLegend />
      <AreaChart
        data={data}
        xKey="hour"
        className="h-44"
        showDots
        connectNulls
        showLegend
        series={[{ dataKey: 'p95', label: 'Connected', unit: 'ms' }]}
      />
    </div>
  )
}
```

## When to Use & Alternatives

- Cumulative totals, traffic volume, or stacked composition over time with optional event annotations

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | Frequently crossing series where filled areas would obscure values |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Comparing standalone values for each discrete period |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Enter / Space` | Activate the current data point when onPointClick is provided |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### AreaChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | Rows of the chart, in X axis order |
| `xKey` | `string` | — | Field of each row shown along the X axis |
| `series` | `AreaSeries[]` | — | Areas to draw, one per field |
| `config?` | `ChartConfig` | — | Label, color and unit of each series, keyed by `dataKey` |
| `tone?` | `TileTone` | — | Tone of the card the chart sits on; picks matching axis, grid and text colors |
| `curve?` | `'monotone' \| 'natural' \| 'linear' \| 'step' \| 'stepAfter'` | `'monotone'` | Shape of the line between points |
| `stacked?` | `boolean \| 'percent' \| 'stream'` | `false` | Stacks the series; `percent` fills the height with shares, `stream` centers them around the middle |
| `gradient?` | `boolean` | `true` | Fades the fill toward the bottom |
| `showGrid?` | `boolean` | `true` | Shows the grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis |
| `showYAxis?` | `boolean` | `false` | Shows the Y axis |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `false` | Shows the legend |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `showDots?` | `boolean` | `false` | Shows a dot at every point |
| `connectNulls?` | `boolean` | `false` | Draws across missing values instead of leaving a gap |
| `referenceLine?` | `{ y: number; label?: string; color?: string }` | — | Dashed horizontal line at `y`, e.g. a target or limit |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` |
| `xAxisTicks?` | `(string \| number)[]` | — | Values on the X axis that get a tick |
| `xTickFormatter?` | `(value: unknown) => string` | — | Formats X axis tick labels |
| `yTickFormatter?` | `(value: unknown) => string` | — | Formats Y axis tick labels |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats values in the tooltip and point labels; receives the value and the series name |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | Formats the title of the tooltip |
| `yDomain?` | `[number \| 'auto' \| 'dataMin' \| 'dataMax', number \| 'auto' \| 'dataMin' \| 'dataMax']` | — | Range of the Y axis as `[min, max]` |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | Width of the Y axis in px; `auto` fits the tick labels |
| `margin?` | `{ top?: number; right?: number; bottom?: number; left?: number }` | — | Space around the plot in px; sides left out keep their automatic value |
| `bands?` | `readonly ChartBand[]` | — | Shaded ranges, e.g. a target zone or a maintenance window |
| `markers?` | `readonly ChartMarker[]` | — | Highlighted points with an optional label |
| `brush?` | `boolean \| Omit<ChartBrushProps, 'dataKey'>` | `false` | Range slider below the chart; pass an object for the initial range, height and `onChange` |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom in; a reset button appears while zoomed |
| `syncId?` | `string \| number` | — | Charts with the same id share the hovered position and the brush range |
| `xTitle?` | `string` | — | Title of the X axis |
| `yTitle?` | `string` | — | Title of the Y axis |
| `xAxisProps?` | `Partial<XAxisProps>` | — | Any other Recharts `XAxis` props: `type`, `scale`, `domain`, `interval`, `angle`, `reversed` … |
| `yAxisProps?` | `Partial<YAxisProps>` | — | Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed`, `orientation` … |
| `onPointClick?` | `(row: object, index: number) => void` | — | Called with the data row and its index when a position is clicked |
| `animate?` | `boolean` | `true` | Animates the chart when it draws and updates |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Types

**`AreaSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dataKey` | `string` | Yes | Field with the value, or with a `[low, high]` pair to draw a range band |
| `label` | `string` | No | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `unit` | `string` | No | — |
| `fillOpacity` | `number` | No | — |
| `strokeWidth` | `number` | No | Pass 0 to draw the fill only, e.g. for a confidence band |
| `dashed` | `boolean` | No | — |
| `curve` | `AreaChartProps['curve']` | No | Curve of this series; defaults to the chart's `curve` |
| `negativeHue` | `Hue` | No | Color of the part below zero |
| `pattern` | `ChartPattern` | No | Draws the fill as a pattern, so series differ without relying on color |
| `showLabels` | `boolean` | No | Shows the value above each point |
