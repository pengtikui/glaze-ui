# LineChart

> Line chart with forecast dashes, bands and markers, error bars, a range slider, drag to zoom, and synced charts.

- Install: `npx shadcn@latest add @glaze/line-chart`
- Import from: `@/components/ui/line-chart`
- Exports: `LineChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/line-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/line-chart-demo.json

## Usage

```tsx
import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[{ month: 'Jan', p95: 32 }, { month: 'Feb', p95: 29 }, { month: 'Mar', p95: 21 }]}
      xKey="month"
      referenceLine={{ y: 30, label: 'SLA baseline', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'p95', label: 'P95 latency', unit: 'ms' }]}
    />
  )
}
```

## Examples

### Dashed series

```tsx
import { LineChart } from '@/components/ui/line-chart'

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
    <LineChart
      data={data}
      xKey="month"
      showYAxis
      showLegend
      series={[
        { dataKey: 'p95', label: 'P95 latency', unit: 'ms', showDots: true },
        { dataKey: 'target', label: 'SLA target', hue: 'coral', unit: 'ms', dashed: true },
      ]}
    />
  )
}
```

### Forecast dashes and annotations

Join solid and dashed series to display forecasts, and use annotations to mark the split point or release date.

```tsx
import { LineChart } from '@/components/ui/line-chart'

export function Example() {
  return (
    <LineChart
      data={[
        { day: 'Jun 10', actual: 34 },
        { day: 'Jun 15', actual: 56 },
        { day: 'Jun 20', actual: 78, forecast: 78 },
        { day: 'Jun 25', forecast: 102 },
        { day: 'Jun 30', forecast: 124 },
      ]}
      xKey="day"
      referenceLine={{ y: 100, label: 'Quota 100K', color: 'var(--glaze-coral-500)' }}
      annotations={[{ x: 'Jun 20', label: 'Today' }]}
      series={[
        { dataKey: 'actual', label: 'Actual' },
        { dataKey: 'forecast', label: 'Forecast', dashed: true },
      ]}
    />
  )
}
```

### Step line

```tsx
import { LineChart } from '@/components/ui/line-chart'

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
    <LineChart
      data={data}
      xKey="month"
      tone="ink"
      curve="stepAfter"
      showYAxis
      series={[{ dataKey: 'inbound', label: 'Gateway throughput' }]}
    />
  )
}
```

### Null gaps and fixed domain

connectNulls={false} breaks the line across null values; yDomain and yTickFormatter lock the y-axis scale.

```tsx
import { LineChart } from '@/components/ui/line-chart'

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
      yTickFormatter={(v) => `${v}ms`}
      series={[{ dataKey: 'p95', label: 'Gateway latency' }]}
    />
  )
}
```

### Range slider

Drag either end to change the range, or the middle to pan.

```tsx
import { LineChart } from '@/components/ui/line-chart'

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
    <LineChart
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
import { LineChart } from '@/components/ui/line-chart'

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
    <LineChart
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
import { LineChart } from '@/components/ui/line-chart'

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
      <LineChart
        data={data}
        xKey="hour"
        className="h-36"
        syncId="gateway"
        showXAxis={false}
        showYAxis
        yAxisWidth={44}
        series={[{ dataKey: 'requests', label: 'Requests', unit: 'req/s' }]}
      />
      <LineChart
        data={data}
        xKey="hour"
        className="h-48"
        syncId="gateway"
        showYAxis
        yAxisWidth={44}
        brush
        series={[{ dataKey: 'latency', label: 'P95 latency', unit: 'ms', hue: 'aqua' }]}
      />
    </div>
  )
}
```

### Bands and markers

bands shade a target range or time window; markers highlight single points.

```tsx
import { LineChart } from '@/components/ui/line-chart'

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
    <LineChart
      data={data}
      xKey="month"
      showYAxis
      bands={[
        { y1: 24, y2: 28, label: 'Target range', hue: 'mint' },
        { x1: 'Mar', x2: 'Apr', label: 'Scale-up', hue: 'peach' },
      ]}
      markers={[{ x: 'Jun', y: 21, label: 'Lowest' }]}
      yDomain={[10, 40]}
      series={[{ dataKey: 'p95', label: 'P95 latency', unit: 'ms' }]}
    />
  )
}
```

### Value labels

```tsx
import { LineChart } from '@/components/ui/line-chart'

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
    <LineChart
      data={data}
      xKey="month"
      showDots
      margin={{ top: 28 }}
      series={[{ dataKey: 'inbound', label: 'Inbound', unit: 'MB/s', showLabels: true }]}
    />
  )
}
```

### Error bars

errorKey names the error field: a distance, or [below, above].

```tsx
import { LineChart } from '@/components/ui/line-chart'

const data = [
  { day: 'Day 1', score: 42, control: 40, error: 6 },
  { day: 'Day 3', score: 51, control: 44, error: 5 },
  { day: 'Day 7', score: 63, control: 49, error: [4, 7] },
  { day: 'Day 14', score: 70, control: 52, error: 4 },
  { day: 'Day 28', score: 74, control: 53, error: 3 },
]

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="day"
      showDots
      showYAxis
      yDomain={[20, 80]}
      series={[{ dataKey: 'score', label: 'Recall score', errorKey: 'error' }]}
    />
  )
}
```

### Time axis, log axis, and axis titles

xAxisProps and yAxisProps are passed straight to the Recharts axes.

```tsx
import { LineChart } from '@/components/ui/line-chart'

