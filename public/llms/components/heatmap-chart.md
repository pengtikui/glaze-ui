# HeatmapChart

> 2D grid density and activity heatmap with cell tooltips.

- Install: `npx shadcn@latest add @glaze/heatmap-chart`
- Import from: `@/components/ui/heatmap-chart`
- Exports: `HeatmapChart`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/chart`, `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`, `@glaze/tooltip`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/heatmap-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/heatmap-chart-demo.json

## Usage

```tsx
import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  return (
    <HeatmapChart
      rows={5}
      columns={14}
      rowLabels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
      axisLabels={['08:00', '12:00', '16:00', '20:00']}
      showLegend
      values={[1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0]}
    />
  )
}
```

## Examples

### Auto-binned continuous values and custom tooltip

Omit hue for the built-in multi-hue scale; continuous values are automatically binned into 4 levels, with cellTooltip for custom hover content.

```tsx
import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  const regions = ['US East', 'US West', 'Europe', 'APAC']
  return (
    <HeatmapChart
      rows={4}
      columns={12}
      rowLabels={regions}
      axisLabels={['00:00', '06:00', '12:00', '18:00']}
      showLegend
      cellTooltip={({ row, col, value }) => `${regions[row]} · ${col * 2}:00 · ${value} req/s`}
      values={[80, 120, 260, 480, 620, 810, 920, 740, 560, 410, 220, 110]}
    />
  )
}
```

### Dark background

```tsx
import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  return (
    <HeatmapChart
      rows={4}
      columns={12}
      tone="ink"
      rowLabels={['Mon', 'Tue', 'Wed', 'Thu']}
      showLegend
      values={[0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 0]}
    />
  )
}
```

## When to Use & Alternatives

- Activity calendars, time-slot load matrices, or correlation matrices highlighting peaks and troughs by color intensity

| Alternative | When to Choose It Instead |
| --- | --- |
| [ScatterChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scatter-chart.md) | Continuous numeric X/Y coordinates instead of discrete cells |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Comparing a single dimension of categories |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move between cells and read their values |
| `Home / End` | Move to the first or last cell |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### HeatmapChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `values` | `readonly number[]` | — | Flattened intensity array (length = rows * cols), values 0..4 or any positive number |
| `rows?` | `number` | `7` | Number of rows |
| `columns?` | `number` | `24` | Number of columns |
| `rowLabels?` | `readonly string[]` | — | Row labels (shown on the left, e.g. Mon..Sun) |
| `axisLabels?` | `readonly string[]` | — | Column tick labels (shown at the bottom, e.g. 00:00..23:00) |
| `hue?` | `Hue` | — | Single hue; uses DATAVIZ_PALETTES.heatmapLevels when omitted |
| `tone?` | `TileTone` | — | Card theme the colors follow |
| `showLegend?` | `boolean` | `false` | Shows the less/more legend in the top-right corner |
| `cellTooltip?` | `(cell: { row: number; col: number; value: number; level: number }) => React.ReactNode` | — | Custom cell hover tooltip |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-level` | Cell intensity level (0..4) |
