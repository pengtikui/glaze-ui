# FlightRouteCard

> Flight Route (W14) — Airport codes · dashed flight path · gate info

- Install: `npx shadcn@latest add @glaze/flight-route-card`
- Import: `import { FlightRouteCard } from '@/components/cards/flight-route-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/flight-route-card.json

## Usage

```tsx
import { FlightRouteCard } from '@/components/cards/flight-route-card'

export function Example() {
  return (
    <FlightRouteCard
      tone="sky-dark"
      flightNo="UA 1502"
      fromCode="JFK"
      fromCity="New York"
      toCode="ORD"
      toCity="Chicago"
      departTime="09:00"
      arriveTime="11:15"
      gate="A12"
    />
  )
}
```

## Props

### FlightRouteCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `flightNo` | `string` | — | Flight number |
| `fromCode` | `string` | — | Departure airport code, e.g. PEK |
| `fromCity` | `string` | — | Departure city |
| `toCode` | `string` | — | Arrival airport code |
| `toCity` | `string` | — | Arrival city |
| `departTime` | `string` | — | Formatted departure time |
| `arriveTime` | `string` | — | Formatted arrival time |
| `gate` | `string` | — | Boarding gate |
| `tone?` | `TileTone` | `'sky-dark'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
