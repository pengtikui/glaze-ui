# SeatMapCard

> Seat Map (L39) — Show and time · seat map · selected seats · confirm with price

- Install: `npx shadcn@latest add @glaze/seat-map-card`
- Import: `import { SeatMapCard } from '@/components/cards/seat-map-card'`
- Size: `l` — 2 × 2 in the 4-column `<Grid>`, min height 416px
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/seat-map-card.json

## Usage

```tsx
import { SeatMapCard } from '@/components/cards/seat-map-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SeatMapCard
      title="The Long Voyage"
      subtitle="Today 19:40 · Screen 3"
      rows={7}
      blocks={[2, 6, 2]}
      price={48}
      taken={['1-4', '1-5', '3-3', '3-4', '4-5', '4-6', '4-7', '5-1', '5-2', '5-8', '6-4', '6-5', '7-9', '7-10']}
      defaultSelected={['5-5', '5-6']}
      onConfirm={(seats) => toast({ title: `Holding ${seats.length} seats`, status: 'normal' })}
    />
  )
}
```

## Props

### SeatMapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Show or film name |
| `subtitle?` | `string` | — | Time and hall |
| `rows` | `number` | — | Number of rows |
| `blocks` | `number[]` | — | Seats per row, split into blocks by the aisles, such as `[2, 6, 2]` |
| `taken?` | `string[]` | `[]` | Seats already sold, as `row-seat` counted from 1 |
| `maxSeats?` | `number` | `4` | Most seats one order can hold |
| `price` | `number` | — | Price per seat |
| `currency?` | `string` | `'$'` | Currency sign shown before the total |
| `defaultSelected?` | `string[]` | `[]` | Seats selected at first, as `row-seat` counted from 1 |
| `onConfirm?` | `(seats: string[]) => void` | — | Called with the selected seats when the confirm button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
