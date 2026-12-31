# StreakCard

> Daily Streak (S17) — Day count · 7-day completion dots

- Install: `npx shadcn@latest add @glaze/streak-card`
- Import: `import { StreakCard } from '@/components/cards/streak-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/streak-card.json

## Usage

```tsx
import { StreakCard } from '@/components/cards/streak-card'

export function Example() {
  return <StreakCard tone="peach" label="Reading streak" days={28} week={[true, true, true, true, true, true, false]} />
}
```

## Props

### StreakCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Name of the habit or activity |
| `days` | `number` | — | Length of the current streak in days |
| `week` | `boolean[]` | — | Whether each day was done, Monday to Sunday |
| `tone?` | `TileTone` | `'peach'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
