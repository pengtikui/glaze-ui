# OrderBookCard

> Order Book (T20) — 5 ask depth levels · last price and spread · 5 bid depth levels

- Install: `npx shadcn@latest add @glaze/order-book-card`
- Import: `import { OrderBookCard } from '@/components/cards/order-book-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/order-book-card.json

## Usage

```tsx
import { OrderBookCard } from '@/components/cards/order-book-card'

export function Example() {
  return (
    <OrderBookCard
      tone="white"
      symbol="COST"
      lastPrice={1688.2}
      changePct={1.24}
      asks={[
        { price: 1688.3, size: 12 },
        { price: 1688.5, size: 38 },
        { price: 1688.88, size: 126 },
        { price: 1689.0, size: 254 },
        { price: 1689.5, size: 87 },
      ]}
      bids={[
        { price: 1688.2, size: 46 },
        { price: 1688.0, size: 312 },
        { price: 1687.8, size: 95 },
        { price: 1687.5, size: 168 },
        { price: 1687.0, size: 221 },
      ]}
    />
  )
}
```

## Props

### OrderBookCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | — | Ticker / stock code shown in the header (e.g. `600519`). |
| `lastPrice` | `number` | — | Latest traded price, shown between the sell and buy sides |
| `changePct` | `number` | — | Signed percentage change of the last price (e.g. `1.24` → `+1.24%`). |
| `asks` | `OrderBookLevel[]` | — | Sell side levels in any order; the lowest `levels` prices are displayed. |
| `bids` | `OrderBookLevel[]` | — | Buy side levels in any order; the highest `levels` prices are displayed. |
| `precision?` | `number` | `2` | Decimal places for prices and the spread (default 2). |
| `levels?` | `number` | `5` | Number of levels per side (default 5). |
| `title?` | `string` | `'Order book'` | Card heading (defaults to "Order book" in Chinese). |
| `sizeUnit?` | `string` | `'lots'` | Unit appended to the size column heading (defaults to "lots" in Chinese). |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`OrderBookLevel`**

| Field | Type | Required |
| --- | --- | --- |
| `price` | `number` | Yes |
| `size` | `number` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
