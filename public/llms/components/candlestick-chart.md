# CandlestickChart

> Open-high-low-close candles with optional volume, moving averages, price lines, and a range slider.

- Install: `npx shadcn@latest add @glaze/candlestick-chart`
- Import from: `@/components/ui/candlestick-chart`
- Exports: `CandlestickChart`
- npm dependencies: `cn`, `recharts`
- Registry dependencies: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/candlestick-chart.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/candlestick-chart-demo.json

## Usage

```tsx
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

// Deterministic random walk: each candle opens where the previous one closed
const data: CandlestickPoint[] = []
let open = 182
for (let i = 0; i < 44; i++) {
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  data.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  open = close
}

export function Example() {
  return (
    <CandlestickChart data={data} averages={[{ period: 5 }, { period: 10 }]} />
  )
}
```

## Examples

### Range slider and price line

```tsx
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

// Deterministic random walk: each candle opens where the previous one closed
const data: CandlestickPoint[] = []
let open = 182
for (let i = 0; i < 44; i++) {
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  data.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  open = close
}

export function Example() {
  return (
    <CandlestickChart
      className="h-80"
      data={data}
      brush={{ startIndex: 14 }}
      annotations={[{ y: 196, label: 'Cost', hue: 'accent' }]}
    />
  )
}
```

### Custom colors and drag to zoom

Candles rise in red and fall in green by default; swap them with upHue and downHue.

```tsx
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

// Deterministic random walk: each candle opens where the previous one closed
const data: CandlestickPoint[] = []
let open = 182
for (let i = 0; i < 44; i++) {
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  data.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  open = close
}

export function Example() {
  return (
    <CandlestickChart data={data} upHue="mint" downHue="coral" showVolume={false} zoomable />
  )
}
```

### Dark background

```tsx
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

// Deterministic random walk: each candle opens where the previous one closed
const data: CandlestickPoint[] = []
let open = 182
for (let i = 0; i < 44; i++) {
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  data.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  open = close
}

export function Example() {
  return (
    <CandlestickChart tone="ink" data={data} averages={[{ period: 10, hue: 'lemon' }]} />
  )
}
```

### Synced charts

Charts with the same syncId share the hovered position.

```tsx
import { BarChart } from '@/components/ui/bar-chart'
import { CandlestickChart, type CandlestickPoint } from '@/components/ui/candlestick-chart'

// Deterministic random walk: each candle opens where the previous one closed
const data: CandlestickPoint[] = []
let open = 182
for (let i = 0; i < 44; i++) {
  const drift = Math.sin(i / 5) * 2.6 + (((i * 29) % 13) - 6) * 0.62
  const close = Number((open + drift).toFixed(2))
  const date = new Date(Date.UTC(2026, 8, 1 + i))
  data.push({
    time: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    open,
    close,
    high: Number((Math.max(open, close) + 0.8 + ((i * 17) % 7) * 0.4).toFixed(2)),
    low: Number((Math.min(open, close) - 0.8 - ((i * 23) % 7) * 0.4).toFixed(2)),
    volume: 42_000 + ((i * 7919) % 23) * 3100 + Math.round(Math.abs(drift) * 6000),
  })
  open = close
}

// Net money flow of each candle, following the direction of its price
const flows = data.map((c, i) => ({
  time: c.time,
  flow: Math.round((c.close - c.open) * 320 + (((i * 31) % 9) - 4) * 40),
}))

export function Example() {
  return (
    <div className="flex w-full flex-col gap-3">
      <CandlestickChart data={data} className="h-60" syncId="stock" showVolume={false} showXAxis={false} yAxisWidth={56} />
      <BarChart
        data={flows}
        xKey="time"
        className="h-36"
        syncId="stock"
        showYAxis
        yAxisWidth={56}
        yAxisProps={{ orientation: 'right' }}
        margin={{ right: 4 }}
        annotations={[{ y: 0 }]}
        series={[{ dataKey: 'flow', label: 'Net inflow', unit: 'K', hue: 'coral', negativeHue: 'mint' }]}
      />
    </div>
  )
}
```

## When to Use & Alternatives

- Market data with open, high, low, and close prices, such as stocks, funds, or currencies

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md) | Closing prices only, or the overall trend |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Just a start and an end value; draw floating bars with [start, end] |

## API Reference

### CandlestickChart

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly CandlestickPoint[]` | — | Price points from oldest to newest |
| `tone?` | `TileTone` | — | Card tone behind the chart, for matching text and grid colors |
| `showVolume?` | `boolean` | — | Volume bars along the bottom; on by default when the data has a volume |
| `averages?` | `readonly { period: number; hue?: Hue }[]` | — | Moving average lines, e.g. `[{ period: 5 }, { period: 20 }]` |
| `upHue?` | `Hue` | — | Color of rising candles; follows `TREND_HUES` by default |
| `downHue?` | `Hue` | — | Color of falling candles; follows `TREND_HUES` by default |
| `precision?` | `number` | `2` | Decimal places of the prices |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x`, horizontal at `y`, e.g. a cost or stop price |
| `showGrid?` | `boolean` | `true` | Shows the horizontal grid lines |
| `showXAxis?` | `boolean` | `true` | Shows the X axis labels |
| `showYAxis?` | `boolean` | `true` | Shows the Y axis labels |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | Width of the Y axis in px, or `'auto'` to fit the labels |
| `showTooltip?` | `boolean` | `true` | Shows a tooltip on hover |
| `brush?` | `boolean \| Omit<ChartBrushProps, 'dataKey'>` | `false` | Range slider below the chart; pass an object for the initial range, height and `onChange` |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom in; a reset button appears while zoomed |
| `syncId?` | `string \| number` | — | Charts with the same id share the hovered position and the brush range |
| `xTickFormatter?` | `(value: unknown) => string` | — | Formats the time labels on the X axis and the range slider |
| `volumeFormatter?` | `(value: number) => string` | `compact` | Formats the volume in the tooltip |
| `onPointClick?` | `(point: CandlestickPoint, index: number) => void` | — | Called with the candle and its index when a position is clicked |

### Types

**`CandlestickPoint`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | Position on the X axis: a date, week or time |
| `open` | `number` | Yes | — |
| `high` | `number` | Yes | — |
| `low` | `number` | Yes | — |
| `close` | `number` | Yes | — |
| `volume` | `number` | No | — |
