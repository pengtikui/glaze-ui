# ComposedChart

> Bars, lines, areas, and points in one chart, with dual Y axes, forecast ranges, a range slider, and drag to zoom.

- Install: `npx shadcn@latest add @glaze/composed-chart`
- Import from: `@/components/ui/composed-chart`
- Exports: `ComposedChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/composed-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/composed-chart-demo.json

## Usage

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

export function Example() {
  return (
    <ComposedChart
      data={[{ quarter: 'Q1', enterprise: 240, selfServe: 120, margin: 64 }]}
      xKey="quarter"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: 'Enterprise', unit: 'K' },
        { dataKey: 'selfServe', type: 'bar', label: 'Self-serve', unit: 'K' },
        { dataKey: 'margin', type: 'line', label: 'Gross margin', yAxisId: 'right', unit: '%' },
      ]}
    />
  )
}
```

## Examples

### Mixed series types

Bars sharing a stackId stack together; series with yAxisId="right" bind to the right axis.

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      series={[
        { dataKey: 'enterprise', type: 'bar', stackId: 'rev', label: 'Enterprise' },
        { dataKey: 'selfServe', type: 'bar', stackId: 'rev', label: 'Self-serve' },
        { dataKey: 'forecast', type: 'line', label: 'Revenue target', dashed: true },
        { dataKey: 'margin', type: 'area', label: 'Gross margin', yAxisId: 'right' },
      ]}
    />
  )
}
```

### Dark background

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      tone="ink"
      series={[
        { dataKey: 'enterprise', type: 'bar', label: 'Enterprise revenue' },
        { dataKey: 'margin', type: 'line', label: 'Gross margin', yAxisId: 'right' },
      ]}
    />
  )
}
```

### Dual-axis formatting and right-axis reference line

Format both axes independently with leftYTickFormatter and rightYTickFormatter, set bar width with barSize, and insert a right-axis ReferenceLine via children.

```tsx
import { ReferenceLine } from 'recharts'
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      curve="linear"
      leftYTickFormatter={(v) => `$${v}K`}
      rightYTickFormatter={(v) => `${v}%`}
      series={[
        { dataKey: 'enterprise', type: 'bar', label: 'Enterprise revenue', barSize: 28 },
        { dataKey: 'margin', type: 'line', label: 'Gross margin', yAxisId: 'right' },
      ]}
    >
      <ReferenceLine yAxisId="right" y={70} stroke="var(--glaze-mint-500)" strokeDasharray="4 4" />
    </ComposedChart>
  )
}
```

### Forecast range

The area shows the range, the line the trend, and the dots the measured values.

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { month: 'Jan', actual: 32, sample: 34 },
  { month: 'Feb', actual: 38, sample: 35 },
  { month: 'Mar', actual: 41, sample: 44 },
  { month: 'Apr', actual: 47, sample: 45, forecast: 47, range: [47, 47] },
  { month: 'May', forecast: 52, range: [47, 58] },
  { month: 'Jun', forecast: 57, range: [48, 66] },
  { month: 'Jul', forecast: 61, range: [49, 74] },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="month"
      annotations={[{ x: 'Apr', label: 'Forecast start' }]}
      series={[
        { type: 'area', dataKey: 'range', label: 'Forecast range', unit: 'K', strokeWidth: 0, pattern: 'diagonal', fillOpacity: 0.35 },
        { type: 'line', dataKey: 'actual', label: 'Actual', unit: 'K', hue: 'accent' },
        { type: 'line', dataKey: 'forecast', label: 'Forecast', unit: 'K', hue: 'accent', dashed: true, showDots: false },
        { type: 'scatter', dataKey: 'sample', label: 'Sample', unit: 'K', hue: 'peach' },
      ]}
    />
  )
}
```

### Pareto chart

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { reason: 'Late delivery', count: 86, prev: 74, share: 41 },
  { reason: 'Damaged packaging', count: 52, prev: 58, share: 66 },
  { reason: 'Wrong size', count: 34, prev: 30, share: 82 },
  { reason: 'Not as described', count: 22, prev: 26, share: 93 },
  { reason: 'Other', count: 15, prev: 12, share: 100 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="reason"
      rightYTickFormatter={(v) => `${v}%`}
      rightYAxisProps={{ domain: [0, 100] }}
      series={[
        { type: 'bar', dataKey: 'count', label: 'Returns', barSize: 32, showLabels: true },
        { type: 'line', dataKey: 'share', label: 'Cumulative share', unit: '%', yAxisId: 'right', hue: 'peach' },
      ]}
    />
  )
}
```

