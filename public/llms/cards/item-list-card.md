# ItemListCard

> Item List (L3) — Icons · titles · status pill rows

- Install: `npx shadcn@latest add @glaze/item-list-card`
- Import: `import { ItemListCard } from '@/components/cards/item-list-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/item-list-card.json

## Usage

```tsx
import { BroadcastIcon, CpuIcon, HardDrivesIcon, PulseIcon } from '@phosphor-icons/react'
import { ItemListCard } from '@/components/cards/item-list-card'

export function Example() {
  return (
    <ItemListCard
      tone="white"
      title="Core services"
      summary="4 services"
      rows={[
        { mark: <BroadcastIcon size={16} />, hue: 'sky', name: 'API gateway', subtitle: '12 instances running', value: '12 ms', status: 'normal' },
        { mark: <HardDrivesIcon size={16} />, hue: 'mint', name: 'Primary database', subtitle: 'Replication healthy', value: '4 ms', status: 'normal' },
        { mark: <CpuIcon size={16} />, hue: 'peach', name: 'Image transcoding', subtitle: '18 jobs queued', value: '78%', status: 'warning' },
        { mark: <PulseIcon size={16} />, hue: 'lilac', name: 'Push service', subtitle: 'Connections open', value: '4.2k', status: 'info' },
      ]}
    />
  )
}
```

## Props

### ItemListCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `summary` | `string` | — | Short total or note to the right of the heading |
| `rows` | `ItemListRow[]` | — | Clickable rows of the list, in display order |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`ItemListRow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | — |
| `mark` | `React.ReactNode` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `name` | `string` | Yes | — |
| `subtitle` | `string` | Yes | Second piece of text after the name, not shown in `t` |
| `value` | `string` | Yes | — |
| `status` | `Status` | Yes | — |
| `statusLabel` | `string` | No | — |
| `onClick` | `() => void` | No | — |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
