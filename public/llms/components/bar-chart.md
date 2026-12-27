# BarChart

> Vertical and horizontal bars with grouping, stacking, negative values, floating bars, error bars, a range slider, and drag to zoom.

- Install: `npx shadcn@latest add @glaze/bar-chart`
- Import from: `@/components/ui/bar-chart`
- Exports: `BarChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bar-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bar-chart-demo.json

## Usage

```tsx
import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[{ quarter: 'Q1', enterprise: 240, selfServe: 120 }, { quarter: 'Q2', enterprise: 285, selfServe: 148 }]}
      xKey="quarter"
      showLegend
      series={[
        { dataKey: 'enterprise', label: 'Enterprise', unit: 'K' },
        { dataKey: 'selfServe', label: 'Self-serve', unit: 'K' },
      ]}
    />
  )
}
```

## Examples

### Stacked bars

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      stacked
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: 'Enterprise' },
        { dataKey: 'selfServe', label: 'Self-serve' },
        { dataKey: 'addon', label: 'Add-ons' },
      ]}
    />
  )
}
```

### Horizontal bars

```tsx
import { BarChart } from '@/components/ui/bar-chart'

export function Example() {
  return (
    <BarChart
      data={[
        { region: 'N. Virginia', qps: 4820 },
        { region: 'Ohio', qps: 3960 },
        { region: 'Frankfurt', qps: 3410 },
      ]}
      xKey="region"
      orientation="horizontal"
      highlightIndex={0}
      showYAxis
      series={[{ dataKey: 'qps', label: 'Live QPS', unit: 'req/s' }]}
    />
  )
}
```

### Conditional highlight and target line

highlightKey highlights bars based on a boolean data field, and referenceLine draws a target baseline.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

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
      yTickFormatter={(v) => `$${v}K`}
      referenceLine={{ value: 300, label: 'Target $300K', color: 'var(--glaze-coral-500)' }}
      series={[{ dataKey: 'enterprise', label: 'Enterprise revenue' }]}
    />
  )
}
```

### Horizontal stacked bars on dark surface

Combine orientation="horizontal" with stacked, barSize, and a dark tone.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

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
        { dataKey: 'enterprise', label: 'Enterprise' },
        { dataKey: 'selfServe', label: 'Self-serve' },
        { dataKey: 'addon', label: 'Add-ons' },
      ]}
    />
  )
}
```

### Value labels and tracks

minPointSize keeps tiny values visible.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { region: 'N. Virginia', qps: 4820 },
  { region: 'Ohio', qps: 3960 },
  { region: 'Frankfurt', qps: 3410 },
  { region: 'Singapore', qps: 2780 },
  { region: 'Oregon', qps: 2150 },
]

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
}
```

### Stacked to 100%

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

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
        { dataKey: 'enterprise', label: 'Enterprise', unit: 'K' },
        { dataKey: 'selfServe', label: 'Self-serve Pro', unit: 'K' },
        { dataKey: 'addon', label: 'Expansion', unit: 'K' },
      ]}
    />
  )
}
```

### Grouped stacks

Series with the same stackId stack into one bar; different ones sit side by side.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: 'Enterprise', unit: 'K', stackId: 'actual' },
        { dataKey: 'selfServe', label: 'Self-serve Pro', unit: 'K', stackId: 'actual', hue: 'aqua' },
        { dataKey: 'forecast', label: 'target', unit: 'K', stackId: 'target', pattern: 'diagonal', color: 'var(--glaze-n400)' },
      ]}
    />
  )
}
```

### Positive and negative values

```tsx
import { BarChart } from '@/components/ui/bar-chart'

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
    <BarChart
      data={data}
      xKey="month"
      showYAxis
      annotations={[{ y: 0 }]}
      series={[{ dataKey: 'net', label: 'Net cash flow', unit: 'K', hue: 'mint', negativeHue: 'coral' }]}
    />
  )
}
```

### Population pyramid

stacked="sign" stacks negative values on the other side of zero.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { age: '65+', male: -6, female: 8 },
  { age: '50–64', male: -11, female: 12 },
  { age: '35–49', male: -15, female: 14 },
  { age: '20–34', male: -13, female: 12 },
  { age: '0–19', male: -9, female: 8 },
]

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
      xTickFormatter={(v) => `${Math.abs(Number(v))}%`}
      valueFormatter={(v) => `${Math.abs(Number(v))}%`}
      series={[
        { dataKey: 'male', label: 'Male' },
        { dataKey: 'female', label: 'Female', hue: 'peach' },
      ]}
    />
  )
}
```

