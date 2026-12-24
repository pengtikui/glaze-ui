# LifeEventRegistrationBlock

> Event Registration — Event details, agenda, and tickets.

- Choose quantities by ticket type with a total
- Low-stock and sold-out states
- Add to calendar after registering

- Install: `npx shadcn@latest add @glaze/life-event-registration-block`
- Import: `import { LifeEventRegistrationBlock } from '@/components/blocks/life-event-registration-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-event-registration-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-event-registration-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeEventRegistrationBlock } from '@/components/blocks/life-event-registration-block'

export function Example() {
  return <LifeEventRegistrationBlock />
}
```

## Props

### LifeEventRegistrationBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Rebuilding the City'` | Event name |
| `date?` | `string` | `'Sunday, October 25, 2:00–5:30 PM'` | Formatted date and time |
| `location?` | `string` | `'Warehouse 3, Riverside, Brooklyn'` | Venue and city |
| `icon?` | `React.ReactNode` | `<MicVocalIcon />` | Kubai icon drawn in the banner |
| `agenda?` | `EventAgendaItem[]` | `DEFAULT_AGENDA` | Sessions of the event in order; each needs its own time |
| `tickets?` | `EventTicketType[]` | `DEFAULT_TICKETS` | Ticket types on sale; the first one starts with a quantity of 1 |
| `attendees?` | `{ name: string; hue: Hue }[]` | `DEFAULT_ATTENDEES` | People who are going |
| `attendeeCount?` | `number` | `158` | Number of people registered, shown next to the avatars |
| `currency?` | `string` | `'$'` | Currency symbol before every price |
| `freeLabel?` | `string` | `'Free'` | Text shown instead of the price of a free ticket |
| `onRegister?` | `(quantities: Record<string, number>, total: number) => void` | — | Called with the quantity per ticket id and the total price when registering |
| `onAddToCalendar?` | `() => void` | — | Called when the calendar button is pressed after registering |

### Types

**`EventAgendaItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | Formatted start time |
| `title` | `string` | Yes | Session name |
| `speaker` | `string` | No | Speaker or host |

**`EventTicketType`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ticket type id, the key in the quantities passed to onRegister |
| `name` | `string` | Yes | Ticket name |
| `price` | `number` | Yes | Price of one ticket; 0 shows freeLabel |
| `remaining` | `number` | Yes | Tickets left |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
