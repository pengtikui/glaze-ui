# MarketMoversCard

> Market Movers (T19) — List switcher · ranked rows with ticker, price, and percent change

- Install: `npx shadcn@latest add @glaze/market-movers-card`
- Import: `import { MarketMoversCard } from '@/components/cards/market-movers-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/market-movers-card.json

## Usage

```tsx
import { MarketMoversCard } from '@/components/cards/market-movers-card'

export function Example() {
  return (
    <MarketMoversCard
      tone="white"
      title="Top movers"
      lists={[
        {
          id: 'gainers',
          label: 'Gainers',
          items: [
            { symbol: 'AMD', name: 'AMD', price: '98.36', changePct: 12.48 },
            { symbol: 'FSLR', name: 'First Solar', price: '268.40', changePct: 7.92 },
            { symbol: 'RIVN', name: 'Rivian', price: '312.85', changePct: 6.35 },
            { symbol: 'HPQ', name: 'HP Inc.', price: '24.18', changePct: 5.87 },
            { symbol: 'ANET', name: 'Arista', price: '142.60', changePct: 5.21 },
            { symbol: 'FLEX', name: 'Flex', price: '41.75', changePct: 4.66 },
          ],
        },
        {
          id: 'losers',
          label: 'Losers',
          items: [
            { symbol: 'ENPH', name: 'Enphase', price: '16.82', changePct: -6.74 },
            { symbol: 'OPEN', name: 'Opendoor', price: '7.35', changePct: -5.18 },
            { symbol: 'PFE', name: 'Pfizer', price: '46.90', changePct: -4.25 },
            { symbol: 'NKE', name: 'Nike', price: '68.14', changePct: -3.96 },
            { symbol: 'HOOD', name: 'Robinhood', price: '22.47', changePct: -3.12 },
            { symbol: 'MET', name: 'MetLife', price: '52.08', changePct: -2.34 },
          ],
        },
        {
          id: 'turnover',
          label: 'Most active',
          items: [
            { symbol: 'FSLR', name: 'First Solar', price: '268.40', changePct: 7.92 },
            { symbol: 'COST', name: 'Costco', price: '1,688.50', changePct: 1.23 },
            { symbol: 'HOOD', name: 'Robinhood', price: '22.47', changePct: -3.12 },
            { symbol: 'AMD', name: 'AMD', price: '98.36', changePct: 12.48 },
            { symbol: 'RIVN', name: 'Rivian', price: '312.85', changePct: 6.35 },
            { symbol: 'MET', name: 'MetLife', price: '52.08', changePct: -2.34 },
          ],
        },
      ]}
    />
  )
}
```

## Props

### MarketMoversCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `lists` | `MarketMoversList[]` | — | Ranked lists to switch between; the switch is hidden when there is only one |
| `defaultList?` | `string` | — | `id` of the initially selected list; defaults to the first one. |
| `maxRows?` | `number` | `6` | Rows shown per list. |
| `onSelect?` | `(symbol: string) => void` | — | Makes rows clickable and reports the picked symbol. |
| `onListChange?` | `(id: string) => void` | — | Fired when the user switches list. |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`MarketMoversItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | Ticker / security code, rendered in mono. |
| `name` | `string` | Yes | — |
| `price` | `string` | Yes | Pre-formatted last price. |
| `changePct` | `number` | Yes | Change in percent, signed (e.g. `10.02` → `+10.02%`). |

**`MarketMoversList`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | Segmented-control label (e.g. top gainers / top losers / turnover). |
| `items` | `MarketMoversItem[]` | Yes | Already ranked; rendered top to bottom. |

## Built from

- UI components: [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
