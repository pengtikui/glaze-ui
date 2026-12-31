# BankCardCard

> Bank Card (W39) — Bank and network · chip · masked number with reveal toggle · available balance

- Install: `npx shadcn@latest add @glaze/bank-card-card`
- Import: `import { BankCardCard } from '@/components/cards/bank-card-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bank-card-card.json

## Usage

```tsx
import { BankCardCard } from '@/components/cards/bank-card-card'

export function Example() {
  return (
    <BankCardCard
      tone="ink"
      bank="Bank of America · Debit"
      network="VISA"
      holder="Lena Wilde"
      number="4147 2093 3672 4821"
      expiry="09/29"
      balance="128,460.52"
    />
  )
}
```

## Props

### BankCardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bank` | `string` | — | Issuing bank name. |
| `holder` | `string` | — | Cardholder name, not shown in `s` |
| `number` | `string` | — | Full card number (spaces optional); only the last group shows until revealed, and in `s` it is the only one shown |
| `expiry` | `string` | — | Expiry in `MM/YY`, not shown in `s` |
| `balance` | `string` | — | Pre-formatted available balance, without currency sign. |
| `currency?` | `string` | `'$'` | Currency sign or code shown before the balance. |
| `network?` | `string` | — | Card network wordmark text (e.g. `UnionPay`, `VISA`). |
| `defaultRevealed?` | `boolean` | `false` | Show the full number initially. |
| `onRevealChange?` | `(revealed: boolean) => void` | — | Fired when the eye toggle shows / hides the full number. |
| `tone?` | `TileTone` | `'ink'` | Card background |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
