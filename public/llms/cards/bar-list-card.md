# BarListCard

> Ranked Bar List (T1) — Total metric · ranked horizontal progress rows

- Install: `npx shadcn@latest add @glaze/bar-list-card`
- Import: `import { BarListCard } from '@/components/cards/bar-list-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bar-list-card.json

## Usage

```tsx
import { BarListCard } from '@/components/cards/bar-list-card'

export function Example() {
  return (
    <BarListCard
      tone="white"
      label="Container memory"
      bigValue="9.3"
      bigUnit="GB"
      subtitle="of 32 GB"
      items={[
        { label: 'Immich', value: '3.8 GB', percent: 78 },
        { label: 'Jellyfin', value: '2.6 GB', percent: 56 },
        { label: 'Postgres', value: '1.8 GB', percent: 40 },
        { label: 'Grafana', value: '1.1 GB', percent: 26 },
      ]}
    />
  )
}
```

## Props

### BarListCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Small caption at the top of the card |
| `bigValue` | `string \| number` | — | Headline figure |
| `bigUnit?` | `string` | — | Unit set smaller right after the figure, omit to hide |
| `subtitle` | `string` | — | Line under the headline figure |
| `items` | `BarListItem[]` | — | Labelled bars at the bottom, percent is the bar length from 0 to 100 |
| `tone?` | `TileTone` | `'lilac'` | Card background |

### Types

**`BarListItem`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `string` | Yes |
| `percent` | `number` | Yes |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
