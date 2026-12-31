# TransactionListCard

> Transactions (T21) — Type icon · title/memo · signed amount · timestamp

- Install: `npx shadcn@latest add @glaze/transaction-list-card`
- Import: `import { TransactionListCard } from '@/components/cards/transaction-list-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/transaction-list-card.json

## Usage

```tsx
import { TransactionListCard } from '@/components/cards/transaction-list-card'

export function Example() {
  return (
    <TransactionListCard
      tone="white"
      title="Activity"
      subtitle="6 this week"
      transactions={[
        { id: 'tx-1', type: 'buy', title: 'Buy Bank of America', sub: 'BAC · 1,000 sh @ 38.62', amount: '-$38,620.00', time: 'Today 10:42' },
        { id: 'tx-2', type: 'sell', title: 'Sell First Solar', sub: 'FSLR · 200 sh @ 268.50', amount: '+$53,700.00', time: 'Today 09:35' },
        { id: 'tx-3', type: 'dividend', title: 'Dividend · Duke Energy', sub: 'DUK · $0.82 per share', amount: '+$1,640.00', time: 'Yesterday 16:00' },
        { id: 'tx-4', type: 'deposit', title: 'Deposit', sub: 'Checking •••• 6411', amount: '+$100,000.00', time: '12-02 09:12' },
        { id: 'tx-5', type: 'buy', title: 'Buy Meta', sub: 'META · 300 sh @ $412.60', amount: '-$123,780.00', time: '12-01 14:28' },
        { id: 'tx-6', type: 'withdraw', title: 'Withdrawal', sub: 'Checking •••• 6411', amount: '-$20,000.00', time: '11-28 15:06' },
      ]}
    />
  )
}
```

## Props

### TransactionListCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the list |
| `subtitle?` | `string` | — | Small caption on the right of the header (defaults to "last N" in Chinese). |
| `transactions` | `TransactionItem[]` | — | Transactions in display order, newest first |
| `maxItems?` | `number` | `6` | Maximum rows rendered so the list never overflows the tile (default 6). |
| `onSelect?` | `(id: string) => void` | — | Makes rows clickable and reports the transaction id. |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`TransactionItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `type` | `TransactionType` | Yes | — |
| `title` | `string` | Yes | Primary line, e.g. `Buy Kweichow Moutai`. |
| `sub` | `string` | Yes | Secondary line, e.g. `600519 · 100 shares @ 1,688.20`. |
| `amount` | `string` | Yes | Pre-formatted signed amount, e.g. `-¥168,820.00`. A leading `+` / `-` decides the colour. |
| `time` | `string` | Yes | — |

- `TransactionType` = `'buy' \| 'sell' \| 'dividend' \| 'deposit' \| 'withdraw'`

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
