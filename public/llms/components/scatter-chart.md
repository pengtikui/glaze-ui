# ScatterChart

> Scatter plot and bubble chart with fitted lines, point names, error bars, quadrants, and log axes.

- Install: `npx shadcn@latest add @glaze/scatter-chart`
- Import from: `@/components/ui/scatter-chart`
- Exports: `ScatterChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scatter-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scatter-chart-demo.json

## Usage

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="latency"
      yKey="qps"
      zKey="size"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: 'Primary cluster', data: [{ latency: 14, qps: 1200, size: 180 }] }]}
    />
  )
}
```

## Examples

### 2D scatter

Omit zKey to render all points at a uniform size.

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="cpu"
      yKey="temp"
      xUnit="%"
      yUnit="°C"
      series={[
        { name: 'Liquid-cooled racks', data: [{ cpu: 25, temp: 34 }, { cpu: 85, temp: 54 }] },
        { name: 'Air-cooled racks', data: [{ cpu: 25, temp: 42 }, { cpu: 85, temp: 78 }] },
      ]}
    />
  )
}
```

### Dark background

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      tone="ink"
      xKey="latency"
      yKey="qps"
      xUnit="ms"
      yUnit="QPS"
      series={[{ name: 'US East edge', data: [{ latency: 10, qps: 2400 }] }]}
    />
  )
}
```

### Quadrant reference lines and axis labels

Customize tooltip field names with xLabel and yLabel, size bubbles with zRange, and add Recharts ReferenceLine children for quadrants.

```tsx
import { ReferenceLine } from 'recharts'
import { ScatterChart } from '@/components/ui/scatter-chart'

export function Example() {
  return (
    <ScatterChart
      xKey="latency"
      yKey="qps"
      zKey="size"
      xLabel="Avg latency"
      yLabel="Throughput"
      xUnit="ms"
      yUnit="QPS"
      zRange={[60, 400]}
      yTickFormatter={(v) => `${(Number(v) / 1000).toFixed(1)}k`}
      showLegend
      series={[
        {
          name: 'Core cluster',
          data: [
            { latency: 12, qps: 3800, size: 320 },
            { latency: 18, qps: 3100, size: 240 },
            { latency: 29, qps: 1900, size: 180 },
          ],
        },
        {
          name: 'Edge nodes',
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
  )
}
```

### Shapes and fitted lines

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart'

const men = [
  { height: 158, weight: 52 },
  { height: 165, weight: 61 },
  { height: 170, weight: 63 },
  { height: 173, weight: 70 },
  { height: 178, weight: 72 },
  { height: 183, weight: 81 },
]

const women = [
  { height: 155, weight: 48 },
  { height: 160, weight: 50 },
  { height: 163, weight: 57 },
  { height: 168, weight: 58 },
  { height: 171, weight: 62 },
  { height: 175, weight: 68 },
]

export function Example() {
  return (
    <ScatterChart
      xKey="height"
      yKey="weight"
      xLabel="Height"
      yLabel="Weight"
      xUnit="cm"
      yUnit="kg"
      xDomain={[150, 190]}
      yDomain={[40, 90]}
      series={[
        { name: 'Male', data: men, shape: 'triangle', line: 'fit' },
        { name: 'Female', data: women, shape: 'diamond', line: 'fit', hue: 'peach' },
      ]}
    />
  )
}
```

### Point names and error bars

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart'

const products = [
  { name: 'Thermos', price: 89, sales: 820, pe: 6, se: 70 },
  { name: 'Camp lantern', price: 169, sales: 640, pe: 12, se: 60 },
  { name: 'Folding chair', price: 219, sales: 310, pe: 16, se: 45 },
  { name: 'Backpack', price: 399, sales: 420, pe: 24, se: 50 },
  { name: 'Sleeping bag', price: 329, sales: 160, pe: 20, se: 30 },
]

export function Example() {
  return (
    <ScatterChart
      className="h-68"
      xKey="price"
      yKey="sales"
      xLabel="Unit price"
      yLabel="Monthly sales"
      labelKey="name"
      errorXKey="pe"
      errorYKey="se"
      showLegend={false}
      xDomain={[0, 480]}
      yDomain={[0, 1000]}
      annotations={[{ x: 240 }, { y: 500 }]}
      bands={[{ x1: 0, x2: 240, y1: 500, y2: 1000, label: 'Focus', hue: 'mint' }]}
      xTitle="Unit price ($)"
      yTitle="Monthly sales (units)"
      series={[{ name: 'Products', data: products }]}
    />
  )
}
```

### Log axis

When values span orders of magnitude, switch to a log scale with xAxisProps.

```tsx
import { ScatterChart } from '@/components/ui/scatter-chart'

// Feature adoption spans four orders of magnitude, which only a log scale spreads out
const data = [
  { name: 'Scheduled reports', users: 320, retention: 62 },
  { name: 'Bulk import', users: 1800, retention: 48 },
  { name: 'Automations', users: 5200, retention: 71 },
  { name: 'Mobile app', users: 46000, retention: 39 },
  { name: 'Search', users: 380000, retention: 66 },
]

export function Example() {
  return (
    <ScatterChart
      className="h-68"
      xKey="users"
      yKey="retention"
      xLabel="Users"
      yLabel="Next-month retention"
      yUnit="%"
      labelKey="name"
      showLegend={false}
      xDomain={[100, 1000000]}
      yDomain={[0, 80]}
      xAxisProps={{ scale: 'log', ticks: [100, 1000, 10000, 100000, 1000000] }}
      xTickFormatter={(v) => Number(v).toLocaleString('en-US')}
      xTitle="Users"
      yTitle="Next-month retention (%)"
      series={[{ name: 'Features', data }]}
    />
  )
}
```

