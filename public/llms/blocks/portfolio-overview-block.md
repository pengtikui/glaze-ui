# PortfolioOverviewBlock

> Portfolio Overview — Multi-account equity trend, allocation breakdown, holdings, and transaction history.

- Switch between CNY and HK/US brokerage accounts
- Holdings table with position weight bars and PnL coloring
- Statement export and holding row click callbacks

- Install: `npx shadcn@latest add @glaze/portfolio-overview-block`
- Import: `import { PortfolioOverviewBlock } from '@/components/blocks/portfolio-overview-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/portfolio-overview-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/portfolio-overview-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { PortfolioOverviewBlock } from '@/components/blocks/portfolio-overview-block'

export function Example() {
  return <PortfolioOverviewBlock />
}
```

## Props

### PortfolioOverviewBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Portfolio'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `accounts?` | `PortfolioAccount[]` | `DEFAULT_ACCOUNTS` | Switchable accounts |
| `defaultAccount?` | `string` | — | Initially selected account ID |
| `onAccountChange?` | `(id: string) => void` | — | Called when the account changes |
| `onHoldingSelect?` | `(symbol: string) => void` | — | Called when a holding row is clicked |
| `onExport?` | `(accountId: string) => void` | — | Called when Export statement is clicked |

### Types

**`PortfolioHolding`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | Symbol |
| `name` | `string` | Yes | Security name |
| `hue` | `Hue` | Yes | Marker bar hue |
| `quantity` | `string` | Yes | Quantity with unit, e.g. `200 shares` |
| `marketValue` | `string` | Yes | Formatted market value |
| `pnl` | `string` | Yes | Signed unrealized P&L amount, e.g. `+12,480.00` |
| `pnlPct` | `number` | Yes | Signed unrealized P&L percentage |
| `weight` | `number` | Yes | Share of total account assets (0–100) |

**`PortfolioAccount`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique account ID |
| `label` | `string` | Yes | Account name |
| `currency` | `string` | Yes | Currency symbol |
| `periods` | `PortfolioSummaryPeriod[]` | Yes | Total asset and P&L series per period |
| `stats` | `PortfolioSummaryStat[]` | Yes | Account overview stats |
| `allocationTotal` | `string` | Yes | Total value text on the allocation card |
| `allocationLabel` | `string` | Yes | Total label on the allocation card |
| `assets` | `AllocationAsset[]` | Yes | Allocation by asset class |
| `holdings` | `PortfolioHolding[]` | Yes | Holdings list |
| `transactions` | `TransactionItem[]` | Yes | Cash transactions |
| `topHolding` | `Omit<QuoteCardProps, 'tone'>` | Yes | Today's best-performing holding card data |
| `benchmark` | `Omit<QuoteCardProps, 'tone'>` | Yes | Benchmark index card data |
| `card` | `Omit<BankCardCardProps, 'tone'>` | Yes | Linked bank card data |

## Built from

- Cards: [asset-allocation-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/asset-allocation-card.md), [bank-card-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bank-card-card.md), [portfolio-summary-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/portfolio-summary-card.md), [quote-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quote-card.md), [transaction-list-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/transaction-list-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
