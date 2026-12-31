# QuickActionGridCard

> Quick Actions (S26) — 4 high-density shortcut buttons

- Install: `npx shadcn@latest add @glaze/quick-action-grid-card`
- Import: `import { QuickActionGridCard } from '@/components/cards/quick-action-grid-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quick-action-grid-card.json

## Usage

```tsx
import { LampIcon, LockKeyIcon, ShieldCheckIcon, TelevisionIcon } from '@phosphor-icons/react'
import { QuickActionGridCard } from '@/components/cards/quick-action-grid-card'

export function Example() {
  return (
    <QuickActionGridCard
      tone="white"
      label="Quick actions"
      actions={[
        { id: '1', label: 'Lights', icon: <LampIcon size={14} />, hue: 'peach' },
        { id: '2', label: 'Lock', icon: <LockKeyIcon size={14} />, hue: 'mint' },
        { id: '3', label: 'Movie', icon: <TelevisionIcon size={14} />, hue: 'lilac' },
        { id: '4', label: 'Arm', icon: <ShieldCheckIcon size={14} />, hue: 'sky' },
      ]}
    />
  )
}
```

## Props

### QuickActionGridCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Heading of the card |
| `actions` | `{ id: string; label: string; icon: React.ReactNode; hue: Hue; onClick?: () => void }[]` | — | Buttons of the 2 by 2 grid; only the first four are shown |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
