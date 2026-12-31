# HotelStayCard

> Hotel Stay (W60) — Hotel and address · check-in and check-out · room type · directions and call

- Install: `npx shadcn@latest add @glaze/hotel-stay-card`
- Import: `import { HotelStayCard } from '@/components/cards/hotel-stay-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hotel-stay-card.json

## Usage

```tsx
import { HotelStayCard } from '@/components/cards/hotel-stay-card'

export function Example() {
  return (
    <HotelStayCard
      hotel="Bluestone Inn"
      address="58 Manjuelong Road, Hangzhou"
      room="Courtyard king · breakfast for 2 · 2 adults"
      checkIn={{ date: 'Fri, Oct 16', time: '14:00' }}
      checkOut={{ date: 'Sun, Oct 18', time: '12:00' }}
      nights={2}
    />
  )
}
```

## Props

### HotelStayCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hotel` | `string` | — | Hotel name |
| `address` | `string` | — | Street address of the hotel |
| `room` | `string` | — | Room type |
| `checkIn` | `HotelStayTime` | — | Arrival date and earliest check-in time |
| `checkOut` | `HotelStayTime` | — | Departure date and latest check-out time |
| `nights` | `number` | — | Number of nights |
| `onNavigate?` | `() => void` | — | Called when the directions button is clicked |
| `onCall?` | `() => void` | — | Called when the phone button is clicked |

### Types

**`HotelStayTime`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | `string` | Yes | Date such as `Fri, Jun 12` |
| `time` | `string` | Yes | Earliest check-in or latest check-out |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
