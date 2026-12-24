# FinanceTransactionListBlock

> Transaction List — Income and spending by day with a category breakdown.

- Combine direction, keyword, and category filters
- Totals follow the filters
- Click a category to see only its spending

- Install: `npx shadcn@latest add @glaze/finance-transaction-list-block`
- Import: `import { FinanceTransactionListBlock } from '@/components/blocks/finance-transaction-list-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/finance-transaction-list-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/finance-transaction-list-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FinanceTransactionListBlock } from '@/components/blocks/finance-transaction-list-block'

export function Example() {
  return <FinanceTransactionListBlock />
}
```

## Props

### FinanceTransactionListBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Transactions'` | Heading above the list |
| `transactions?` | `AccountTransaction[]` | `DEFAULT_TRANSACTIONS` | Transactions in display order; rows with the same day share a group heading |
| `categories?` | `Record<string, TransactionCategory>` | `DEFAULT_CATEGORIES` | Label, icon and color of each category, keyed by the category of a transaction |
| `currency?` | `string` | `'$'` | Currency symbol before every amount |
| `onTransactionSelect?` | `(transaction: AccountTransaction) => void` | — | Called with the transaction when its row is pressed |
| `onExport?` | `(transactions: AccountTransaction[]) => void` | — | Called with the visible rows; without it the export button is hidden |

### Types

**`AccountTransaction`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique transaction id |
| `day` | `string` | Yes | Group heading, such as a formatted date |
| `time` | `string` | Yes | Formatted time |
| `name` | `string` | Yes | Merchant or payer |
| `category` | `string` | Yes | Key in `categories` |
| `account` | `string` | Yes | Account or card used |
| `amount` | `number` | Yes | Positive for income, negative for spending |

**`TransactionCategory`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Category name in the spending breakdown |
| `icon` | `Icon` | Yes | Icon in front of the rows of this category |
| `hue` | `Hue` | Yes | Color of the icon and of the share in the breakdown |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
