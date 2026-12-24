# FinanceInvoiceBlock

> Invoice — An invoice with its payment actions.

- Tax and total computed from the lines
- Copy the payment account in one click
- Record payment, send a reminder, or print

- Install: `npx shadcn@latest add @glaze/finance-invoice-block`
- Import: `import { FinanceInvoiceBlock } from '@/components/blocks/finance-invoice-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/finance-invoice-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/finance-invoice-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FinanceInvoiceBlock } from '@/components/blocks/finance-invoice-block'

export function Example() {
  return <FinanceInvoiceBlock />
}
```

## Props

### FinanceInvoiceBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invoice?` | `Invoice` | — | Invoice shown; pass it together with onInvoiceChange to control it |
| `defaultInvoice?` | `Invoice` | `DEFAULT_INVOICE` | Invoice the block starts with when it manages it itself |
| `onInvoiceChange?` | `(invoice: Invoice, eventDetails: FinanceInvoiceBlockChangeEventDetails) => void` | — | Called with the next invoice when payment is recorded |
| `currency?` | `string` | `'$'` | Currency symbol before every amount |
| `onRemind?` | `() => void` | — | Called when the reminder button is clicked |
| `onMarkPaid?` | `() => void` | — | Called when payment is recorded |
| `onDownload?` | `() => void` | — | Called when the PDF is requested; without it the button is hidden |
| `onPrint?` | `() => void` | — | Called when the print button is clicked; without it the browser print dialog opens |

### Types

**`Invoice`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `number` | `string` | Yes | Invoice number |
| `issuedAt` | `string` | Yes | Formatted issue date |
| `dueAt` | `string` | Yes | Formatted due date |
| `paid` | `boolean` | No | Whether payment is recorded |
| `dueLabel` | `string` | No | Text on the status pill while unpaid |
| `from` | `InvoiceParty` | Yes | Seller |
| `to` | `InvoiceParty` | Yes | Buyer |
| `lines` | `InvoiceLine[]` | Yes | Billed items |
| `taxRate` | `number` | Yes | Tax rate, 0–1 |
| `payment` | `{ label: string; value: string }[]` | Yes | Payment account |

**`InvoiceParty`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Company or person name |
| `details` | `string[]` | Yes | Address, tax number and similar lines |

**`InvoiceLine`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ID of the line |
| `name` | `string` | Yes | What is billed |
| `quantity` | `number` | Yes | Number of units |
| `unit` | `string` | Yes | Unit after the quantity |
| `price` | `number` | Yes | Price per unit before tax |

- `FinanceInvoiceBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
