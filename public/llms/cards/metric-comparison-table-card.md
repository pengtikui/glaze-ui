# MetricComparisonTableCard

> Metric Comparison Table (F11) — Horizontal metric matrix · best-value highlights

- Install: `npx shadcn@latest add @glaze/metric-comparison-table-card`
- Import: `import { MetricComparisonTableCard } from '@/components/cards/metric-comparison-table-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/metric-comparison-table-card.json

## Usage

```tsx
import { MetricComparisonTableCard } from '@/components/cards/metric-comparison-table-card'

export function Example() {
  return (
    <MetricComparisonTableCard
      tone="white"
      title="Region comparison"
      columns={['Virginia', 'Oregon', 'Singapore']}
      rows={[
        { metric: 'P99 latency', values: ['12 ms', '16 ms', '34 ms'], bestIndex: 0 },
        { metric: 'Peak QPS', values: ['18,400', '16,900', '19,200'], bestIndex: 2 },
        { metric: 'Monthly uptime', values: ['99.99%', '99.97%', '99.98%'], bestIndex: 0 },
      ]}
    />
  )
}
```

## Props

### MetricComparisonTableCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `columns` | `string[]` | — | Headers of the compared columns, not counting the metric column |
| `rows` | `{ metric: string; values: string[]; bestIndex?: number }[]` | — | One row per metric; `bestIndex` highlights that entry of `values`, from 0 |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
