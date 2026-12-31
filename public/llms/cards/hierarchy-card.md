# HierarchyCard

> Hierarchy Tree (F2) — Root node · branching child node tree

- Install: `npx shadcn@latest add @glaze/hierarchy-card`
- Import: `import { HierarchyCard } from '@/components/cards/hierarchy-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hierarchy-card.json

## Usage

```tsx
import { BroadcastIcon, HardDrivesIcon, HouseIcon, StackIcon } from '@phosphor-icons/react'
import { HierarchyCard } from '@/components/cards/hierarchy-card'

export function Example() {
  return (
    <HierarchyCard
      tone="white"
      rootTitle="Platform Core"
      rootSubtitle="4 regions · 142 Pods"
      rootIcon={<HouseIcon size={18} />}
      groups={[
        {
          mark: <BroadcastIcon size={16} />,
          hue: 'aqua',
          name: 'Edge layer',
          meta: 'Edge',
          status: 'normal',
          statusLabel: 'Online',
          children: [{ name: 'HTTP/3 gateway', tag: 'Edge', tagHue: 'aqua', meta: '18 nodes', status: 'normal' }],
        },
        {
          mark: <StackIcon size={16} />,
          hue: 'periwinkle',
          name: 'Service layer',
          meta: 'Mesh',
          status: 'normal',
          statusLabel: 'Healthy',
          children: [{ name: 'App cluster', tag: 'K8s', tagHue: 'periwinkle', meta: '142 Pods', status: 'normal' }],
        },
        {
          mark: <HardDrivesIcon size={16} />,
          hue: 'mint',
          name: 'Storage layer',
          meta: 'Data',
          status: 'normal',
          statusLabel: 'Syncing',
          children: [{ name: 'Primary/replica DB', tag: 'PG', tagHue: 'mint', meta: 'Lag 0 ms', status: 'normal' }],
        },
      ]}
    />
  )
}
```

## Props

### HierarchyCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rootTitle` | `string` | — | Name of the root node |
| `rootSubtitle` | `string` | — | Line under the root name |
| `rootIcon?` | `React.ReactNode` | — | Icon of the root node; a tree icon when omitted |
| `groups` | `HierarchyGroup[]` | — | Branches under the root, each with its own child items |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`HierarchyChild`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `tag` | `string` | Yes |
| `tagHue` | `Hue` | Yes |
| `meta` | `string` | Yes |
| `status` | `'normal' \| 'warn' \| 'off'` | No |

**`HierarchyGroup`**

| Field | Type | Required |
| --- | --- | --- |
| `mark` | `React.ReactNode` | Yes |
| `hue` | `Hue` | Yes |
| `name` | `string` | Yes |
| `meta` | `string` | Yes |
| `status` | `Status` | Yes |
| `statusLabel` | `string` | Yes |
| `highlightWarning` | `boolean` | No |
| `children` | `HierarchyChild[]` | Yes |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