### Horizontal

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { reason: 'Late delivery', count: 86, prev: 74, share: 41 },
  { reason: 'Damaged packaging', count: 52, prev: 58, share: 66 },
  { reason: 'Wrong size', count: 34, prev: 30, share: 82 },
  { reason: 'Not as described', count: 22, prev: 26, share: 93 },
  { reason: 'Other', count: 15, prev: 12, share: 100 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="reason"
      orientation="horizontal"
      series={[
        { type: 'bar', dataKey: 'count', label: 'This month', barSize: 14 },
        { type: 'line', dataKey: 'prev', label: 'Last month', hue: 'peach' },
      ]}
    />
  )
}
```

### Range slider

Drag either end to change the range, or the middle to pan.

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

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
    <ComposedChart
      data={data}
      xKey="hour"
      className="h-76"
      brush={{ startIndex: 12, endIndex: 36 }}
      series={[
        { type: 'bar', dataKey: 'requests', label: 'Requests', unit: 'req/s' },
        { type: 'line', dataKey: 'latency', label: 'P95 latency', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
      ]}
    />
  )
}
```

### Drag to zoom

Drag across the plot to select a range; the button in the top right restores all data.

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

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
    <ComposedChart
      data={data}
      xKey="hour"
      zoomable
      series={[
        { type: 'bar', dataKey: 'requests', label: 'Requests', unit: 'req/s' },
        { type: 'line', dataKey: 'latency', label: 'P95 latency', unit: 'ms', yAxisId: 'right', hue: 'peach', showDots: false },
      ]}
    />
  )
}
```

### Bands, markers, and axis titles

yTitle and rightYTitle set the titles of the left and right axes.

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="quarter"
      className="h-76"
      xTitle="Quarter"
      yTitle="Revenue (K)"
      rightYTitle="Gross margin (%)"
      bands={[{ x1: 'Q3', x2: 'Q4', label: 'Peak season', hue: 'peach' }]}
      markers={[{ x: 'Q4', y: 396, label: 'Year high', hue: 'coral' }]}
      yAxisProps={{ domain: [0, 500] }}
      rightYAxisProps={{ domain: [40, 80] }}
      series={[
        { type: 'bar', dataKey: 'enterprise', label: 'Enterprise', unit: 'K', barSize: 32 },
        { type: 'line', dataKey: 'margin', label: 'Gross margin', unit: '%', yAxisId: 'right', hue: 'aqua' },
      ]}
    />
  )
}
```

### Error bars

errorKey names the error field: a distance, or [below, above].

