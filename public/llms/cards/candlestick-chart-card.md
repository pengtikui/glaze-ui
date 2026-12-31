# CandlestickChartCard

> Candlestick Chart (L21) — Timeframe switcher · OHLC candles + MA5 + volume bars · hover crosshair

- Install: `npx shadcn@latest add @glaze/candlestick-chart-card`
- Import: `import { CandlestickChartCard } from '@/components/cards/candlestick-chart-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/candlestick-chart-card.json

## Usage

```tsx
import { CandlestickChartCard } from '@/components/cards/candlestick-chart-card'

function makeFinanceCandles(
  seed: number,
  count: number,
  lastClose: number,
  volatility: number,
  baseVolume: number,
  stepDays: number,
  labelMode: 'day' | 'month',
) {
  let state = seed
  const rand = () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
  const pad = (n: number) => String(n).padStart(2, '0')
  const cursor = new Date(Date.UTC(2026, 11, 4))
  const labels: string[] = []
  for (let i = 0; i < count; i++) {
    labels.unshift(
      labelMode === 'month'
        ? `${cursor.getUTCFullYear()}-${pad(cursor.getUTCMonth() + 1)}`
        : `${pad(cursor.getUTCMonth() + 1)}-${pad(cursor.getUTCDate())}`,
    )
    if (labelMode === 'month') {
      cursor.setUTCMonth(cursor.getUTCMonth() - 1)
    } else {
      cursor.setUTCDate(cursor.getUTCDate() - stepDays)
      // Daily series skip weekends.
      while (stepDays === 1 && (cursor.getUTCDay() === 0 || cursor.getUTCDay() === 6)) {
        cursor.setUTCDate(cursor.getUTCDate() - 1)
      }
    }
  }

  let prevClose = 100
  const raw = labels.map((t) => {
    const o = prevClose * (1 + (rand() - 0.5) * volatility * 0.4)
    const move = (rand() - 0.46) * volatility * 2
    const c = o * (1 + move)
    const h = Math.max(o, c) * (1 + rand() * volatility * 0.6)
    const l = Math.min(o, c) * (1 - rand() * volatility * 0.6)
    const v = Math.round(baseVolume * (0.55 + rand() * 0.9 + Math.abs(move) * 18))
    prevClose = c
    return { t, o, h, l, c, v }
  })
  const k = lastClose / prevClose
  const round = (n: number) => Math.round(n * k * 100) / 100
  return raw.map((d) => ({ t: d.t, o: round(d.o), h: round(d.h), l: round(d.l), c: round(d.c), v: d.v }))
}
const FINANCE_CANDLE_PERIODS = [
  { id: 'day', label: 'Daily', candles: makeFinanceCandles(20261214, 40, 1688.2, 0.014, 32000, 1, 'day') },
  { id: 'week', label: 'Weekly', candles: makeFinanceCandles(7723, 40, 1688.2, 0.03, 158000, 7, 'day') },
  { id: 'month', label: 'Monthly', candles: makeFinanceCandles(4211, 40, 1688.2, 0.06, 642000, 30, 'month') },
]

export function Example() {
  return (
    <CandlestickChartCard
      tone="white"
      symbol="COST"
      name="Costco"
      periods={FINANCE_CANDLE_PERIODS}
      defaultPeriod="day"
    />
  )
}
```

## Props

### CandlestickChartCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `symbol` | `string` | — | Ticker code shown next to the name |
| `name` | `string` | — | Name of the instrument |
| `periods` | `CandlestickPeriod[]` | — | One entry per switchable period (daily / weekly / monthly K-line …). |
| `defaultPeriod?` | `string` | — | Id of the initially selected period (defaults to the first one). |
| `precision?` | `number` | `2` | Decimal places for prices (default 2). |
| `onPeriodChange?` | `(id: string) => void` | — | Called with the period id when the user switches period |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`Candle`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `t` | `string` | Yes | Category label of the candle (date / time), shown on the axis and while hovering. |
| `o` | `number` | Yes | — |
| `h` | `number` | Yes | — |
| `l` | `number` | Yes | — |
| `c` | `number` | Yes | — |
| `v` | `number` | Yes | Traded volume, drawn in the strip below the candles. |

**`CandlestickPeriod`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | Label of the period tab, e.g. `1D`. |
| `candles` | `Candle[]` | Yes | — |

## Built from

- UI components: [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
