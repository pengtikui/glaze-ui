# QuoteCard

> Market Quote (S34) — Ticker/pair · change pill · last price · intraday sparkline · high/low

- Install: `npx shadcn@latest add @glaze/quote-card`
- Import: `import { QuoteCard } from '@/components/cards/quote-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quote-card.json

## Usage

```tsx
import { QuoteCard } from '@/components/cards/quote-card'

export function Example() {
  return (
    <QuoteCard
      tone="white"
      symbol="COST"
      name="Costco"
      price="1,688.50"
      change="+20.56"
      changePct="+1.23%"
      trend="up"
      marketStatus="Market open"
      points={[
        1667.9, 1671.2, 1669.4, 1673.8, 1676.5, 1674.1, 1672.6, 1678.3, 1681.7, 1679.2, 1683.4,
        1686.9, 1684.6, 1685.8, 1688.5,
      ]}
    />
  )
}
```

## Props

### QuoteCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | — | Ticker or currency pair (monospace, e.g. `NVDA`, `000001.SH`, `USD / CNY`) |
| `name?` | `string` | — | Instrument name (e.g. SSE Composite, NVIDIA; can be omitted for FX pairs) |
| `price` | `string` | — | Formatted last price or index level |
| `change?` | `string` | — | Formatted change in price or points (e.g. `+20.56`) |
| `changePct` | `string` | — | Formatted percent change (e.g. `+1.24%`), shown in the top-right pill |
| `trend` | `MarketTrend` | — | Price direction (mapped to red-up/green-down via TREND_HUES) |
| `points?` | `number[]` | — | Optional intraday series; renders an adaptive sparkline when passed |
| `sparkVariant?` | `'line' \| 'area'` | `'line'` | Intraday sparkline style: line (stocks) / area (indices) |
| `marketStatus?` | `string` | — | Trading status tag (e.g. trading / closed) |
| `high?` | `string` | — | Period high price or level |
| `low?` | `string` | — | Period low price or level |
| `range?` | `string` | — | Range text at the bottom (e.g. `24h 7.19 – 7.23`, shown when high/low are not passed) |

## Built from

- UI components: [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
