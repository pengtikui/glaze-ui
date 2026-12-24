# StockTradingBlock

> Stock Trading Desk — Linked trading workspace combining watchlist, candlestick chart, order book, and order ticket.

- Watchlist selection syncs chart, order book, and trade ticket
- Order placement updates buying power and positions immediately
- Deterministic simulated quotes matching across SSR and client

- Install: `npx shadcn@latest add @glaze/stock-trading-block`
- Import: `import { StockTradingBlock } from '@/components/blocks/stock-trading-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/stock-trading-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/stock-trading-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { StockTradingBlock } from '@/components/blocks/stock-trading-block'

export function Example() {
  return <StockTradingBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { StockTradingBlock } from '@/components/blocks/stock-trading-block'

type Props = React.ComponentProps<typeof StockTradingBlock>

export function Example({ initialOrders }: { initialOrders: NonNullable<Props['orders']> }) {
  const [orders, setOrders] = React.useState(initialOrders)
  return (
    <StockTradingBlock
      orders={orders}
      onOrdersChange={setOrders}
    />
  )
}
```

## Props

### StockTradingBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Stock trading'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `groups?` | `TradingGroup[]` | `DEFAULT_GROUPS` | Watchlist group definitions |
| `instruments?` | `TradingInstrument[]` | `DEFAULT_INSTRUMENTS` | Tradable securities |
| `defaultSymbol?` | `string` | — | Initially selected symbol; defaults to the first in the list |
| `cash?` | `number` | — | Available cash; pass it together with onCashChange to control the balance |
| `defaultCash?` | `number` | `286500` | Initial available cash |
| `onCashChange?` | `(cash: number, eventDetails: StockTradingBlockChangeEventDetails) => void` | — | Called with the next balance after an order is submitted |
| `holdings?` | `Record<string, number>` | — | Shares held per symbol; pass it together with onHoldingsChange to control positions |
| `defaultHoldings?` | `Record<string, number>` | — | Shares held per symbol at the start; without it each instrument's holding is used |
| `onHoldingsChange?` | `(holdings: Record<string, number>, eventDetails: StockTradingBlockChangeEventDetails) => void` | — | Called with the next positions after an order is submitted |
| `orders?` | `TransactionItem[]` | — | Rows of today's order list; pass it together with onOrdersChange to control the list |
| `defaultOrders?` | `TransactionItem[]` | `DEFAULT_ORDERS` | Rows the order list starts with when it manages the list itself |
| `onOrdersChange?` | `(orders: TransactionItem[], eventDetails: StockTradingBlockChangeEventDetails) => void` | — | Called with the next rows after an order is submitted |
| `feeRate?` | `number` | `0.0003` | Trading fee rate |
| `lotSize?` | `number` | `100` | Shares per lot |
| `onSymbolChange?` | `(symbol: string) => void` | — | Called when the current symbol changes |
| `onOrder?` | `(order: StockTradingOrder) => void` | — | Called when a buy or sell order is submitted |

### Types

**`TradingInstrument`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | Security code |
| `name` | `string` | Yes | Security name |
| `price` | `number` | Yes | Last traded price |
| `changePct` | `number` | Yes | Daily change percentage (e.g. `1.24` means +1.24%) |
| `groups` | `string[]` | Yes | Watchlist group IDs it belongs to |
| `holding` | `number` | No | Shares currently held |
| `periods` | `CandlestickPeriod[]` | No | Chart periods with their candles; sample candles are generated when omitted |
| `points` | `number[]` | No | Recent closes for the watchlist sparkline; taken from the first period when omitted |
| `asks` | `OrderBookLevel[]` | No | Sell side of the order book; sample levels are generated when omitted |
| `bids` | `OrderBookLevel[]` | No | Buy side of the order book; sample levels are generated when omitted |

**`TradingGroup`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Group ID |
| `label` | `string` | Yes | Group name |

**`StockTradingOrder`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | Traded symbol |
| `fee` | `number` | Yes | Estimated fee |

**`InstrumentSeries`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `periods` | `CandlestickPeriod[]` | Yes | — |
| `points` | `number[]` | Yes | Last daily closes, drawn as the watchlist sparkline. |
| `asks` | `OrderBookLevel[]` | Yes | — |
| `bids` | `OrderBookLevel[]` | Yes | — |

- `StockTradingBlockChangeEventDetails` = `ChangeEventDetails<'none'>`

## Built from

- Cards: [candlestick-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/candlestick-chart-card.md), [order-book-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/order-book-card.md), [trade-ticket-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/trade-ticket-card.md), [transaction-list-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/transaction-list-card.md), [watchlist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/watchlist-card.md)
- UI components: [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
