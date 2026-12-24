# PieChart

> Pie and donut chart with two rings, half circles, slice labels, and click to select.

- Install: `npx shadcn@latest add @glaze/pie-chart`
- Import from: `@/components/ui/pie-chart`
- Exports: `PieChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pie-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pie-chart-demo.json

## Usage

```tsx
import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      centerValue="$1.12M"
      centerLabel="Total revenue"
      data={[
        { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
        { name: 'Self-serve', value: 280, color: 'var(--glaze-accent-500)' },
      ]}
    />
  )
}
```

## Examples

### Legend and value formatting

```tsx
import { PieChart } from '@/components/ui/pie-chart'

const data = [
  { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
  { name: 'Self-serve Pro', value: 280, color: 'var(--glaze-accent-500)' },
  { name: 'On-prem licenses', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API usage', value: 110, color: 'var(--glaze-n300)' },
]

export function Example() {
  return (
    <PieChart
      centerValue="100%"
      centerLabel="Allocation"
      paddingAngle={4}
      cornerRadius={8}
      showLegend
      valueFormatter={(v) => `$${v}K`}
      data={data}
    />
  )
}
```

### Dark background

```tsx
import { PieChart } from '@/components/ui/pie-chart'

const data = [
  { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
  { name: 'Self-serve Pro', value: 280, color: 'var(--glaze-accent-500)' },
  { name: 'On-prem licenses', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API usage', value: 110, color: 'var(--glaze-n300)' },
]

export function Example() {
  return <PieChart tone="ink" centerValue="$1.12M" centerLabel="ARR" showLegend data={data} />
}
```

### Thin ring and auto colors

Adjust innerRadius and outerRadius to control ring thickness; items without hue receive colors from the built-in categorical palette.

```tsx
import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      innerRadius="78%"
      outerRadius="92%"
      paddingAngle={2}
      centerValue="4 tiers"
      centerLabel="Storage"
      showLegend
      data={[
        { name: 'Cold archive', value: 420 },
        { name: 'Hot objects', value: 310 },
        { name: 'DB snapshots', value: 185 },
        { name: 'Log index', value: 95 },
      ]}
    />
  )
}
```

### Outside labels

```tsx
import { PieChart } from '@/components/ui/pie-chart'

const data = [
  { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
  { name: 'Self-serve Pro', value: 280, color: 'var(--glaze-accent-500)' },
  { name: 'On-prem licenses', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API usage', value: 110, color: 'var(--glaze-n300)' },
]

export function Example() {
  return (
    <PieChart className="h-64" data={data} variant="pie" labels="outside" />
  )
}
```

### Inside shares

Slices under 6% carry no text.

```tsx
import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      data={[
        { name: 'WeChat Pay', value: 46, hue: 'mint' },
        { name: 'Alipay', value: 34, hue: 'sky' },
        { name: 'Card', value: 15, hue: 'accent' },
        { name: 'Other', value: 5, hue: 'rose' },
      ]}
      labels="inside"
      showLegend
    />
  )
}
```

### Two rings

outerData draws a second ring, often the breakdown of each inner item.

```tsx
import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      className="h-64"
      data={[
        { name: 'Domestic', value: 640, hue: 'accent' },
        { name: 'APAC', value: 360, hue: 'aqua' },
      ]}
      outerData={[
        { name: 'US East', value: 310, hue: 'accent' },
        { name: 'Europe', value: 200, hue: 'accent' },
        { name: 'Other regions', value: 130, hue: 'accent' },
        { name: 'Southeast Asia', value: 220, hue: 'aqua' },
        { name: 'US and Europe', value: 140, hue: 'aqua' },
      ]}
    />
  )
}
```

### Half circle

```tsx
import { PieChart } from '@/components/ui/pie-chart'

const data = [
  { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
  { name: 'Self-serve Pro', value: 280, color: 'var(--glaze-accent-500)' },
  { name: 'On-prem licenses', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API usage', value: 110, color: 'var(--glaze-n300)' },
]

export function Example() {
  return (
    <PieChart
      className="h-44"
      data={data}
      startAngle={180}
      endAngle={0}
      centerValue="1,120"
      centerLabel="Revenue (K)"
    />
  )
}
```

### Click to select

activeIndex enlarges the selected slice.

```tsx
import * as React from 'react'
import { PieChart } from '@/components/ui/pie-chart'

const data = [
  { name: 'Enterprise', value: 540, color: 'var(--glaze-accent-700)' },
  { name: 'Self-serve Pro', value: 280, color: 'var(--glaze-accent-500)' },
  { name: 'On-prem licenses', value: 190, color: 'var(--glaze-accent-300)' },
  { name: 'API usage', value: 110, color: 'var(--glaze-n300)' },
]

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
}
```

### Pattern fills and minimum slice

minAngle keeps tiny slices visible.

```tsx
import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      data={[
        { name: 'Domestic stores', value: 640, hue: 'accent', pattern: 'diagonal' },
        { name: 'Online', value: 420, hue: 'aqua', pattern: 'dots' },
        { name: 'Overseas stores', value: 160, hue: 'peach', pattern: 'crosshatch' },
        { name: 'Staff sales', value: 6, hue: 'coral' },
      ]}
      variant="pie"
      minAngle={6}
      showLegend
    />
  )
}
```

## When to Use & Alternatives

- Part-to-whole proportions across 2–6 categories (donut style with centered total recommended)

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | More than 6 categories or precise comparison of close values |
| [TreemapChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/treemap-chart.md) | Many categories or hierarchical part-to-whole proportions |
| [RadialChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radial-chart.md) | Completion percentage toward a single goal rather than a full category split |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### PieChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `PieChartItem[]` | — | Slices of the pie, one per item |
| `variant?` | `'donut' \| 'pie'` | `'donut'` | Donut or solid pie chart |
| `tone?` | `TileTone` | — | Tone of the card the chart sits on; picks matching axis, grid and text colors |
| `innerRadius?` | `number \| string` | — | Radius of the hole, in px or as a percentage |
| `outerRadius?` | `number \| string` | — | Radius of the pie, in px or as a percentage |
| `paddingAngle?` | `number` | — | Gap between slices in degrees |
| `cornerRadius?` | `number` | — | Corner radius of the slices in px |
| `outerData?` | `PieChartItem[]` | — | Items of a second, thinner ring around the main one, e.g. the breakdown of each slice |
| `labels?` | `'none' \| 'outside' \| 'inside'` | `'none'` | Text on the slices: name and share `outside` with a line, or the share `inside` |
| `startAngle?` | `number` | `90` | Where the first slice starts, in degrees; 90 is the top. Use 180 and 0 for a half circle |
| `endAngle?` | `number` | `-270` | Where the last slice ends, in degrees; -270 closes a full circle from the top |
| `minAngle?` | `number` | — | Smallest angle of a slice, so tiny values stay visible |
| `activeIndex?` | `number` | — | Index of a slice drawn larger than the rest |
| `onSliceClick?` | `(item: PieChartItem, index: number) => void` | — | Called with the item and its index when a slice is clicked |
| `centerValue?` | `React.ReactNode` | — | Main value in the donut center |
| `centerLabel?` | `React.ReactNode` | — | Caption below the center value |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `false` | Shows the legend |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats a value in the tooltip; receives the value and the item name |
| `animate?` | `boolean` | `true` | Animates the chart when it draws and updates |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. a custom ChartTooltip |

### Types

**`PieChartItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `value` | `number` | Yes | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `display` | `string` | No | — |
| `pattern` | `ChartPattern` | No | Draws the slice as a pattern, so slices differ without relying on color |
