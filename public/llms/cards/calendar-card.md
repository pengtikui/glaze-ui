# CalendarCard

> Calendar (L4) — Month switcher · event dots · date selection

- Install: `npx shadcn@latest add @glaze/calendar-card`
- Import: `import { CalendarCard } from '@/components/cards/calendar-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/calendar-card.json

## Usage

```tsx
import { CalendarCard } from '@/components/cards/calendar-card'

export function Example() {
  return <CalendarCard tone="lilac" defaultYear={2026} defaultMonth={11} todayDay={27} eventDays={[4, 11, 18, 20, 27]} />
}
```

## Props

### CalendarCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Schedule'` | Card title |
| `defaultYear?` | `number` | — | Year of the month shown at first; the current year when omitted |
| `defaultMonth?` | `number` | — | Month shown at first (1–12); the current month when omitted |
| `todayDay?` | `number` | — | Day of that month selected at first; nothing is selected when omitted |
| `eventDays?` | `number[]` | — | Days of the month marked with an event dot |
| `onSelectDate?` | `(year: number, month: number, day: number) => void` | — | Called when a date is selected |

## Built from

- UI components: [calendar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/calendar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
