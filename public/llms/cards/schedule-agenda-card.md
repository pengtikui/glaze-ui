# ScheduleAgendaCard

> Daily Agenda (T7) — Color markers · time slots · meeting locations

- Install: `npx shadcn@latest add @glaze/schedule-agenda-card`
- Import: `import { ScheduleAgendaCard } from '@/components/cards/schedule-agenda-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/schedule-agenda-card.json

## Usage

```tsx
import { ScheduleAgendaCard } from '@/components/cards/schedule-agenda-card'

export function Example() {
  return (
    <ScheduleAgendaCard
      tone="sky"
      dateLabel="Nov 27 · Agenda"
      events={[
        { time: '10:00', title: 'Biweekly product review', room: 'Room 3A', hue: 'periwinkle' },
        { time: '14:00', title: 'Homepage perf check', room: 'Zoom', hue: 'aqua' },
        { time: '16:30', title: 'Q4 goals review', room: 'Commons', hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### ScheduleAgendaCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dateLabel` | `string` | — | Heading naming the day |
| `events` | `{ time: string; title: string; room: string; hue: Hue }[]` | — | Events in display order, each with time, title, room and color |
| `tone?` | `TileTone` | `'sky'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