```tsx
import { ComposedChart } from '@/components/ui/composed-chart'

const data = [
  { day: 'Day 1', score: 42, control: 40, error: 6 },
  { day: 'Day 3', score: 51, control: 44, error: 5 },
  { day: 'Day 7', score: 63, control: 49, error: [4, 7] },
  { day: 'Day 14', score: 70, control: 52, error: 4 },
  { day: 'Day 28', score: 74, control: 53, error: 3 },
]

export function Example() {
  return (
    <ComposedChart
      data={data}
      xKey="day"
      series={[
        { type: 'bar', dataKey: 'score', label: 'Treatment', unit: 'pts', errorKey: 'error', barSize: 28 },
        { type: 'line', dataKey: 'control', label: 'Control', unit: 'pts', hue: 'peach' },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Combining mixed series types or dual-axis scales in one chart (e.g. revenue bars + margin line)

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | All series share the same unit and bar representation |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | All series share the same unit as trend lines |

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

### ComposedChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | Rows to plot, one per X position |
| `xKey` | `string` | — | Field of each row used for the category axis |
| `series` | `ComposedSeries[]` | — | Series to draw, each as a bar, line, area or scatter |
| `config?` | `ChartConfig` | — | Label, color and unit for each series, keyed by dataKey |
| `tone?` | `TileTone` | — | Card tone that sets grid and axis colors; follows the enclosing Tile when omitted |
| `curve?` | `'monotone' \| 'natural' \| 'linear' \| 'step' \| 'stepAfter'` | `'monotone'` | How points are joined; a series can override it |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | `horizontal` swaps the axes: categories on the left, values running to the right |
| `showGrid?` | `boolean` | `true` | Shows the grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis |
| `showYAxis?` | `boolean` | `true` | Shows the Y axes, including the right one |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `true` | Shows the legend above the plot |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `referenceLine?` | `{ value: number; label?: string; color?: string }` | — | Dashed line at a value on the left axis, with an optional label |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` |
| `xTickFormatter?` | `(value: unknown) => string` | — | Formats the X axis tick labels |
| `leftYTickFormatter?` | `(value: unknown) => string` | — | Formats the tick labels of the left Y axis; categories when horizontal |
| `rightYTickFormatter?` | `(value: unknown) => string` | — | Formats the tick labels of the right Y axis |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats values in the tooltip and value labels |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | Formats the tooltip title |
| `leftYAxisWidth?` | `number \| 'auto'` | `'auto'` | Width of the left Y axis in px; auto fits the tick labels |
| `rightYAxisWidth?` | `number \| 'auto'` | `'auto'` | Width of the right Y axis in px; auto fits the tick labels |
| `margin?` | `{ top?: number; right?: number; bottom?: number; left?: number }` | — | Space around the plot in px; omitted sides keep the chart defaults |
| `bands?` | `readonly ChartBand[]` | — | Shaded ranges, e.g. a target zone or a maintenance window |
| `markers?` | `readonly ChartMarker[]` | — | Highlighted points with an optional label |
| `brush?` | `boolean \| Omit<ChartBrushProps, 'dataKey'>` | `false` | Range slider below the chart; pass an object for the initial range, height and `onChange` |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom in; a reset button appears while zoomed |
| `syncId?` | `string \| number` | — | Charts with the same id share the hovered position and the brush range |
| `xTitle?` | `string` | — | Title of the X axis |
| `yTitle?` | `string` | — | Title of the Y axis |
| `rightYTitle?` | `string` | — | Title of the right Y axis |
| `xAxisProps?` | `Partial<XAxisProps>` | — | Any other Recharts `XAxis` props: `type`, `scale`, `domain`, `interval`, `angle`, `reversed` … |
| `yAxisProps?` | `Partial<YAxisProps>` | — | Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed`, `orientation` … |
| `rightYAxisProps?` | `Partial<YAxisProps>` | — | Any other Recharts `YAxis` props of the right axis |
| `onPointClick?` | `(row: object, index: number) => void` | — | Called with the data row and its index when a position is clicked |
| `animate?` | `boolean` | `true` | Animates the series; always off when the user prefers reduced motion |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Types

**`ComposedSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `'bar' \| 'line' \| 'area' \| 'scatter'` | Yes | — |
| `dataKey` | `string` | Yes | Field with the value, or with a `[low, high]` pair to draw a range |
| `label` | `string` | No | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `unit` | `string` | No | — |
| `yAxisId` | `'left' \| 'right'` | No | — |
| `stackId` | `string` | No | — |
| `dashed` | `boolean` | No | — |
| `barSize` | `number` | No | — |
| `strokeWidth` | `number` | No | — |
| `fillOpacity` | `number` | No | — |
| `curve` | `ComposedChartProps['curve']` | No | Curve of this line or area; defaults to the chart's `curve` |
| `showDots` | `boolean` | No | Dots on a line; on by default |
| `showLabels` | `boolean` | No | Shows the value above each bar or point |
| `errorKey` | `string` | No | Field with the error of each point: a distance, or `[below, above]` |
| `pattern` | `ChartPattern` | No | Draws bars or areas as a pattern, so series differ without relying on color |
