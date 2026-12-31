# TradeTicketCard

> Trade Ticket (L24) — Buy/sell toggle · order type · stepped quantity · position presets · fee summary

- Install: `npx shadcn@latest add @glaze/trade-ticket-card`
- Import: `import { TradeTicketCard } from '@/components/cards/trade-ticket-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/trade-ticket-card.json

## Usage

```tsx
import { TradeTicketCard } from '@/components/cards/trade-ticket-card'

export function Example() {
  return (
    <TradeTicketCard
      tone="white"
      symbol="BAC"
      name="Bank of America"
      lastPrice={38.62}
      available={286500}
      holding={3200}
      lotSize={100}
      feeRate={0.0003}
      defaultQuantity={1000}
    />
  )
}
```

## Props

### TradeTicketCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | — | Ticker or security code |
| `name` | `string` | — | Name of the security, also shown on the submit button |
| `lastPrice` | `number` | — | Latest price; the initial limit price and the price of market orders |
| `available` | `number` | — | Available cash, the limit for buy orders. |
| `holding` | `number` | — | Sellable shares, the limit for sell orders. |
| `lotSize?` | `number` | `100` | Shares per lot; steps and quick-fill amounts round down to it (default 100). |
| `feeRate?` | `number` | `0.0003` | Commission rate applied to the estimated amount (default 0.0003). |
| `precision?` | `number` | `2` | Decimal places of the price field (default 2). |
| `currency?` | `string` | `'$'` | Currency prefix of the summary figures (default `¥`). |
| `defaultSide?` | `TradeSide` | `'buy'` | Side selected at first |
| `defaultQuantity?` | `number` | `0` | Initial quantity (default 0, which keeps the submit button disabled). |
| `onSubmit?` | `(order: TradeOrder) => void` | — | Called with the order draft; the card performs no side effect itself. |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`TradeOrder`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `side` | `TradeSide` | Yes | — |
| `type` | `TradeOrderType` | Yes | — |
| `price` | `number` | Yes | Order price; market orders report the last price. |
| `quantity` | `number` | Yes | — |
| `amount` | `number` | Yes | Estimated turnover (`price × quantity`), fee excluded. |

- `TradeSide` = `'buy' \| 'sell'`
- `TradeOrderType` = `'limit' \| 'market'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