### Floating bars

A field holding [start, end] suits schedules and ranges.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { task: 'Spec review', span: [0, 2] },
  { task: 'API development', span: [2, 7] },
  { task: 'UI integration', span: [5, 10] },
  { task: 'Staged rollout', span: [10, 12] },
]

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="task"
      orientation="horizontal"
      showYAxis
      barSize={20}
      xTickFormatter={(v) => `Day ${v}`}
      annotations={[{ x: 8, label: 'Today', hue: 'coral' }]}
      series={[{ dataKey: 'span', label: 'Schedule', unit: ' days' }]}
    />
  )
}
```

### Error bars

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { day: 'Day 1', score: 42, control: 40, error: 6 },
  { day: 'Day 3', score: 51, control: 44, error: 5 },
  { day: 'Day 7', score: 63, control: 49, error: [4, 7] },
  { day: 'Day 14', score: 70, control: 52, error: 4 },
  { day: 'Day 28', score: 74, control: 53, error: 3 },
]

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="day"
      showYAxis
      barSize={28}
      series={[{ dataKey: 'score', label: 'Recall score', errorKey: 'error' }]}
    />
  )
}
```

### Pattern fills

pattern tells series apart without relying on color.

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      showYAxis
      showLegend
      series={[
        { dataKey: 'enterprise', label: 'Enterprise', unit: 'K', pattern: 'diagonal' },
        { dataKey: 'selfServe', label: 'Self-serve Pro', unit: 'K', pattern: 'dots', hue: 'aqua' },
        { dataKey: 'addon', label: 'Expansion', unit: 'K', pattern: 'crosshatch', hue: 'peach' },
      ]}
    />
  )
}
```

### Click to select

onPointClick returns the clicked row and its index; highlightIndex highlights it.

```tsx
import * as React from 'react'
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  const [index, setIndex] = React.useState(2)
  const row = data[index]!
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="flex items-baseline gap-2">
        <span className="font-glaze-display text-2xl font-semibold text-glaze-n900">{row.enterprise}K</span>
        <span className="text-sm text-glaze-n600">{row.quarter}</span>
      </span>
      <BarChart
        data={data}
        xKey="quarter"
        className="h-48"
        highlightIndex={index}
        onPointClick={(_, next) => setIndex(next)}
        series={[{ dataKey: 'enterprise', label: 'Enterprise', unit: 'K' }]}
      />
    </div>
  )
}
```

### Bands, markers, and axis titles

```tsx
import { BarChart } from '@/components/ui/bar-chart'

const data = [
  { quarter: 'Q1', enterprise: 240, selfServe: 120, addon: 48, margin: 64, forecast: 380 },
  { quarter: 'Q2', enterprise: 285, selfServe: 148, addon: 62, margin: 67, forecast: 460 },
  { quarter: 'Q3', enterprise: 332, selfServe: 176, addon: 78, margin: 70, forecast: 550 },
  { quarter: 'Q4', enterprise: 396, selfServe: 214, addon: 96, margin: 74, forecast: 680 },
]

