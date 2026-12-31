# DotMatrixCard

> Dot Matrix (S6) — Label · 24-dot matrix · summary stat

- Install: `npx shadcn@latest add @glaze/dot-matrix-card`
- Import: `import { DotMatrixCard } from '@/components/cards/dot-matrix-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dot-matrix-card.json

## Usage

```tsx
import { DotMatrixCard } from '@/components/cards/dot-matrix-card'

export function Example() {
  return <DotMatrixCard tone="white" label="Containers up" subLabel="22 / 24 running" total={24} active={22} />
}
```

## Props

### DotMatrixCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Name of the metric |
| `subLabel?` | `string` | — | Short note opposite the label; omit to hide it |
| `active` | `number` | — | Number of filled dots |
| `total` | `number` | — | Number of dots |
| `tone?` | `TileTone` | `'lilac'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
