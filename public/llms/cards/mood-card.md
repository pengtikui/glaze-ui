# MoodCard

> Mood (S51) — Face · mood slider · color that follows the mood

- Install: `npx shadcn@latest add @glaze/mood-card`
- Import: `import { MoodCard } from '@/components/cards/mood-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/mood-card.json

## Usage

```tsx
import { MoodCard } from '@/components/cards/mood-card'

export function Example() {
  return <MoodCard defaultValue={72} />
}
```

## Props

### MoodCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'s' \| 'w'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue?` | `number` | `50` | Mood at first, from 0 (awful) to 100 (great) |
| `onValueChange?` | `(value: number) => void` | — | Called while the slider moves |

## Built from

- UI components: [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
