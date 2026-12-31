# EventTicketCard

> Event Ticket (T23) — Event and venue · date and seat · entry QR code

- Install: `npx shadcn@latest add @glaze/event-ticket-card`
- Import: `import { EventTicketCard } from '@/components/cards/event-ticket-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/event-ticket-card.json

## Usage

```tsx
import { EventTicketCard } from '@/components/cards/event-ticket-card'

export function Example() {
  return (
    <EventTicketCard
      title="Autumn concert"
      venue="Lincoln Center, New York"
      details={[
        { label: 'Date', value: 'Nov 28' },
        { label: 'Doors', value: '19:00' },
        { label: 'Seat', value: 'Row 6, 12' },
      ]}
      ticketNo="NY-2811-0612"
    />
  )
}
```

## Props

### EventTicketCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Event name |
| `venue` | `string` | — | Venue |
| `details` | `{ label: string; value: string }[]` | — | Label and value pairs, such as date, time and seat |
| `ticketNo` | `string` | — | Ticket number printed under the code |
| `codeValue?` | `string` | `ticketNo` | Text or link in the QR code; the ticket number by default |

## Built from

- UI components: [qr-code](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/qr-code.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
