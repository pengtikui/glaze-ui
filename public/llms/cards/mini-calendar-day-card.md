# MiniCalendarDayCard

> Today Date (S20) — Month pill · oversized day number · event count

- Install: `npx shadcn@latest add @glaze/mini-calendar-day-card`
- Import: `import { MiniCalendarDayCard } from '@/components/cards/mini-calendar-day-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/mini-calendar-day-card.json

## Usage

```tsx
import { MiniCalendarDayCard } from '@/components/cards/mini-calendar-day-card'

export function Example() {
  return <MiniCalendarDayCard tone="rose" month="Nov" day={27} weekday="Fri" eventsCount={4} />
}
```

## Props

### MiniCalendarDayCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `month` | `string` | — | Month text in the pill |
| `day` | `number` | — | Day of the month, shown large |
| `weekday` | `string` | — | Weekday text in the header |
| `eventsCount` | `number` | — | Number of events today |
| `tone?` | `TileTone` | `'rose'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
