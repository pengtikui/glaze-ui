# BarTrendCard

> Bar Trend (T3) — Headline number · single or stacked vertical bar chart

- Install: `npx shadcn@latest add @glaze/bar-trend-card`
- Import: `import { BarTrendCard } from '@/components/cards/bar-trend-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bar-trend-card.json

## Usage

```tsx
import { BarTrendCard } from '@/components/cards/bar-trend-card'

export function Example() {
  return (
    <BarTrendCard
      tone="white"
      title="Tickets this week"
      totalValue="342"
      unit="tickets"
      xKey="day"
      stacked
      data={[
        { day: 'Mon', done: 42, doing: 18 },
        { day: 'Tue', done: 54, doing: 14 },
        { day: 'Wed', done: 48, doing: 22 },
        { day: 'Thu', done: 61, doing: 16 },
        { day: 'Fri', done: 52, doing: 15 },
      ]}
      series={[
        { dataKey: 'done', label: 'Resolved', hue: 'mint' },
        { dataKey: 'doing', label: 'Open', hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### BarTrendCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `totalValue` | `string \| number` | — | Headline summary number |
| `unit?` | `string` | — | Value unit |
| `data?` | `readonly object[]` | — | Structured multi-series data (stacked or grouped bars) |
| `xKey?` | `string` | `'label'` | X-axis field key (default `label`) |
| `series?` | `BarSeries[]` | — | Bar series definitions (falls back to the single `bars` series) |
| `stacked?` | `boolean` | `false` | Whether series are stacked |
| `bars?` | `BarTrendItem[]` | — | Shorthand single-series bars |

### Types

**`BarTrendItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Bar label |
| `value` | `number` | Yes | Value |
| `highlight` | `boolean` | No | Whether this bar is highlighted |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
