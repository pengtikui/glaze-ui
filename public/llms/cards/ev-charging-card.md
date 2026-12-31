# EvChargingCard

> EV Charging (W62) — Battery level and time left · target level · power, energy, and cost · stop button

- Install: `npx shadcn@latest add @glaze/ev-charging-card`
- Import: `import { EvChargingCard } from '@/components/cards/ev-charging-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ev-charging-card.json

## Usage

```tsx
import { EvChargingCard } from '@/components/cards/ev-charging-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <EvChargingCard
      tone="aqua"
      station="Longyang Road Supercharger · Stall 06"
      level={64}
      target={90}
      timeLeft="18 min left"
      stats={[
        { label: 'Power', value: '142 kW' },
        { label: 'Energy', value: '31.6 kWh' },
        { label: 'Rate', value: '$0.38 / kWh' },
        { label: 'Cost', value: '$12.01' },
      ]}
      onStop={() => toast({ title: 'Charging stopped', status: 'info' })}
    />
  )
}
```

## Props

### EvChargingCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `station` | `string` | — | Station and charger number |
| `level` | `number` | — | Battery level, 0–100 |
| `target?` | `number` | `100` | Level the charge stops at |
| `timeLeft` | `string` | — | Time left until the target |
| `stats` | `{ label: string; value: string }[]` | — | Values in the bottom row, such as power, energy and cost, the first two in `s` |
| `onStop?` | `() => void` | — | Called when the stop charging button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