export function Example() {
  return (
    <BarChart
      data={data}
      xKey="quarter"
      className="h-68"
      showYAxis
      barSize={36}
      valueDomain={[0, 500]}
      xTitle="Quarter"
      yTitle="Revenue (K)"
      bands={[{ y1: 300, y2: 400, label: 'Target range', hue: 'mint' }]}
      markers={[{ x: 'Q4', y: 396, label: 'Year high', hue: 'coral' }]}
      series={[{ dataKey: 'enterprise', label: 'Enterprise', unit: 'K' }]}
    />
  )
}
```

### Range slider

Drag either end to change the range, or the middle to pan.

```tsx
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
    <BarChart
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
    <BarChart
      data={data}
      xKey="hour"
      showYAxis
      zoomable
      series={[{ dataKey: 'latency', label: 'P95 latency', unit: 'ms' }]}
    />
  )
}
```

## When to Use & Alternatives

- Discrete category comparisons, grouped/stacked bars, or horizontal rankings (layout="vertical")

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | Dense time series (> 20 points) focused on continuous slope |
| [WaterfallChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/waterfall-chart.md) | Positive and negative step changes from opening to closing totals |
| [BulletChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md) | Single metric compared against a target line and threshold bands |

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

### BarChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | Rows of the chart, one per category |
| `xKey` | `string` | — | Field of each row that names the category |
| `series` | `BarSeries[]` | — | Bars to draw, one per field |
| `config?` | `ChartConfig` | — | Label, color and unit of each series, keyed by `dataKey` |
| `tone?` | `TileTone` | — | Tone of the card the chart sits on; picks matching axis, grid and text colors |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | 'vertical' renders upright columns; 'horizontal' renders left-to-right bars |
| `stacked?` | `boolean \| 'percent' \| 'sign'` | `false` | Stacks the series; `percent` fills the length with shares, `sign` stacks negative values to the other side of zero |
| `barSize?` | `number` | — | Thickness of each bar in px, at most 32 |
| `barGap?` | `number` | `6` | Gap between bars of the same category in px |
| `barCategoryGap?` | `number \| string` | `'22%'` | Gap between categories, in px or as a percentage |
| `radius?` | `number \| [number, number, number, number]` | — | Corner radius of the bars; by default only the free end is rounded |
| `highlightKey?` | `string` | — | Boolean property on each data item to highlight that bar (other bars use mutedColor) |
| `highlightIndex?` | `number` | — | Index of a single bar to highlight (other bars use mutedColor) |
| `showGrid?` | `boolean` | `true` | Shows the grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis |
| `showYAxis?` | `boolean` | `false` | Shows the Y axis |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `false` | Shows the legend |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `showTrack?` | `boolean` | `false` | Draws a full-length track behind each bar |
| `minPointSize?` | `number` | — | Shortest length of a bar in px, so small values stay visible |
| `valueDomain?` | `[number \| 'auto' \| 'dataMin' \| 'dataMax', number \| 'auto' \| 'dataMin' \| 'dataMax']` | — | Range of the value axis |
| `referenceLine?` | `{ value: number; label?: string; color?: string }` | — | Dashed line at `value` on the value axis, e.g. a target or limit |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` |
| `xTickFormatter?` | `(value: unknown) => string` | — | Formats X axis tick labels |
| `yTickFormatter?` | `(value: unknown) => string` | — | Formats Y axis tick labels |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats values in the tooltip and bar labels; receives the value and the series name |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | Formats the title of the tooltip |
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

**`BarSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dataKey` | `string` | Yes | Field with the value, or with a `[start, end]` pair to draw a floating bar |
| `label` | `string` | No | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `unit` | `string` | No | — |
| `mutedColor` | `string` | No | Optional muted color for non-highlighted bars when using highlightKey or highlightIndex |
| `negativeHue` | `Hue` | No | Color of negative values |
| `pattern` | `ChartPattern` | No | Draws the fill as a pattern, so series differ without relying on color |
| `stackId` | `string` | No | Series with the same id stack into one bar, next to the other stacks |
| `showLabels` | `boolean` | No | Shows the value at the end of each bar, or inside it when stacked |
| `errorKey` | `string` | No | Field with the error of each bar: a distance, or `[below, above]` |
