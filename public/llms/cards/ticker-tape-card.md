# TickerTapeCard

> Ticker Tape (F19) — Live label pill + status dot · continuous marquee quote strip

- Install: `npx shadcn@latest add @glaze/ticker-tape-card`
- Import: `import { TickerTapeCard } from '@/components/cards/ticker-tape-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ticker-tape-card.json

## Usage

```tsx
import { TickerTapeCard } from '@/components/cards/ticker-tape-card'

export function Example() {
  return (
    <TickerTapeCard
      tone="ink"
      label="Live quotes"
      speedSeconds={40}
      items={[
        { symbol: 'DJI', name: 'Dow Jones', price: '43,286.41', changePct: 0.62 },
        { symbol: 'RUT', name: 'Russell 2000', price: '2,312.76', changePct: 0.94 },
        { symbol: 'SOX', name: 'PHLX Semis', price: '5,198.33', changePct: 1.38 },
        { symbol: 'HSI', name: 'Hang Seng', price: '19,864.55', changePct: -0.76 },
        { symbol: 'HSTECH', name: 'Hang Seng Tech', price: '4,472.18', changePct: -1.12 },
        { symbol: 'IXIC', name: 'Nasdaq', price: '19,480.91', changePct: 0.83 },
        { symbol: 'SPX', name: 'S&P 500', price: '6,049.88', changePct: 0.24 },
        { symbol: 'COST', name: 'Costco', price: '1,688.20', changePct: 1.24 },
        { symbol: 'META', name: 'Meta', price: '412.60', changePct: 1.08 },
        { symbol: 'NVDA', name: 'NVIDIA', price: '142.36', changePct: 3.45 },
        { symbol: 'USDCNH', name: 'USD/CNH', price: '7.2684', changePct: 0 },
      ]}
    />
  )
}
```

## Props

### TickerTapeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `TickerTapeItem[]` | — | Quotes that scroll across the tape |
| `speedSeconds?` | `number` | `40` | Seconds for one full loop of the tape (default 40). |
| `label?` | `string` | — | Static leading pill, e.g. live quotes; omit to hide it. |
| `onSelect?` | `(symbol: string) => void` | — | Makes each quote clickable and reports its symbol. |
| `tone?` | `TileTone` | `'ink'` | Card background |

### Types

**`TickerTapeItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `price` | `string \| number` | Yes | Last price; numbers are rendered with two decimals, strings as given. |
| `changePct` | `number` | Yes | Signed percentage change (e.g. `-0.86` → `-0.86%`). |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
