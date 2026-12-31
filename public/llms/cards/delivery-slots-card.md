# DeliverySlotsCard

> Delivery Slots (T46) — Days · time slots and fees · full slots · confirm

- Install: `npx shadcn@latest add @glaze/delivery-slots-card`
- Import: `import { DeliverySlotsCard } from '@/components/cards/delivery-slots-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/delivery-slots-card.json

## Usage

```tsx
import { DeliverySlotsCard } from '@/components/cards/delivery-slots-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <DeliverySlotsCard
      days={[
        {
          label: 'Today',
          date: '14',
          slots: [
            { time: '10:00–12:00', fee: 8, full: true },
            { time: '14:00–16:00', fee: 12 },
            { time: '16:00–18:00', fee: 8 },
            { time: '18:00–20:00', fee: 15 },
          ],
        },
        {
          label: 'Thu',
          date: '15',
          slots: [
            { time: '08:00–10:00', fee: 5 },
            { time: '10:00–12:00', fee: 0 },
            { time: '14:00–16:00', fee: 0 },
            { time: '18:00–20:00', fee: 8, full: true },
          ],
        },
        {
          label: 'Fri',
          date: '16',
          slots: [
            { time: '08:00–10:00', fee: 0 },
            { time: '10:00–12:00', fee: 0 },
            { time: '16:00–18:00', fee: 0 },
            { time: '18:00–20:00', fee: 8 },
          ],
        },
      ]}
      onConfirm={(day, slot) => toast({ title: `Arrives ${day.label} ${slot.time}`, status: 'normal' })}
    />
  )
}
```

## Props

### DeliverySlotsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Delivery time'` | Heading of the card |
| `days` | `DeliveryDay[]` | — | Days that can be picked, with their time slots |
| `currency?` | `string` | `'$'` | Symbol placed before the fees |
| `onConfirm?` | `(day: DeliveryDay, slot: DeliverySlot) => void` | — | Called with the day and slot when the choice is confirmed |

### Types

**`DeliveryDay`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Weekday, or a word such as today |
| `date` | `string` | Yes | — |
| `slots` | `DeliverySlot[]` | Yes | — |

**`DeliverySlot`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | — |
| `fee` | `number` | Yes | Delivery fee; 0 is free |
| `full` | `boolean` | No | No room left |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [radio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio.md), [radio-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
