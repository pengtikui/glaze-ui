# HeatmapCard

> Activity Heatmap (W7) — 7×24 intensity matrix grid

- Install: `npx shadcn@latest add @glaze/heatmap-card`
- Import: `import { HeatmapCard } from '@/components/cards/heatmap-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/heatmap-card.json

## Usage

```tsx
import { HeatmapCard } from '@/components/cards/heatmap-card'

const COMMITS_BY_HOUR = [
  [1, 0, 0, 0, 0, 1, 0, 1, 1, 3, 4, 3, 1, 1, 1, 2, 1, 1, 1, 3, 4, 3, 3, 1],
  [0, 1, 0, 0, 0, 0, 1, 1, 1, 3, 3, 4, 1, 1, 1, 1, 2, 1, 1, 3, 3, 4, 3, 1],
  [0, 0, 1, 0, 0, 0, 0, 2, 1, 3, 3, 3, 2, 1, 1, 1, 1, 2, 1, 3, 3, 3, 4, 1],
  [0, 0, 0, 1, 0, 0, 0, 1, 2, 3, 3, 3, 1, 2, 1, 1, 1, 1, 2, 3, 3, 3, 3, 2],
  [0, 0, 0, 0, 1, 0, 0, 1, 1, 4, 3, 3, 1, 1, 2, 1, 1, 1, 1, 4, 3, 3, 3, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 4, 2, 2, 2, 3, 2, 2, 2, 4, 4, 4, 4, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 4, 2, 2, 2, 2, 3, 2, 2, 4, 4, 4, 4, 0],
].flat()

export function Example() {
  return <HeatmapCard tone="white" title="Commits" matrix={COMMITS_BY_HOUR} />
}
```

## Props

### HeatmapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `matrix` | `number[]` | — | Intensity levels 0..4 for 7 days × 24 hours, row by row from Monday 00:00 |
| `axisLabels?` | `string[]` | `['00:00', '06:00', '12:00', '18:00', '23:00']` | Time labels under the grid, from left to right |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [heatmap-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/heatmap-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
