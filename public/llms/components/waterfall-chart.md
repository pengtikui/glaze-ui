# WaterfallChart

> Waterfall bridge chart with cumulative totals colored by trend direction.

- Install: `npx shadcn@latest add @glaze/waterfall-chart`
- Import from: `@/components/ui/waterfall-chart`
- Exports: `WaterfallChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/waterfall-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/waterfall-chart-demo.json

## Usage

```tsx
import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      showYAxis
      data={[
        { label: 'Opening ARR', value: 420, isTotal: true },
        { label: 'New business', value: 145 },
        { label: 'Expansion', value: 68 },
        { label: 'Contraction', value: -34 },
        { label: 'Churn', value: -29 },
        { label: 'Closing ARR', isTotal: true },
      ]}
      valueFormatter={(v, kind) =>
        kind === 'total' ? `$${v}K` : `${v > 0 ? '+' : '-'}$${Math.abs(v)}K`
      }
    />
  )
}
```

## Examples

### Subtotals and custom total hue

Set isTotal: true on intermediate items to display running totals; use totalHue to customize total bar colors.

```tsx
import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      totalHue="sky"
      showYAxis
      data={[
        { label: 'Revenue', value: 860, isTotal: true },
        { label: 'Cloud costs', value: -240 },
        { label: 'Gross profit', isTotal: true, hue: 'accent' },
        { label: 'R&D', value: -210 },
        { label: 'SG&A', value: -140 },
        { label: 'Net income', isTotal: true },
      ]}
    />
  )
}
```

### Compact dark mode

Pair tone="ink" with showLegend={false} and showLabels={false} for a compact dark layout.

```tsx
import { WaterfallChart } from '@/components/ui/waterfall-chart'

export function Example() {
  return (
    <WaterfallChart
      tone="ink"
      showLegend={false}
      showLabels={false}
      showYAxis
      data={[
        { label: 'Start', value: 120, isTotal: true },
        { label: 'New', value: 54 },
        { label: 'Cancels', value: -19 },
        { label: 'End', isTotal: true },
      ]}
    />
  )
}
```

## When to Use & Alternatives

- Profit bridges, ARR movements, or budget breakdowns showing opening balance, positive/negative deltas, and closing total

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Independent categories without cumulative bridging |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### WaterfallChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly WaterfallItem[]` | — | Changes and totals in order, left to right |
| `totalHue?` | `Hue` | `'accent'` | Hue of total bars, defaults to the accent |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `showGrid?` | `boolean` | `true` | Shows the horizontal grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis labels |
| `showYAxis?` | `boolean` | `false` | Shows the Y axis labels |
| `showLegend?` | `boolean` | `true` | Shows the legend for increases, decreases and totals |
| `showLabels?` | `boolean` | `true` | Shows the amount above each bar |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `yTickFormatter?` | `(value: unknown) => string` | — | Formats the Y axis labels |
| `valueFormatter?` | `(value: number, kind?: 'up' \| 'down' \| 'total') => string` | — | Formats bar and tooltip amounts; receives the amount and its kind |
| `animate?` | `boolean` | `true` | Plays the entrance animation |

### Types

**`WaterfallItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `value` | `number` | No | Change amount; when isTotal is true, omit it (accumulated automatically) or pass it explicitly |
| `isTotal` | `boolean` | No | Marks a total bar (starts from 0) |
| `hue` | `Hue` | No | — |

**`WaterfallRow`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `range` | `[number, number]` | Yes |
| `start` | `number` | Yes |
| `end` | `number` | Yes |
| `raw` | `number` | Yes |
| `kind` | `'up' \| 'down' \| 'total'` | Yes |
| `fill` | `string` | Yes |
| `textColor` | `string` | Yes |
| `formatted` | `string` | Yes |
