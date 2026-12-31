# UnitAvailabilityCard

> Unit Availability (T43) — Floors and units · for sale, reserved, sold · area and price

- Install: `npx shadcn@latest add @glaze/unit-availability-card`
- Import: `import { UnitAvailabilityCard } from '@/components/cards/unit-availability-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/unit-availability-card.json

## Usage

```tsx
import { UnitAvailabilityCard, type BuildingUnit } from '@/components/cards/unit-availability-card'

const AREAS = ['128 m²', '89 m²', '89 m²', '143 m²']
const PRICES = [512, 348, 352, 586]
const FLOORS = ['asar', 'sasa', 'ssra', 'srss', 'ssas', 'rsss', 'ssss']

export function Example() {
  return (
    <UnitAvailabilityCard
      building="Riverside, Tower 3"
      defaultUnit="1702"
      floors={FLOORS.map((row, i) => {
        const floor = 18 - i
        return {
          label: String(floor),
          units: [...row].map((letter, n): BuildingUnit => ({
            id: `${floor}0${n + 1}`,
            status: letter === 'a' ? 'available' : letter === 'r' ? 'reserved' : 'sold',
            area: AREAS[n],
            price: `$${PRICES[n] - i * 4}k`,
          })),
        }
      })}
    />
  )
}
```

## Props

### UnitAvailabilityCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `building` | `string` | — | Building name |
| `floors` | `BuildingFloor[]` | — | Floors from top to bottom |
| `defaultUnit?` | `string` | — | Id of the unit selected at first |
| `onUnitChange?` | `(unit: BuildingUnit) => void` | — | Called when a unit is picked |

### Types

**`BuildingFloor`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `units` | `BuildingUnit[]` | Yes |

**`BuildingUnit`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unit number, such as `1202` |
| `status` | `'available' \| 'reserved' \| 'sold'` | Yes | — |
| `area` | `string` | Yes | Floor area, such as `89 m²` |
| `price` | `string` | Yes | — |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
