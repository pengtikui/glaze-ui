# CandlestickChart

> Open-high-low-close candles with optional volume, moving averages, price lines, and a range slider.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/candlestick-chart
```

- **Registry JSON**: `/r/candlestick-chart.json`
- **Import Path**: `@/components/ui/candlestick-chart`
- **Exports**: `CandlestickChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Market data with open, high, low, and close prices, such as stocks, funds, or currencies

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](/llms/components/line-chart.md) | Closing prices only, or the overall trend |
| [BarChart](/llms/components/bar-chart.md) | Just a start and an end value; draw floating bars with [start, end] |

## API Reference

### CandlestickChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly CandlestickPoint[]` | — | — |
| `tone?` | `TileTone` | — | — |
| `showVolume?` | `boolean` | — | Volume bars along the bottom; on by default when the data has a volume |
| `averages?` | `readonly { period: number; hue?: Hue }[]` | — | Moving average lines, e.g. `[{ period: 5 }, { period: 20 }]` |
| `upHue?` | `Hue` | — | Color of rising candles; follows `TREND_HUES` by default |
| `downHue?` | `Hue` | — | Color of falling candles; follows `TREND_HUES` by default |
| `precision?` | `number` | `2` | Decimal places of the prices |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x`, horizontal at `y`, e.g. a cost or stop price |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `true` | — |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `brush?` | `boolean \| Omit<ChartBrushProps, 'dataKey'>` | `false` | Range slider below the chart; pass an object for the initial range, height and `onChange` |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom in; a reset button appears while zoomed |
| `syncId?` | `string \| number` | — | Charts with the same id share the hovered position and the brush range |
| `xTickFormatter?` | `(value: unknown) => string` | — | — |
| `volumeFormatter?` | `(value: number) => string` | `compact` | — |
| `onPointClick?` | `(point: CandlestickPoint, index: number) => void` | — | Called with the candle and its index when a position is clicked |

### Supporting Types

#### `CandlestickPoint`

| Property | Type | Required |
| --- | --- | --- |
| `time` | `string` | Yes |
| `open` | `number` | Yes |
| `high` | `number` | Yes |
| `low` | `number` | Yes |
| `close` | `number` | Yes |
| `volume` | `number` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  Bar,
  CartesianGrid,
  ComposedChart as RechartsComposedChart,
  getNiceTickValues,
  Line,
  XAxis,
  YAxis,
  type BarShapeProps,
} from 'recharts'
import { cn } from 'cn'
import { alpha, HUE_PALETTES, TREND_HUES, type Hue, type TileTone } from '@/lib/tokens'
import {
  ChartBrush,
  ChartContainer,
  ChartMarks,
  ChartTooltip,
  ChartZoom,
  useChartInteraction,
  useChartTheme,
  type ChartAnnotation,
  type ChartBrushProps,
  type ChartConfig,
} from '@/components/ui/chart'

export interface CandlestickPoint {
  /** Position on the X axis: a date, week or time */
  time: string
  open: number
  high: number
  low: number
  close: number
  volume?: number
}

export interface CandlestickChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly CandlestickPoint[]
  tone?: TileTone
  /** Volume bars along the bottom; on by default when the data has a volume */
  showVolume?: boolean
  /** Moving average lines, e.g. `[{ period: 5 }, { period: 20 }]` */
  averages?: readonly { period: number; hue?: Hue }[]
  /** Color of rising candles; follows `TREND_HUES` by default */
  upHue?: Hue
  /** Color of falling candles; follows `TREND_HUES` by default */
  downHue?: Hue
  /** Decimal places of the prices */
  precision?: number
  /** Marker lines: vertical at `x`, horizontal at `y`, e.g. a cost or stop price */
  annotations?: readonly ChartAnnotation[]
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  yAxisWidth?: number | 'auto'
  showTooltip?: boolean
  /** Range slider below the chart; pass an object for the initial range, height and `onChange` */
  brush?: boolean | Omit<ChartBrushProps, 'dataKey'>
  /** Drag across the plot to zoom in; a reset button appears while zoomed */
  zoomable?: boolean
  /** Charts with the same id share the hovered position and the brush range */
  syncId?: string | number
  xTickFormatter?: (value: unknown) => string
  volumeFormatter?: (value: number) => string
  /** Called with the candle and its index when a position is clicked */
  onPointClick?: (point: CandlestickPoint, index: number) => void
}

type Row = CandlestickPoint & { range: [number, number]; [average: `ma${number}`]: number | null }

const AVERAGE_HUES: readonly Hue[] = ['accent', 'peach', 'aqua', 'lilac']

function averageOf(data: readonly CandlestickPoint[], end: number, period: number): number | null {
  if (end + 1 < period) return null
  let sum = 0
  for (let i = end - period + 1; i <= end; i++) sum += data[i]!.close
  return sum / period
}

const compact = (value: number) =>
  value >= 1e8 ? `${(value / 1e8).toFixed(2)}亿` : value >= 1e4 ? `${(value / 1e4).toFixed(1)}万` : value.toLocaleString('en-US')

/** Price candles with optional volume and moving averages */
export function CandlestickChart({
  data,
  tone,
  showVolume,
  averages,
  upHue,
  downHue,
  precision = 2,
  annotations,
  showGrid = true,
  showXAxis = true,
  showYAxis = true,
  yAxisWidth = 'auto',
  showTooltip = true,
  brush = false,
  zoomable = false,
  syncId,
  xTickFormatter,
  volumeFormatter = compact,
  onPointClick,
  className,
  ...props
}: CandlestickChartProps) {
  const theme = useChartTheme(tone)
  const up = (upHue ? HUE_PALETTES[upHue] : TREND_HUES.up)[500]
  const down = (downHue ? HUE_PALETTES[downHue] : TREND_HUES.down)[500]
  const hasVolume = showVolume ?? data.some((d) => d.volume !== undefined)

  const rows = React.useMemo<Row[]>(
    () =>
      data.map((point, idx) => {
        const row: Row = { ...point, range: [point.low, point.high] }
        averages?.forEach((a) => {
          row[`ma${a.period}`] = averageOf(data, idx, a.period)
        })
        return row
      }),
    [data, averages],
  )
  const interaction = useChartInteraction({
    data: rows,
    zoomable,
    onPointClick: onPointClick ? (_, index) => data[index] && onPointClick(data[index], index) : undefined,
  })

  const config: ChartConfig = Object.fromEntries(
    (averages ?? []).map((a, idx) => [
      `ma${a.period}`,
      { label: `MA${a.period}`, hue: a.hue ?? AVERAGE_HUES[idx % AVERAGE_HUES.length] },
    ]),
  )

  // Candles keep to the upper part of the plot when volume bars sit along the bottom
  const domain = ([min, max]: readonly [number, number]): [number, number] => {
    const span = max - min || Math.abs(max) || 1
    return [min - span * (hasVolume ? 0.34 : 0.06), max + span * 0.06]
  }

  const candle = (shape: BarShapeProps) => {
    const point = shape.payload as Row | undefined
    const { x, y, width, height } = shape as { x: number; y: number; width: number; height: number }
    if (!point) return <g />
    const color = point.close >= point.open ? up : down
    const span = point.high - point.low
    const at = (price: number) => (span > 0 ? y + ((point.high - price) / span) * height : y)
    const top = at(Math.max(point.open, point.close))
    const bottom = at(Math.min(point.open, point.close))
    const center = x + width / 2
    return (
      <g>
        <line x1={center} x2={center} y1={y} y2={y + height} stroke={color} strokeWidth={1.25} />
        <rect x={x} y={top} width={width} height={Math.max(1.5, bottom - top)} rx={Math.min(2, width / 4)} fill={color} />
      </g>
    )
  }

  const volumeBar = (shape: BarShapeProps) => {
    const point = shape.payload as Row | undefined
    const { x, y, width, height } = shape as { x: number; y: number; width: number; height: number }
    if (!point || !(height > 0)) return <g />
    return (
      <rect x={x} y={y} width={width} height={height} rx={1.5} fill={alpha(point.close >= point.open ? up : down, 34)} />
    )
  }

  const prices = interaction.data
  const low = Math.min(...prices.map((d) => d.low))
  const high = Math.max(...prices.map((d) => d.high))

  return (
    <ChartContainer
      data-slot="candlestick-chart"
      config={config}
      tone={tone}
      a11ySummary={prices.map(
        (d) =>
          `${d.time}：开 ${d.open.toFixed(precision)}，高 ${d.high.toFixed(precision)}，低 ${d.low.toFixed(precision)}，收 ${d.close.toFixed(precision)}`,
      )}
      className={cn('aspect-auto h-72', className)}
      {...props}
    >
      <RechartsComposedChart
        data={prices}
        syncId={syncId}
        barCategoryGap="24%"
        margin={{ top: 8, right: 4, bottom: 0, left: 4 }}
        {...interaction.handlers}
      >
        {showGrid && <CartesianGrid yAxisId="price" vertical={false} stroke={theme.gridColor} />}
        <XAxis
          dataKey="time"
          hide={!showXAxis}
          axisLine={false}
          tickLine={false}
          tickMargin={8}
          minTickGap={24}
          tick={{ fill: theme.axisColor }}
          tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
        />
        <XAxis xAxisId="volume" dataKey="time" hide />
        <YAxis
          yAxisId="price"
          hide={!showYAxis}
          orientation="right"
          width={yAxisWidth}
          domain={domain}
          ticks={prices.length ? getNiceTickValues([low, high], 5).filter((t) => t >= low - (high - low) * 0.05) : undefined}
          allowDataOverflow
          axisLine={false}
          tickLine={false}
          tickMargin={6}
          tick={{ fill: theme.axisColor }}
          tickFormatter={(v) => Number(v).toFixed(precision)}
        />
        <YAxis yAxisId="volume" hide domain={[0, (max: number) => max * 4.4]} />
        <ChartMarks annotations={annotations} yAxisId="price" />
        {showTooltip && (
          <ChartTooltip
            cursor={{ fill: theme.cursorFill, radius: 6 }}
            content={
              <CandleTooltip
                precision={precision}
                averages={averages}
                config={config}
                colors={{ up, down }}
                volumeFormatter={volumeFormatter}
              />
            }
          />
        )}
        {hasVolume && (
          <Bar
            xAxisId="volume"
            yAxisId="volume"
            dataKey="volume"
            maxBarSize={18}
            shape={volumeBar}
            isAnimationActive={false}
          />
        )}
        <Bar yAxisId="price" dataKey="range" maxBarSize={18} shape={candle} isAnimationActive={false} />
        {averages?.map((a, idx) => (
          <Line
            key={a.period}
            yAxisId="price"
            type="monotone"
            dataKey={`ma${a.period}`}
            stroke={HUE_PALETTES[a.hue ?? AVERAGE_HUES[idx % AVERAGE_HUES.length]!][500]}
            strokeWidth={1.5}
            dot={false}
            activeDot={false}
            isAnimationActive={false}
          />
        ))}
        {brush && (
          <ChartBrush dataKey="time" tickFormatter={xTickFormatter} {...(brush === true ? undefined : brush)} />
        )}
        {zoomable && <ChartZoom interaction={interaction} yAxisId="price" />}
      </RechartsComposedChart>
    </ChartContainer>
  )
}

function CandleTooltip({
  active,
  payload,
  precision,
  averages,
  config,
  colors,
  volumeFormatter,
}: {
  active?: boolean
  payload?: readonly { payload?: Row }[]
  precision: number
  averages?: CandlestickChartProps['averages']
  config: ChartConfig
  colors: { up: string; down: string }
  volumeFormatter: (value: number) => string
}) {
  const point = active ? payload?.[0]?.payload : undefined
  if (!point) return null
  const change = point.open ? ((point.close - point.open) / point.open) * 100 : 0
  const rows: [string, React.ReactNode, string?][] = [
    ['开', point.open.toFixed(precision)],
    ['高', point.high.toFixed(precision)],
    ['低', point.low.toFixed(precision)],
    ['收', point.close.toFixed(precision)],
    ['涨跌', `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`, change >= 0 ? colors.up : colors.down],
  ]
  if (point.volume !== undefined) rows.push(['量', volumeFormatter(point.volume)])
  averages?.forEach((a) => {
    const value = point[`ma${a.period}`]
    const hue = config[`ma${a.period}`]?.hue
    if (typeof value === 'number') rows.push([`MA${a.period}`, value.toFixed(precision), hue && HUE_PALETTES[hue][500]])
  })
  return (
    <div className="glaze-elevated min-w-36 rounded-inner border border-glaze-n100 bg-glaze-n0 px-3.5 py-2.5 text-xs text-glaze-n900 tabular-nums shadow-glaze-overlay">
      <div className="mb-1.5 font-semibold text-glaze-n700">{point.time}</div>
      <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        {rows.map(([label, value, color]) => (
          <React.Fragment key={label}>
            <span className="text-glaze-n700">{label}</span>
            <span className="text-right font-glaze-display font-bold" style={{ color }}>
              {value}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
```
