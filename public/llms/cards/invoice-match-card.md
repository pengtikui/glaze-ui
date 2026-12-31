# InvoiceMatchCard

> Invoice Match (L53) — Order, receipt and invoice line by line · mismatches · amount to pay

- Install: `npx shadcn@latest add @glaze/invoice-match-card`
- Import: `import { InvoiceMatchCard } from '@/components/cards/invoice-match-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/invoice-match-card.json

## Usage

```tsx
import { InvoiceMatchCard } from '@/components/cards/invoice-match-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <InvoiceMatchCard
      supplier="Everpack Supplies"
      invoiceNo="INV-24419 · PO-1086"
      lines={[
        { name: 'Corrugated boxes', ordered: { quantity: 500, price: 6 }, received: 500, invoiced: { quantity: 500, price: 6 } },
        { name: 'Bubble wrap', ordered: { quantity: 40, price: 85 }, received: 36, invoiced: { quantity: 40, price: 85 } },
        { name: 'Packing tape', ordered: { quantity: 120, price: 9 }, received: 120, invoiced: { quantity: 120, price: 11 } },
        { name: 'Wax paper', ordered: { quantity: 60, price: 28 }, received: 60, invoiced: { quantity: 60, price: 28 } },
      ]}
      onApprove={(payable) => toast({ title: `Payment approved: $${payable.toLocaleString('en-US')}`, status: 'normal' })}
      onReturn={() => toast({ title: 'Sent back to Everpack Supplies', status: 'info' })}
    />
  )
}
```

## Props

### InvoiceMatchCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `supplier` | `string` | — | Supplier who sent the invoice |
| `invoiceNo` | `string` | — | Invoice number |
| `lines` | `InvoiceMatchLine[]` | — | Lines of the invoice next to what was ordered and received |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `onApprove?` | `(payable: number) => void` | — | Called with the amount backed by order and receipt when the payment is approved |
| `onReturn?` | `() => void` | — | Called when the invoice is sent back to the supplier |

### Types

**`InvoiceMatchLine`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `ordered` | `{ quantity: number; price: number }` | Yes | Quantity and unit price on the purchase order |
| `received` | `number` | Yes | Quantity that arrived |
| `invoiced` | `{ quantity: number; price: number }` | Yes | Quantity and unit price on the invoice |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
