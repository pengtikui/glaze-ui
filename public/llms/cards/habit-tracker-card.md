# HabitTrackerCard

> Habit Tracker (T10) — Multiple habits × 7-day pill completion grid

- Install: `npx shadcn@latest add @glaze/habit-tracker-card`
- Import: `import { HabitTrackerCard } from '@/components/cards/habit-tracker-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/habit-tracker-card.json

## Usage

```tsx
import { HabitTrackerCard } from '@/components/cards/habit-tracker-card'

export function Example() {
  return (
    <HabitTrackerCard
      tone="mint"
      title="Habits"
      habits={[
        { name: 'Morning reading', hue: 'mint', days: [true, true, true, true, true, false, false] },
        { name: 'Drink water', hue: 'sky', days: [true, true, true, true, false, false, false] },
        { name: 'Evening stretch', hue: 'peach', days: [true, false, true, true, true, false, false] },
      ]}
    />
  )
}
```

## Props

### HabitTrackerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `habits` | `{ name: string; hue: Hue; days: boolean[] }[]` | — | Habits with one done flag per day of the week, up to 7 |
| `tone?` | `TileTone` | `'mint'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
