# ObjectDetailCard

> Object Details (W5) — Icon · title · key-value attributes

- Install: `npx shadcn@latest add @glaze/object-detail-card`
- Import: `import { ObjectDetailCard } from '@/components/cards/object-detail-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/object-detail-card.json

## Usage

```tsx
import { HardDrivesIcon } from '@phosphor-icons/react'
import { ObjectDetailCard } from '@/components/cards/object-detail-card'

export function Example() {
  return (
    <ObjectDetailCard
      tone="white"
      name="DS920+ Primary"
      subtitle="10.10.10.20 · DSM 7.2"
      status="normal"
      icon={<HardDrivesIcon size={20} weight="duotone" />}
      iconHue="sky"
      fields={[
        { label: 'Array', value: 'RAID 5' },
        { label: 'Uptime', value: '48 days' },
        { label: 'Temp', value: '38°C' },
        { label: 'Capacity', value: '12.4 / 16 TB' },
      ]}
    />
  )
}
```

## Props

### ObjectDetailCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Name of the object |
| `subtitle` | `string` | — | Line under the name |
| `status` | `Status` | — | Status color of the pill |
| `statusLabel?` | `string` | — | Text of the status pill; the default label of the status without it |
| `icon?` | `React.ReactNode` | — | Icon before the name; a cube without it |
| `iconHue?` | `Hue` | `'aqua'` | Color of the icon background |
| `fields` | `{ label: string; value: string }[]` | — | Label and value pairs laid out in a grid, the first two in `s` |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
