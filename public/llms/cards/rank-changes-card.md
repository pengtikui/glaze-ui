# RankChangesCard

> Rank Changes (L59) — Rank per period as lines · highlight one series

- Install: `npx shadcn@latest add @glaze/rank-changes-card`
- Import: `import { RankChangesCard } from '@/components/cards/rank-changes-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/rank-changes-card.json

## Usage

```tsx
import { RankChangesCard } from '@/components/cards/rank-changes-card'

export function Example() {
  return (
    <RankChangesCard
      title="Stores by sales"
      periods={['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']}
      series={[
        { name: 'Jing’an', ranks: [1, 1, 2, 2, 3, 3] },
        { name: 'Xuhui', ranks: [2, 3, 1, 1, 1, 2] },
        { name: 'Hongqiao', ranks: [6, 5, 5, 3, 2, 1] },
        { name: 'Wujiaochang', ranks: [3, 2, 3, 4, 4, 5] },
        { name: 'Lujiazui', ranks: [4, 4, 4, 5, 6, 6] },
        { name: 'Qibao', ranks: [5, 6, 6, 6, 5, 4] },
      ]}
    />
  )
}
```

## Props

### RankChangesCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `periods` | `string[]` | — | Column heads, oldest first |
| `series` | `RankSeries[]` | — | What is ranked, with one rank per period |
| `defaultSeries?` | `string` | — | Name of the series highlighted at first; the biggest climber by default |
| `onSeriesChange?` | `(name: string) => void` | — | Called with the name when another series is picked |

### Types

**`RankSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `ranks` | `number[]` | Yes | Rank per period, 1 is the top |

## Built from

- UI components: [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
