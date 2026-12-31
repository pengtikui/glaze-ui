# UtilityTiersCard

> Utility Tiers (W84) — Usage this year · stepped price chart · left until next tier · cost

- Install: `npx shadcn@latest add @glaze/utility-tiers-card`
- Import: `import { UtilityTiersCard } from '@/components/cards/utility-tiers-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/utility-tiers-card.json

## Usage

```tsx
import { LightningIcon } from '@phosphor-icons/react'
import { UtilityTiersCard } from '@/components/cards/utility-tiers-card'

export function Example() {
  return (
    <UtilityTiersCard
      title="Electricity this year"
      icon={<LightningIcon size={16} weight="fill" />}
      used={3860}
      unit="kWh"
      tiers={[{ upTo: 3120, price: 0.62 }, { upTo: 4800, price: 0.68 }, { price: 0.98 }]}
    />
  )
}
```

## Props

### UtilityTiersCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | What is metered and for which period |
| `icon?` | `React.ReactNode` | — | Icon in front of the title |
| `used` | `number` | — | Amount used so far in the period |
| `unit` | `string` | — | Unit of the amounts |
| `tiers` | `UtilityTier[]` | — | Price tiers from cheapest to most expensive |
| `currency?` | `string` | `'$'` | Symbol placed before the prices |

### Types

**`UtilityTier`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `upTo` | `number` | No | Last unit charged at this price; leave out for the top tier |
| `price` | `number` | Yes | Price per unit |

## Built from

- UI components: [area-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `cn`
