# CompareCard

> Two-Item Compare (S9) — Paired comparison bars · delta

- Install: `npx shadcn@latest add @glaze/compare-card`
- Import: `import { CompareCard } from '@/components/cards/compare-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/compare-card.json

## Usage

```tsx
import { CompareCard } from '@/components/cards/compare-card'

export function Example() {
  return (
    <CompareCard
      tone="rose"
      label="This week vs last"
      delta="+18%"
      primary={{ label: 'This week', value: 84, display: '84h' }}
      secondary={{ label: 'Last week', value: 71, display: '71h' }}
    />
  )
}
```

## Props

### CompareCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Heading of the comparison |
| `delta` | `string` | — | Formatted change shown at the right of the heading, e.g. +12% |
| `primary` | `{ label: string; value: number; display?: string }` | — | Highlighted bar; display replaces the formatted value |
| `secondary` | `{ label: string; value: number; display?: string }` | — | Muted bar to compare against; display replaces the formatted value |
| `tone?` | `TileTone` | `'mint'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
