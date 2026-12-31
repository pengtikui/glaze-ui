# ParkingCard

> Parking (S46) — Space and car park · time parked · fee · pay button

- Install: `npx shadcn@latest add @glaze/parking-card`
- Import: `import { ParkingCard } from '@/components/cards/parking-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/parking-card.json

## Usage

```tsx
import { ParkingCard } from '@/components/cards/parking-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ParkingCard
      place="Riverside Mall garage"
      spot="B2-117"
      elapsed="2h 18m"
      fee="$12"
      rate="$4 / hour"
      onPay={() => toast({ title: 'Paid. Leave within 15 minutes', status: 'normal' })}
    />
  )
}
```

## Props

### ParkingCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `place` | `string` | — | Car park name |
| `spot` | `string` | — | Space number, such as `B2-117` |
| `elapsed` | `string` | — | Time parked so far |
| `fee` | `string` | — | Amount due with its currency |
| `rate?` | `string` | — | Pricing rule |
| `onPay?` | `() => void` | — | Called when the pay button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
