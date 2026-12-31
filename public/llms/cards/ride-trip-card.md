# RideTripCard

> Ride Trip (W61) — Status and arrival · car position · driver and plate · contact buttons

- Install: `npx shadcn@latest add @glaze/ride-trip-card`
- Import: `import { RideTripCard } from '@/components/cards/ride-trip-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ride-trip-card.json

## Usage

```tsx
import { RideTripCard } from '@/components/cards/ride-trip-card'

export function Example() {
  return (
    <RideTripCard
      status="Driver is on the way"
      etaMinutes={4}
      progress={62}
      driver={{ name: 'Marcus', initials: 'M', rating: 4.9, hue: 'sky' }}
      car="White Toyota Camry"
      plate="7KTD528"
    />
  )
}
```

## Props

### RideTripCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `string` | — | What the car is doing, such as `Driver on the way` |
| `etaMinutes` | `number` | — | Minutes until the next stop |
| `progress` | `number` | — | Share of the way covered, 0–100 |
| `driver` | `{ name: string; initials: string; rating: number; hue?: Hue }` | — | Driver shown with avatar, name and rating |
| `car` | `string` | — | Model and color, not shown in `s` |
| `plate` | `string` | — | License plate |
| `onCall?` | `() => void` | — | Called when the phone button is clicked |
| `onMessage?` | `() => void` | — | Called when the message button is clicked |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
