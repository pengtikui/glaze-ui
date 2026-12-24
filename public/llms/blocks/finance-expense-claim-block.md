# FinanceExpenseClaimBlock

> Expense Claim — Enter expenses line by line and submit them for approval.

- Add and remove lines with a live total
- Flags amounts over the limit
- Upload receipts and withdraw after submitting

- Install: `npx shadcn@latest add @glaze/finance-expense-claim-block`
- Import: `import { FinanceExpenseClaimBlock } from '@/components/blocks/finance-expense-claim-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/finance-expense-claim-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/finance-expense-claim-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FinanceExpenseClaimBlock } from '@/components/blocks/finance-expense-claim-block'

export function Example() {
  return <FinanceExpenseClaimBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { FinanceExpenseClaimBlock, type ExpenseLine } from '@/components/blocks/finance-expense-claim-block'

export function Example({ initialLines }: { initialLines: ExpenseLine[] }) {
  const [lines, setLines] = React.useState(initialLines)
  return (
    <FinanceExpenseClaimBlock
      lines={lines}
      onLinesChange={setLines}
    />
  )
}
```

## Props

### FinanceExpenseClaimBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Travel expenses'` | Heading above the expense rows |
| `categories?` | `ExpenseCategory[]` | `DEFAULT_CATEGORIES` | Categories offered in each row, with an optional limit per row |
| `lines?` | `ExpenseLine[]` | — | Expense rows; pass it together with onLinesChange to control the list |
| `defaultLines?` | `ExpenseLine[]` | `DEFAULT_LINES` | Rows shown at first |
| `onLinesChange?` | `(lines: ExpenseLine[], eventDetails: FinanceExpenseClaimBlockChangeEventDetails) => void` | — | Called with the next rows when a row is added, edited or deleted |
| `approvers?` | `string[]` | `['Manager', 'Finance', 'Payout']` | Approval steps after submitting |
| `currency?` | `string` | `'$'` | Currency symbol before every amount |
| `onClaimSubmit?` | `(claim: ExpenseClaim) => void` | — | Called with the filled rows and the receipts |
| `onClaimWithdraw?` | `() => void` | — | Called when a submitted claim is withdrawn |

### Types

**`ExpenseCategory`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Value stored in a row's category |
| `label` | `string` | Yes | Name shown in the select |
| `limit` | `number` | No | Highest amount allowed per row; a higher one is marked as over the limit |

**`ExpenseLine`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ID of the row |
| `date` | `Date \| null` | Yes | Day of the expense; null until one is picked |
| `category` | `string` | Yes | Value of one of the categories |
| `note` | `string` | Yes | What the expense was for |
| `amount` | `string` | Yes | Amount as typed, digits and a decimal point only |

**`ExpenseClaim`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lines` | `ExpenseLine[]` | Yes | Rows as filled in |
| `receipts` | `File[]` | Yes | Uploaded receipt files |
| `total` | `number` | Yes | Sum of the row amounts |

- `FinanceExpenseClaimBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'input-change'>`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [file-upload](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/file-upload.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
