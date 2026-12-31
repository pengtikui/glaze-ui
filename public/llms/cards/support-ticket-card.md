# SupportTicketCard

> Support Ticket (W64) — Number and subject · priority · response deadline · customer · accept button

- Install: `npx shadcn@latest add @glaze/support-ticket-card`
- Import: `import { SupportTicketCard } from '@/components/cards/support-ticket-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/support-ticket-card.json

## Usage

```tsx
import { SupportTicketCard } from '@/components/cards/support-ticket-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SupportTicketCard
      ticketNo="#20418"
      subject="Exported statement is missing the last two days of September"
      customer={{ name: 'Nora Shen', initials: 'N', company: 'Spruce Logistics', hue: 'aqua' }}
      priority={{ label: 'High', hue: 'coral' }}
      minutesLeft={24}
      slaMinutes={60}
      onAccept={() => toast({ title: 'Assigned to you', status: 'normal' })}
    />
  )
}
```

## Props

### SupportTicketCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ticketNo` | `string` | — | Ticket number |
| `subject` | `string` | — | Subject line of the ticket |
| `customer` | `{ name: string; initials: string; company?: string; hue?: Hue }` | — | Customer who opened the ticket |
| `priority?` | `{ label: string; hue: Hue }` | — | Priority tag |
| `minutesLeft` | `number` | — | Minutes left in the response time agreed with the customer |
| `slaMinutes` | `number` | — | Full length of that response time in minutes |
| `assignee?` | `string` | — | Person handling the ticket; shows an accept button without it |
| `onAccept?` | `() => void` | — | Called when the accept button is clicked |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
