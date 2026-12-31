# AreaTrendCard

> Area Trend (W1) — Single or stacked area chart · current value · legend

- Install: `npx shadcn@latest add @glaze/area-trend-card`
- Import: `import { AreaTrendCard } from '@/components/cards/area-trend-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/area-trend-card.json

## Usage

```tsx
import { AreaTrendCard } from '@/components/cards/area-trend-card'

export function Example() {
  return <AreaTrendCard tone="white" title="Throughput this week" summary="4.2k req/s · +18%" points={[18, 26, 22, 34, 30, 42, 39, 48]} axisLabels={['Mon', 'Wed', 'Fri', 'Sun']} />
}
```

## Props

### AreaTrendCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `summary?` | `string` | — | Current value or summary text on the right |
| `data?` | `readonly object[]` | — | Structured multi-series data (used with xKey and series) |
| `xKey?` | `string` | `'idx'` | Field of `data` read for the X axis |
| `series?` | `AreaSeries[]` | — | Area series definitions |
| `stacked?` | `boolean` | `false` | Whether series are stacked |
| `showLegend?` | `boolean` | — | Whether to show the legend (on by default for multiple series) |
| `points?` | `number[]` | — | Shorthand single-series values (used when data/series are not passed) |
| `axisLabels?` | `string[]` | — | Shorthand single-series x-axis ticks |
| `hue?` | `Hue` | `'accent'` | Shorthand single-series hue |

## Built from

- UI components: [area-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
