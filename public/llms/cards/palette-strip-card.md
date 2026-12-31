# PaletteStripCard

> Color Palette (W77) — Five color strips · lock and shuffle · click to copy

- Install: `npx shadcn@latest add @glaze/palette-strip-card`
- Import: `import { PaletteStripCard } from '@/components/cards/palette-strip-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/palette-strip-card.json

## Usage

```tsx
import { PaletteStripCard } from '@/components/cards/palette-strip-card'

export function Example() {
  return <PaletteStripCard defaultColors={['#FCE8C8', '#F2C14E', '#E86A58', '#8557A8', '#173B45']} />
}
```

## Props

### PaletteStripCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'s' \| 'w' \| 't' \| 'l'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultColors` | `string[]` | — | Five or so hex colors shown at first |
| `onColorsChange?` | `(colors: string[]) => void` | — | Called with the new colors after shuffling |
| `onCopied?` | `(color: string) => void` | — | Called after a color has been copied |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/color`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
