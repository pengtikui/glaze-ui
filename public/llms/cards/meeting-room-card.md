# MeetingRoomCard

> Meeting Room (W65) — Room and capacity · current status · bookings of the day · book button

- Install: `npx shadcn@latest add @glaze/meeting-room-card`
- Import: `import { MeetingRoomCard } from '@/components/cards/meeting-room-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/meeting-room-card.json

## Usage

```tsx
import { MeetingRoomCard } from '@/components/cards/meeting-room-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <MeetingRoomCard
      room="River View"
      location="Floor 18"
      capacity={12}
      now={13.4}
      bookings={[
        { start: 9.5, end: 11, title: 'Weekly sync' },
        { start: 11.5, end: 12.5, title: 'Candidate interview' },
        { start: 14.5, end: 16, title: 'Budget review' },
        { start: 17, end: 18, title: 'Client demo' },
      ]}
      onBook={() => toast({ title: 'Booked 13:30–14:30', status: 'normal' })}
    />
  )
}
```

## Props

### MeetingRoomCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `room` | `string` | — | Room name |
| `location` | `string` | — | Floor or building |
| `capacity` | `number` | — | Number of seats |
| `bookings` | `MeetingRoomBooking[]` | — | Bookings of the day |
| `now` | `number` | — | Current time in hours, such as `13.5` for 13:30 |
| `hours?` | `[start: number, end: number]` | `[8, 20]` | Opening hours shown on the timeline |
| `onBook?` | `() => void` | — | Called when the book button is pressed |

### Types

**`MeetingRoomBooking`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `start` | `number` | Yes | Start in hours, such as `9.5` for 9:30 |
| `end` | `number` | Yes | — |
| `title` | `string` | Yes | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
