# TruckLoadCard

> Truck Load (W75) — Plate and dock · pallet spaces · pallets per stop

- Install: `npx shadcn@latest add @glaze/truck-load-card`
- Import: `import { TruckLoadCard } from '@/components/cards/truck-load-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: industry
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/truck-load-card.json

## Usage

```tsx
import { TruckLoadCard } from '@/components/cards/truck-load-card'

export function Example() {
  return (
    <TruckLoadCard
      plate="TRK 8820"
      dock="Dock 3"
      departAt="18:30"
      capacity={24}
      stops={[
        { name: 'Newark', pallets: 8, hue: 'periwinkle' },
        { name: 'Trenton', pallets: 5, hue: 'peach' },
        { name: 'Camden', pallets: 6, hue: 'mint' },
      ]}
    />
  )
}
```

## Props

### TruckLoadCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `plate` | `string` | — | License plate |
| `dock` | `string` | — | Loading dock |
| `departAt` | `string` | — | Departure time |
| `capacity` | `number` | — | Pallets the truck can take, in two rows |
| `stops` | `TruckLoadStop[]` | — | Stops in loading order: the first one goes in deepest |

### Types

**`TruckLoadStop`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `pallets` | `number` | Yes |
| `hue` | `Hue` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
