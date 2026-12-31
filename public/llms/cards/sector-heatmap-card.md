# SectorHeatmapCard

> Sector Heatmap (W37) — Trend legend bar · sector grid tiles · name and percentage change

- Install: `npx shadcn@latest add @glaze/sector-heatmap-card`
- Import: `import { SectorHeatmapCard } from '@/components/cards/sector-heatmap-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sector-heatmap-card.json

## Usage

```tsx
import { SectorHeatmapCard } from '@/components/cards/sector-heatmap-card'

export function Example() {
  return (
    <SectorHeatmapCard
      tone="white"
      title="Sectors"
      sectors={[
        { name: 'Semis', changePct: 3.42, weight: 2 },
        { name: 'Consumer', changePct: 1.86, weight: 2 },
        { name: 'EVs', changePct: -2.18 },
        { name: 'Banks', changePct: 0.42 },
        { name: 'AI', changePct: 2.65 },
        { name: 'Biotech', changePct: -0.87 },
        { name: 'Brokers', changePct: 1.24 },
        { name: 'Coal', changePct: -1.52 },
        { name: 'Real estate', changePct: -3.05 },
        { name: 'Defense', changePct: 0.76 },
      ]}
    />
  )
}
```

## Props

### SectorHeatmapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `sectors` | `SectorHeatmapItem[]` | — | Cells flow into a 6-column grid; 12 column units (two rows) fit the default height. |
| `maxPct?` | `number` | `3` | |changePct| at which the cell colour is fully saturated. |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`SectorHeatmapItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `changePct` | `number` | Yes | Change in percent, signed (e.g. `2.36` → `+2.36%`). |
| `weight` | `number` | No | Relative size; `2` or more makes the cell span two columns. |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
