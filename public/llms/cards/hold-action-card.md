# HoldActionCard

> Hold to Confirm (S36) — Risky action note · press-and-hold confirmation button

- Install: `npx shadcn@latest add @glaze/hold-action-card`
- Import: `import { HoldActionCard } from '@/components/cards/hold-action-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hold-action-card.json

## Usage

```tsx
import { HoldActionCard } from '@/components/cards/hold-action-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <HoldActionCard
      tone="white"
      title="Clear staging cache"
      description="Flushes all hot Redis keys. Latency may spike briefly"
      actionLabel="Hold to clear"
      holdingLabel="Keep holding…"
      confirmedLabel="Cleared"
      variant="danger"
      duration={1200}
      onConfirm={() => toast({ title: 'Staging cache cleared', status: 'warning' })}
    />
  )
}
```

## Props

### HoldActionCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Action title |
| `description` | `string` | — | Impact of the action |
| `actionLabel` | `string` | — | Default hold button text |
| `holdingLabel?` | `string` | — | Text shown while holding |
| `confirmedLabel?` | `string` | — | Text shown after it fires |
| `duration?` | `number` | `1200` | Hold duration to trigger (ms) |
| `variant?` | `HoldButtonVariant` | `'danger'` | Hold button variant |
| `hue?` | `Hue` | — | Hue of the top icon |
| `onConfirm?` | `() => void` | — | Called when the hold completes |

## Built from

- UI components: [hold-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hold-button.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
