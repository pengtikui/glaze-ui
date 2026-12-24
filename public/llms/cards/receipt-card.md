# ReceiptCard

> Receipt (T37) — Store · items · total and payment · barcode

- Install: `npx shadcn@latest add @glaze/receipt-card`
- Import: `import { ReceiptCard } from '@/components/cards/receipt-card'`
- Size: `t` — 1 × 2 in the 4-column `<Grid>`, min height 416px
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/receipt-card.json

## Usage

```tsx
import { ReceiptCard } from '@/components/cards/receipt-card'

export function Example() {
  return (
    <ReceiptCard
      store="Oak & Rye Bakery"
      time="2026-12-24 08:12"
      number="A0318-2247"
      items={[
        { name: 'Salted croissant', quantity: 2, price: 4.5 },
        { name: 'Whole wheat loaf', quantity: 1, price: 7 },
        { name: 'Americano', quantity: 1, price: 3.8 },
      ]}
      adjustments={[{ label: 'Member discount', amount: -1.2 }]}
      payment="Apple Pay"
    />
  )
}
```

## Props

### ReceiptCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `store` | `string` | — | Store name at the top of the receipt |
| `time` | `string` | — | Date and time of the purchase |
| `number` | `string` | — | Receipt number, also the content of the barcode |
| `items` | `ReceiptItem[]` | — | Purchased items; their sum plus the adjustments makes the total |
| `adjustments?` | `{ label: string; amount: number }[]` | `[]` | Extra rows above the total, such as a discount |
| `payment?` | `string` | — | How it was paid |
| `currency?` | `string` | `'$'` | Currency symbol |

### Types

**`ReceiptItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `quantity` | `number` | Yes | — |
| `price` | `number` | Yes | Price of one |

## Built from

- UI components: [barcode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/barcode.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