### Click a point

onPointClick returns the clicked row; markers highlight it.

```tsx
import * as React from 'react'
import { ScatterChart } from '@/components/ui/scatter-chart'

const products = [
  { name: 'Thermos', price: 89, sales: 820, pe: 6, se: 70 },
  { name: 'Camp lantern', price: 169, sales: 640, pe: 12, se: 60 },
  { name: 'Folding chair', price: 219, sales: 310, pe: 16, se: 45 },
  { name: 'Backpack', price: 399, sales: 420, pe: 24, se: 50 },
  { name: 'Sleeping bag', price: 329, sales: 160, pe: 20, se: 30 },
]

export function Example() {
  const [picked, setPicked] = React.useState(products[3]!)
  return (
    <ScatterChart
      className="h-60"
      xKey="price"
      yKey="sales"
      xLabel="Unit price"
      yLabel="Monthly sales"
      xUnit="USD"
      yUnit="units"
      showLegend={false}
      xDomain={[0, 500]}
      xAxisProps={{ ticks: [0, 100, 200, 300, 400, 500] }}
      yDomain={[0, 1000]}
      markers={[{ x: picked.price, y: picked.sales, label: picked.name, hue: 'coral' }]}
      onPointClick={(row) => setPicked(row as typeof picked)}
      series={[{ name: 'Products', data: products }]}
    />
  )
}
```

## When to Use & Alternatives

- Correlation, clustering, or bubble sizing (third dimension zKey) across two continuous variables

| Alternative | When to Choose It Instead |
| --- | --- |
| [HeatmapChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/heatmap-chart.md) | Discrete grids (day × hour) focused on density hotspots |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | Strictly ordered time data connected to show progression |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### ScatterChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `series` | `ScatterSeries[]` | — | Groups of points, each with its own data |
| `xKey` | `string` | — | Numeric field plotted on the X axis |
| `yKey` | `string` | — | Numeric field plotted on the Y axis |
| `zKey?` | `string` | — | Numeric field that sets the point size |
| `xLabel?` | `string` | — | Name of the X value in the tooltip; the field name when omitted |
| `yLabel?` | `string` | — | Name of the Y value in the tooltip; the field name when omitted |
| `xUnit?` | `string` | — | Unit of the X value |
| `yUnit?` | `string` | — | Unit of the Y value |
| `zRange?` | `[number, number]` | `[48, 280]` | Smallest and largest point area in square pixels, used with zKey |
| `tone?` | `TileTone` | — | Card tone that sets grid and axis colors; follows the enclosing Tile when omitted |
| `showGrid?` | `boolean` | `true` | Shows the grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis |
| `showYAxis?` | `boolean` | `true` | Shows the Y axis |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `true` | Shows the legend above the plot |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `xTickFormatter?` | `(value: unknown) => string` | — | Formats the X axis tick labels |
| `yTickFormatter?` | `(value: unknown) => string` | — | Formats the Y axis tick labels |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | Width of the Y axis in px; auto fits the tick labels |
| `xDomain?` | `XAxisProps['domain']` | — | Range of the X axis; fits the data when omitted |
| `yDomain?` | `YAxisProps['domain']` | — | Range of the Y axis; fits the data when omitted |
| `labelKey?` | `string` | — | Field shown as text above each point |
| `errorXKey?` | `string` | — | Field with the horizontal error of each point: a distance, or `[below, above]` |
| `errorYKey?` | `string` | — | Field with the vertical error of each point: a distance, or `[below, above]` |
| `bands?` | `readonly ChartBand[]` | — | Shaded ranges, e.g. a target zone or one quadrant |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x`, horizontal at `y`; two of them split the plot into quadrants |
| `markers?` | `readonly ChartMarker[]` | — | Highlighted points with an optional label |
| `xTitle?` | `string` | — | Title of the X axis |
| `yTitle?` | `string` | — | Title of the Y axis |
| `xAxisProps?` | `Partial<XAxisProps>` | — | Any other Recharts `XAxis` props: `scale`, `tickCount`, `reversed` … |
| `yAxisProps?` | `Partial<YAxisProps>` | — | Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed` … |
| `onPointClick?` | `(row: object) => void` | — | Called with the data row when a point is clicked |
| `animate?` | `boolean` | `true` | Animates the series; always off when the user prefers reduced motion |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Types

**`ScatterSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | — |
| `name` | `string` | Yes | — |
| `data` | `readonly object[]` | Yes | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `shape` | `'circle' \| 'cross' \| 'diamond' \| 'square' \| 'star' \| 'triangle' \| 'wye'` | No | Symbol of the points, so series differ without relying on color |
| `line` | `'joint' \| 'fit'` | No | `joint` connects the points in order, `fit` draws the line of best fit |
