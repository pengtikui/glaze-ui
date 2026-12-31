# LatencyHistogramCard

> Latency Histogram (W85) — Latency histogram · P50, P95 and P99 markers

- Install: `npx shadcn@latest add @glaze/latency-histogram-card`
- Import: `import { LatencyHistogramCard } from '@/components/cards/latency-histogram-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/latency-histogram-card.json

## Usage

```tsx
import { LatencyHistogramCard } from '@/components/cards/latency-histogram-card'

export function Example() {
  return (
    <LatencyHistogramCard
      title="Checkout API"
      bucketSize={20}
      counts={[40, 320, 1180, 2460, 3120, 2740, 2010, 1420, 980, 690, 470, 350, 260, 190, 150, 120, 90, 80, 60, 50, 60, 40, 30, 30, 20, 20, 10, 20, 10, 10]}
      percentiles={[
        { label: 'P50', value: 104 },
        { label: 'P95', value: 268 },
        { label: 'P99', value: 412 },
      ]}
    />
  )
}
```

## Props

### LatencyHistogramCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | What is measured |
| `counts` | `number[]` | — | Number of requests per bucket; all buckets are equally wide |
| `bucketSize` | `number` | — | Width of one bucket |
| `unit?` | `string` | `'ms'` | Unit of the values |
| `percentiles` | `{ label: string; value: number }[]` | — | Percentiles marked on the chart, from low to high |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
