# SparkChart

> Axis-free sparkline chart designed to sit inside cards.

- Install: `npx shadcn@latest add @glaze/spark-chart`
- Import from: `@/components/ui/spark-chart`
- Exports: `SparkChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/spark-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/spark-chart-demo.json

## Usage

```tsx
import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <SparkChart data={[24, 32, 29, 44, 52, 66]} variant="area" className="h-12" />
      <SparkChart data={[18, 22, 19, 30, 28, 42]} variant="line" className="h-12" />
      <SparkChart data={[12, 28, 19, 36, 24, 44]} variant="bar" className="h-12" />
    </div>
  )
}
```

## Examples

### Inside metric tiles

```tsx
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <span className="text-xs opacity-75">Requests/s</span>
      <span className="font-glaze-display text-2xl font-semibold">48.2k</span>
      <SparkChart data={[22, 31, 28, 39, 35, 48]} variant="bar" className="h-9.5" unit="k/s" />
    </Tile>
  )
}
```

### Last-point highlight

highlightLast is enabled by default; pass false to disable it.

```tsx
import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast className="h-12" />
      <SparkChart data={[14, 22, 18, 29, 25, 42]} variant="bar" highlightLast={false} className="h-12" />
    </div>
  )
}
```

### Labeled points, custom format, and static mode

Pass { label, value } objects to show date labels on hover; set showTooltip={false} for static inline table trends.

```tsx
import { SparkChart } from '@/components/ui/spark-chart'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <SparkChart
        data={[
          { label: 'Mon', value: 124 },
          { label: 'Tue', value: 168 },
          { label: 'Wed', value: 248 },
        ]}
        variant="area"
       
        label="Orders"
        valueFormatter={(v) => `${v} orders`}
        className="h-14"
      />
      <SparkChart data={[18, 24, 21, 29, 34]} variant="line" showTooltip={false} className="h-8 w-28" />
    </div>
  )
}
```

## When to Use & Alternatives

- Minimal axis-free trend sparkline inside metric cards, table rows, or lists

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | Axis ticks, legends, and interactive point tooltips |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### SparkChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children' \| 'color'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `SparkChartDataItem[]` | — | Values from oldest to newest, as numbers or labeled points |
| `variant?` | `'line' \| 'area' \| 'bar'` | `'line'` | Chart type |
| `color?` | `string` | — | Main color; takes precedence over hue |
| `hue?` | `Hue` | — | Color of the line or bars when color is not set |
| `mutedColor?` | `string` | — | Color of bars other than the last in a bar sparkline |
| `highlightLast?` | `boolean` | `true` | Draws only the last bar in the main color, for the bar variant |
| `curve?` | `'monotone' \| 'natural' \| 'linear'` | `'monotone'` | Line interpolation of the line and area variants |
| `strokeWidth?` | `number` | `2.4` | Line width in px |
| `label?` | `string` | `'Value'` | Name of the series in the tooltip |
| `unit?` | `string` | — | Unit after the value in the tooltip |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `zeroBaseline?` | `boolean` | `false` | Start the value axis at 0 instead of fitting it to the data; bars always start at 0 |
| `valueFormatter?` | `(value: number \| string) => React.ReactNode` | — | Formats the value in the tooltip |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `animate?` | `boolean` | `true` | Plays the entrance animation |

### Types

- `SparkChartDataItem` = `number \| { label?: string; value: number }`
