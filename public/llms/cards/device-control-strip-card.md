# DeviceControlStripCard

> Device Switches (W20) — 3 toggleable smart device switches

- Install: `npx shadcn@latest add @glaze/device-control-strip-card`
- Import: `import { DeviceControlStripCard } from '@/components/cards/device-control-strip-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/device-control-strip-card.json

## Usage

```tsx
import { DeviceControlStripCard } from '@/components/cards/device-control-strip-card'

export function Example() {
  return (
    <DeviceControlStripCard
      tone="white"
      title="Office devices"
      devices={[
        { id: '1', label: 'Monitor light', description: '4500K', hue: 'peach', defaultChecked: true },
        { id: '2', label: 'Air purifier', description: 'Quiet', hue: 'mint', defaultChecked: true },
        { id: '3', label: 'Speakers', description: 'Bluetooth standby', hue: 'periwinkle', defaultChecked: false },
      ]}
    />
  )
}
```

## Props

### DeviceControlStripCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `devices` | `DeviceControlItem[]` | — | Smart device switches (shows up to 3) |
| `onCheckedChange?` | `(id: string, checked: boolean) => void` | — | Called when a device switch changes |

### Types

**`DeviceControlItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique device ID |
| `label` | `string` | Yes | Device name |
| `description` | `string` | No | Caption when on, e.g. `Warm 2700K` |
| `offLabel` | `string` | No | Caption when off (defaults to "Off" in Chinese) |
| `hue` | `Hue` | Yes | Switch hue |
| `defaultChecked` | `boolean` | Yes | Whether it is on by default |

## Built from

- UI components: [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