// Uneven sampling: a time scale keeps the real distances
const data = [
  { at: Date.UTC(2026, 0, 5), users: 120 },
  { at: Date.UTC(2026, 0, 12), users: 310 },
  { at: Date.UTC(2026, 1, 2), users: 940 },
  { at: Date.UTC(2026, 2, 16), users: 4200 },
  { at: Date.UTC(2026, 3, 1), users: 9800 },
  { at: Date.UTC(2026, 5, 20), users: 68000 },
]

export function Example() {
  return (
    <LineChart
      data={data}
      xKey="at"
      className="h-68"
      showDots
      showYAxis
      xTitle="Signup date"
      yTitle="Total users"
      xAxisProps={{ type: 'number', scale: 'time', domain: ['dataMin', 'dataMax'] }}
      yAxisProps={{ scale: 'log', domain: [100, 100000], ticks: [100, 1000, 10000, 100000] }}
      xTickFormatter={(v) => new Date(Number(v)).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })}
      yTickFormatter={(v) => Number(v).toLocaleString('en-US')}
      labelFormatter={(v) => new Date(Number(v)).toISOString().slice(0, 10)}
      series={[{ dataKey: 'users', label: 'Users' }]}
    />
  )
}
```

### Click a point

onPointClick returns the clicked row.

```tsx
import * as React from 'react'
import { LineChart } from '@/components/ui/line-chart'

const data = [
  { month: 'Jan', inbound: 420, outbound: 260, cache: 140, p95: 32, target: 28 },
  { month: 'Feb', inbound: 495, outbound: 310, cache: 165, p95: 29, target: 28 },
  { month: 'Mar', inbound: 468, outbound: 295, cache: 158, p95: 34, target: 26 },
  { month: 'Apr', inbound: 612, outbound: 380, cache: 210, p95: 27, target: 26 },
  { month: 'May', inbound: 735, outbound: 448, cache: 256, p95: 24, target: 24 },
  { month: 'Jun', inbound: 820, outbound: 512, cache: 290, p95: 21, target: 24 },
]

export function Example() {
  const [index, setIndex] = React.useState(2)
  const row = data[index]!
  return (
    <LineChart
      data={data}
      xKey="month"
      showDots
      margin={{ top: 28, right: 36, left: 36 }}
      markers={[{ x: row.month, y: row.inbound, label: `${row.inbound} MB/s` }]}
      onPointClick={(_, next) => setIndex(next)}
      series={[{ dataKey: 'inbound', label: 'Inbound', unit: 'MB/s' }]}
    />
  )
}
```

## When to Use & Alternatives

- Continuous time-series trends, multi-metric line comparisons, and event markers (annotations)

| Alternative | When to Choose It Instead |
| --- | --- |
| [AreaChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md) | Emphasizing cumulative volume or stacked part-to-whole trends |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Discrete categories rather than continuous time |
| [SparkChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md) | Minimal axis-free trend sparkline inside KPI cards |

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

### LineChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | Rows to plot, one per X position |
| `xKey` | `string` | — | Field of each row used for the category axis |
| `series` | `LineSeries[]` | — | Lines to draw |
| `config?` | `ChartConfig` | — | Label, color and unit for each series, keyed by dataKey |
| `tone?` | `TileTone` | — | Card tone that sets grid and axis colors; follows the enclosing Tile when omitted |
| `curve?` | `'monotone' \| 'natural' \| 'linear' \| 'step' \| 'stepAfter'` | `'monotone'` | How points are joined; a series can override it |
| `showGrid?` | `boolean` | `true` | Shows the grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis |
| `showYAxis?` | `boolean` | `false` | Shows the Y axis |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `false` | Shows the legend above the plot |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `showDots?` | `boolean` | `false` | Draws a dot at each point; a series can override it |
| `connectNulls?` | `boolean` | `true` | Draws the line across missing values |
| `referenceLine?` | `{ y: number; label?: string; color?: string }` | — | Dashed horizontal line at y, with an optional label |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` |
| `xAxisTicks?` | `(string \| number)[]` | — | X values that get a tick; chosen automatically when omitted |
| `xTickFormatter?` | `(value: unknown) => string` | — | Formats the X axis tick labels |
| `yTickFormatter?` | `(value: unknown) => string` | — | Formats the Y axis tick labels |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats values in the tooltip and value labels |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | Formats the tooltip title |
| `yDomain?` | `[number \| 'auto' \| 'dataMin' \| 'dataMax', number \| 'auto' \| 'dataMin' \| 'dataMax']` | — | Minimum and maximum of the Y axis |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | Width of the Y axis in px; auto fits the tick labels |
| `margin?` | `{ top?: number; right?: number; bottom?: number; left?: number }` | — | Space around the plot in px; omitted sides keep the chart defaults |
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
| `animate?` | `boolean` | `true` | Animates the series; always off when the user prefers reduced motion |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Types

**`LineSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dataKey` | `string` | Yes | — |
| `label` | `string` | No | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `unit` | `string` | No | — |
| `dashed` | `boolean` | No | — |
| `strokeWidth` | `number` | No | — |
| `showDots` | `boolean` | No | — |
| `curve` | `LineChartProps['curve']` | No | Curve of this series; defaults to the chart's `curve` |
| `showLabels` | `boolean` | No | Shows the value above each point |
| `errorKey` | `string` | No | Field with the error of each point: a distance, or `[below, above]` |
