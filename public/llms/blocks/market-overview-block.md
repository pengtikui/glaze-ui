# MarketOverviewBlock

> Market Overview — Indices, sector heatmap, top movers, and capital flow with market switching.

- Switch datasets across three markets in one click
- Sector heatmap, capital flow, and advance/decline distribution
- Click callbacks on mover rows and ticker tape items

- Install: `npx shadcn@latest add @glaze/market-overview-block`
- Import: `import { MarketOverviewBlock } from '@/components/blocks/market-overview-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/market-overview-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/market-overview-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { MarketOverviewBlock } from '@/components/blocks/market-overview-block'

export function Example() {
  return <MarketOverviewBlock />
}
```

## Props

### MarketOverviewBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Markets'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `markets?` | `MarketOverviewData[]` | `DEFAULT_MARKETS` | Switchable market datasets |
| `defaultMarket?` | `string` | — | Initially selected market ID |
| `ticker?` | `TickerTapeItem[]` | `DEFAULT_TICKER` | Top scrolling ticker data; pass an empty array to hide |
| `onMarketChange?` | `(id: string) => void` | — | Called when the market changes |
| `onSymbolSelect?` | `(symbol: string) => void` | — | Called when a ticker or leaderboard symbol is clicked |

### Types

**`MarketBreadthBucket`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Change range label, e.g. `Limit up`, `3~5%`, `Flat` |
| `count` | `number` | Yes | Number of stocks in the range |
| `trend` | `'up' \| 'down' \| 'flat'` | Yes | Direction of the range |

**`MarketCapitalFlow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Sector name |
| `net` | `number` | Yes | Net main-force inflow; negative means net outflow |

**`MarketOverviewData`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique market ID |
| `label` | `string` | Yes | Market name |
| `session` | `string` | Yes | Trading session status text |
| `sessionStatus` | `'normal' \| 'warning' \| 'info'` | Yes | Trading session status pill type |
| `indices` | `Omit<QuoteCardProps, 'tone'>[]` | Yes | Key index quote cards |
| `sentiment` | `{ score: number; label: string; yesterday: number; lastWeek: number }` | Yes | Market sentiment indicators |
| `sectors` | `SectorHeatmapItem[]` | Yes | Sector change heatmap data |
| `movers` | `MarketMoversList[]` | Yes | Top gainers/losers lists |
| `breadth` | `MarketBreadthBucket[]` | Yes | Advance/decline distribution |
| `flows` | `MarketCapitalFlow[]` | Yes | Sector fund flow data |
| `flowUnit` | `string` | Yes | Fund flow amount unit |

## Built from

- Cards: [market-movers-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/market-movers-card.md), [market-sentiment-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/market-sentiment-card.md), [quote-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quote-card.md), [sector-heatmap-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/sector-heatmap-card.md), [ticker-tape-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ticker-tape-card.md)
- UI components: [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
