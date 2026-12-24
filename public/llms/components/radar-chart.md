# RadarChart

> Radar chart for comparing multi-dimensional series.

- Install: `npx shadcn@latest add @glaze/radar-chart`
- Import from: `@/components/ui/radar-chart`
- Exports: `RadarChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radar-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radar-chart-demo.json

## Usage

```tsx
import { RadarChart } from '@/components/ui/radar-chart'

const data = [
  { skill: 'Response time', current: 92, benchmark: 76 },
  { skill: 'Resolution', current: 96, benchmark: 70 },
  { skill: 'Satisfaction', current: 88, benchmark: 72 },
  { skill: 'Expertise', current: 94, benchmark: 78 },
  { skill: 'Communication', current: 90, benchmark: 80 },
  { skill: 'Compliance', current: 95, benchmark: 68 },
]

export function Example() {
  return (
    <RadarChart
      angleKey="skill"
      showLegend
      data={data}
      series={[
        { dataKey: 'current', label: 'This quarter' },
        { dataKey: 'benchmark', label: 'Last quarter' },
      ]}
    />
  )
}
```

## Examples

### Circular grid

```tsx
import { RadarChart } from '@/components/ui/radar-chart'

const data = [
  { skill: 'Response time', current: 92, benchmark: 76 },
  { skill: 'Resolution', current: 96, benchmark: 70 },
  { skill: 'Satisfaction', current: 88, benchmark: 72 },
  { skill: 'Expertise', current: 94, benchmark: 78 },
  { skill: 'Communication', current: 90, benchmark: 80 },
  { skill: 'Compliance', current: 95, benchmark: 68 },
]

export function Example() {
  return (
    <RadarChart
      angleKey="skill"
      gridType="circle"
      showRadiusAxis
      data={data}
      series={[{ dataKey: 'current', label: 'Overall score', fillOpacity: 0.28 }]}
    />
  )
}
```

### Dark background

```tsx
import { RadarChart } from '@/components/ui/radar-chart'

const data = [
  { skill: 'Response time', current: 92, benchmark: 76 },
  { skill: 'Resolution', current: 96, benchmark: 70 },
  { skill: 'Satisfaction', current: 88, benchmark: 72 },
  { skill: 'Expertise', current: 94, benchmark: 78 },
  { skill: 'Communication', current: 90, benchmark: 80 },
  { skill: 'Compliance', current: 95, benchmark: 68 },
]

export function Example() {
  return (
    <RadarChart
      tone="ink"
      angleKey="skill"
      showLegend
      data={data}
      series={[{ dataKey: 'current', label: 'This quarter' }]}
    />
  )
}
```

### Custom domain and formatting

Override the default [0, 100] scale with domain and format tooltip values with valueFormatter.

```tsx
import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      angleKey="metric"
      domain={[0, 5]}
      showRadiusAxis
      valueFormatter={(v) => `${v} / 5`}
      data={[
        { metric: 'Stability', score: 4.8 },
        { metric: 'Docs', score: 4.4 },
        { metric: 'Performance', score: 4.9 },
        { metric: 'Usability', score: 4.6 },
        { metric: 'Extensibility', score: 4.3 },
      ]}
      series={[{ dataKey: 'score', label: 'Product rating', strokeWidth: 2.5 }]}
    />
  )
}
```

### Outline only

```tsx
import { RadarChart } from '@/components/ui/radar-chart'

const data = [
  { skill: 'Response time', current: 92, benchmark: 76 },
  { skill: 'Resolution', current: 96, benchmark: 70 },
  { skill: 'Satisfaction', current: 88, benchmark: 72 },
  { skill: 'Expertise', current: 94, benchmark: 78 },
  { skill: 'Communication', current: 90, benchmark: 80 },
  { skill: 'Compliance', current: 95, benchmark: 68 },
]

export function Example() {
  return (
    <RadarChart
      data={data}
      angleKey="skill"
      showLegend
      series={[
        { dataKey: 'current', label: 'This month' },
        { dataKey: 'benchmark', label: 'Industry benchmark', fillOpacity: 0, dashed: true, color: 'var(--glaze-n500)' },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Multi-dimensional profiles or comparisons across 3–8 fixed dimensions (model benchmarks, skill profiles)

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | More than 8 dimensions or when exact per-dimension readings matter |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### RadarChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | Rows of the chart, one per spoke |
| `angleKey` | `string` | — | Field of each row that names the spoke |
| `series` | `RadarSeries[]` | — | Shapes to draw, one per field |
| `config?` | `ChartConfig` | — | Label, color and unit of each series, keyed by `dataKey` |
| `tone?` | `TileTone` | — | Tone of the card the chart sits on; picks matching axis, grid and text colors |
| `domain?` | `[number, number]` | `[0, 100]` | Range of the radius axis as `[min, max]` |
| `gridType?` | `'polygon' \| 'circle'` | `'polygon'` | Shape of the grid |
| `outerRadius?` | `number \| string` | `'74%'` | Radius of the chart, in px or as a percentage |
| `showGrid?` | `boolean` | `true` | Shows the grid lines |
| `showRadiusAxis?` | `boolean` | `false` | Shows the values along the radius axis |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `showLegend?` | `boolean` | `false` | Shows the legend |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | Formats a value in the tooltip; receives the value and the series name |
| `animate?` | `boolean` | `true` | Animates the chart when it draws and updates |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Types

**`RadarSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dataKey` | `string` | Yes | — |
| `label` | `string` | No | — |
| `color` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `unit` | `string` | No | — |
| `fillOpacity` | `number` | No | Pass 0 to draw the outline only |
| `strokeWidth` | `number` | No | — |
| `dashed` | `boolean` | No | — |
