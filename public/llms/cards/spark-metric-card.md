# SparkMetricCard

> Sparkline Metric (S5) — KPI · delta pill · area, bar, or line sparkline

- Install: `npx shadcn@latest add @glaze/spark-metric-card`
- Import: `import { SparkMetricCard } from '@/components/cards/spark-metric-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/spark-metric-card.json

## Usage

```tsx
import { SparkMetricCard } from '@/components/cards/spark-metric-card'

export function Example() {
  return (
    <SparkMetricCard
      tone="sky"
      label="Active sessions today"
      value="18.4"
      unit="k"
      delta="+14.2%"
      points={[24, 32, 29, 44, 52, 48, 66, 74]}
    />
  )
}
```

## Props

### SparkMetricCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Metric name |
| `value` | `string \| number` | — | Main value |
| `unit?` | `string` | — | Value unit |
| `points` | `number[]` | — | Trend series (for the area, line or mini bar sparkline) |
| `variant?` | `'area' \| 'bar' \| 'line'` | `'area'` | Sparkline style: area / bar (mini bars) / line |
| `delta?` | `string` | — | Period-over-period or change tag, e.g. +12.4% |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of the change tag |
| `hue?` | `Hue` | — | Sparkline accent hue (defaults to the card accent) |

## Built from

- UI components: [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
