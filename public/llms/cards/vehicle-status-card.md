# VehicleStatusCard

> Vehicle Status (L58) — Top view with tire pressure · doors · range · lock

- Install: `npx shadcn@latest add @glaze/vehicle-status-card`
- Import: `import { VehicleStatusCard } from '@/components/cards/vehicle-status-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/vehicle-status-card.json

## Usage

```tsx
import { VehicleStatusCard } from '@/components/cards/vehicle-status-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <VehicleStatusCard
      name="Delivery van 7"
      plate="TRK 8820"
      range={286}
      level={64}
      tires={{ 'front-left': 2.5, 'front-right': 2.4, 'rear-left': 2.1, 'rear-right': 2.5 }}
      stats={[
        { label: 'Mileage', value: '42,618 km' },
        { label: 'Cabin', value: '24°' },
      ]}
      onLockedChange={(locked) => toast({ title: locked ? 'Locked' : 'Unlocked', status: 'normal' })}
    />
  )
}
```

## Props

### VehicleStatusCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Name of the car |
| `plate?` | `string` | — | License plate |
| `range` | `number` | — | Distance the car can still go, in km |
| `level` | `number` | — | Battery or fuel level, 0 to 100 |
| `tires` | `Record<VehicleCorner, number>` | — | Tire pressure per wheel, in bar |
| `tireRange?` | `[low: number, high: number]` | `[2.3, 2.7]` | Normal tire pressure; wheels outside it are marked |
| `openDoors?` | `VehicleCorner[]` | `[]` | Doors that stand open |
| `stats?` | `{ label: string; value: string }[]` | `[]` | Other readings, such as mileage and cabin temperature |
| `defaultLocked?` | `boolean` | `false` | Whether the car is locked at first |
| `onLockedChange?` | `(locked: boolean) => void` | — | Called with the new state when the lock button is clicked |

### Types

- `VehicleCorner` = `'front-left' \| 'front-right' \| 'rear-left' \| 'rear-right'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
