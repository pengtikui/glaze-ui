# StockScreenerCard

> Stock Screener (F18) — Search + sector filter · multi-metric columns · 7-day sparklines · pagination

- Install: `npx shadcn@latest add @glaze/stock-screener-card`
- Import: `import { StockScreenerCard } from '@/components/cards/stock-screener-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/stock-screener-card.json

## Usage

```tsx
import { StockScreenerCard } from '@/components/cards/stock-screener-card'

export function Example() {
  return (
    <StockScreenerCard
      tone="white"
      title="Stock screener"
      subtitle="NYSE & Nasdaq · By % change · 15-min delay"
      stocks={[
        { symbol: 'COST', name: 'Costco', sector: 'Consumer', price: 1688.2, changePct: 1.24, volume: '3.28M', marketCap: '2.12T', pe: 24.6, points: [1662, 1668, 1665, 1674, 1671, 1680, 1688.2] },
        { symbol: 'PEP', name: 'PepsiCo', sector: 'Consumer', price: 148.36, changePct: 0.82, volume: '18.6M', marketCap: '575.8B', pe: 17.9, points: [145.2, 146.0, 145.6, 147.1, 146.8, 147.9, 148.36] },
        { symbol: 'FSLR', name: 'First Solar', sector: 'Clean energy', price: 268.5, changePct: 2.86, volume: '42.1M', marketCap: '1.18T', pe: 22.3, points: [254, 256, 255, 259, 262, 265, 268.5] },
        { symbol: 'RIVN', name: 'Rivian', sector: 'Clean energy', price: 312.4, changePct: 0.92, volume: '21.7M', marketCap: '909.2B', pe: 26.8, points: [305, 307, 306, 309, 308, 311, 312.4] },
        { symbol: 'ENPH', name: 'Enphase', sector: 'Clean energy', price: 18.42, changePct: -2.38, volume: '96.4M', marketCap: '139.6B', pe: null, points: [19.6, 19.4, 19.5, 19.1, 18.9, 18.7, 18.42] },
        { symbol: 'BAC', name: 'Bank of America', sector: 'Banks', price: 38.62, changePct: -0.44, volume: '58.3M', marketCap: '974.0B', pe: 6.7, points: [39.1, 39.0, 38.9, 39.0, 38.8, 38.7, 38.62] },
        { symbol: 'SOFI', name: 'SoFi', sector: 'Banks', price: 6.28, changePct: 0.32, volume: '214M', marketCap: '2.24T', pe: 6.2, points: [6.21, 6.23, 6.22, 6.25, 6.24, 6.27, 6.28] },
        { symbol: 'AMD', name: 'AMD', sector: 'Semis', price: 96.75, changePct: 4.12, volume: '67.9M', marketCap: '771.8B', pe: 148.5, points: [89.4, 90.8, 90.1, 92.6, 93.2, 94.9, 96.75] },
        { symbol: 'LRCX', name: 'Lam Research', sector: 'Semis', price: 428.6, changePct: 3.05, volume: '9.84M', marketCap: '228.6B', pe: 41.2, points: [404, 409, 407, 415, 418, 423, 428.6] },
        { symbol: 'PFE', name: 'Pfizer', sector: 'Pharma', price: 47.93, changePct: -1.16, volume: '31.5M', marketCap: '305.7B', pe: 56.4, points: [49.2, 49.0, 48.8, 48.9, 48.5, 48.2, 47.93] },
        { symbol: 'MDT', name: 'Medtronic', sector: 'Pharma', price: 262.18, changePct: 0, volume: '6.12M', marketCap: '317.9B', pe: 25.1, points: [261.4, 262.6, 261.9, 262.8, 262.0, 262.5, 262.18] },
        { symbol: 'MRNA', name: 'Moderna', sector: 'Pharma', price: 176.3, changePct: 1.87, volume: '4.37M', marketCap: '241.2B', pe: null, points: [169.8, 171.2, 170.6, 172.9, 173.5, 174.8, 176.3] },
      ]}
    />
  )
}
```

## Props

### StockScreenerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the table |
| `subtitle?` | `string` | — | Line under the heading |
| `stocks` | `ScreenerStock[]` | — | Stocks in the table, sorted by change at first |
| `onSelect?` | `(symbol: string) => void` | — | Makes rows clickable and reports the stock symbol. |
| `pageSize?` | `number` | `8` | Rows per page; pagination appears once there are more stocks (default 8). |
| `precision?` | `number` | `2` | Decimal places for the price column (default 2). |
| `tone?` | `TileTone` | `'white'` | White and pastel tones are supported; the table primitive is not designed for deep tones. |

### Types

**`ScreenerStock`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `sector` | `string` | Yes | Sector / board name; also drives the tag colour and the quick filter tabs. |
| `price` | `number` | Yes | — |
| `changePct` | `number` | Yes | Signed percentage change (e.g. `2.35` → `+2.35%`). |
| `volume` | `string` | Yes | Pre-formatted volume, e.g. `32.8K lots`. |
| `marketCap` | `string` | Yes | Pre-formatted market cap, e.g. `2.12T`. |
| `pe` | `number \| null` | Yes | Price / earnings ratio; `null` renders a dash (loss-making). |
| `points` | `number[]` | Yes | Recent closes for the 7-day sparkline. |

## Built from

- UI components: [data-table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
