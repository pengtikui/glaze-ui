# ApiKeyCard

> API Key (W52) — Masked key reveal · one-click copy · scopes · rotate button

- Install: `npx shadcn@latest add @glaze/api-key-card`
- Import: `import { ApiKeyCard } from '@/components/cards/api-key-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/api-key-card.json

## Usage

```tsx
import { ApiKeyCard } from '@/components/cards/api-key-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ApiKeyCard
      tone="white"
      name="Production billing key"
      keyPrefix="ak_prod_9f2a"
      secretKey="ak_prod_9f2a8c4e1b7d6032a5e9f4c18d2b7a90"
      scopes={['orders:read', 'billing:write', 'webhooks']}
      lastUsed="3 min ago · 10.20.4.18"
      status="normal"
      statusLabel="Active"
      onRotate={() => toast({ title: 'New key created. Old key expires in 24 hours', status: 'warning' })}
    />
  )
}
```

## Props

### ApiKeyCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Key name |
| `keyPrefix` | `string` | — | Key prefix (kept when masked) |
| `secretKey` | `string` | — | Full key (used when revealed or copied) |
| `scopes` | `string[]` | — | Scope tags |
| `lastUsed` | `string` | — | Last used time |
| `status?` | `Status` | `'normal'` | Key status |
| `statusLabel?` | `string` | `'Active'` | Status text |
| `revealed?` | `boolean` | — | Whether the full key is shown (controlled) |
| `defaultRevealed?` | `boolean` | `false` | Whether the full key is shown by default (uncontrolled) |
| `onRevealedChange?` | `(revealed: boolean) => void` | — | Called when key visibility changes |
| `onRotate?` | `() => void` | — | Called when the rotate key button is clicked |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
