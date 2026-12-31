# SwipeTransferCard

> Transfer Confirmation (W57) — Recipient and account · amount · slide to confirm

- Install: `npx shadcn@latest add @glaze/swipe-transfer-card`
- Import: `import { SwipeTransferCard } from '@/components/cards/swipe-transfer-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/swipe-transfer-card.json

## Usage

```tsx
import { SwipeTransferCard } from '@/components/cards/swipe-transfer-card'

export function Example() {
  return (
    <SwipeTransferCard
      recipient="Claire Xu"
      initials="C"
      hue="rose"
      account="Chase · ending in 6042"
      amount="$1,280.00"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1200))}
    />
  )
}
```

## Props

### SwipeTransferCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `recipient` | `string` | — | Person or company that gets the money |
| `initials` | `string` | — | Letters shown on the avatar |
| `hue?` | `Hue` | `'accent'` | Avatar color |
| `account` | `string` | — | Bank and last digits of the account |
| `amount` | `string` | — | Amount with its currency, such as `¥1,280.00` |
| `actionLabel?` | `string` | `'Slide to send'` | Text on the track |
| `confirmedLabel?` | `string` | `'Sent'` | Text after it went through |
| `onConfirm?` | `() => void \| Promise<unknown>` | — | Sends the money. Return a promise to stay pending until it settles; a rejection lets people try again |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [swipe-to-confirm](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/swipe-to-confirm.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
