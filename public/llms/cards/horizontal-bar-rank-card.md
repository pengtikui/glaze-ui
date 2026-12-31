# HorizontalBarRankCard

> Horizontal Bar Rank (W24) — Rounded horizontal bar chart · hover tooltips

- Install: `npx shadcn@latest add @glaze/horizontal-bar-rank-card`
- Import: `import { HorizontalBarRankCard } from '@/components/cards/horizontal-bar-rank-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/horizontal-bar-rank-card.json

## Usage

```tsx
import { HorizontalBarRankCard } from '@/components/cards/horizontal-bar-rank-card'

export function Example() {
  return (
    <HorizontalBarRankCard
      tone="white"
      title="Calls by module"
      subtitle="In thousands"
      categoryKey="name"
      valueKey="calls"
      valueLabel="Calls"
      unit="K"
      hue="sky"
      data={[
        { name: 'Auth', calls: 148 },
        { name: 'Push', calls: 116 },
        { name: 'File storage', calls: 92 },
        { name: 'Search', calls: 74 },
      ]}
    />
  )
}
```

## Props

### HorizontalBarRankCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle on the right |
| `data` | `readonly object[]` | — | Ranking data |
| `categoryKey` | `string` | — | Category field key |
| `valueKey` | `string` | — | Value field key |
| `valueLabel?` | `string` | `'Value'` | Value display name |
| `unit?` | `string` | — | Value unit |
| `hue?` | `Hue` | `'accent'` | Bar hue |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
