# WaterfallChart

> Waterfall bridge chart with cumulative totals colored by trend direction.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/waterfall-chart
```

- **Registry JSON**: `/r/waterfall-chart.json`
- **Import Path**: `@/components/ui/waterfall-chart`
- **Exports**: `WaterfallChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Profit bridges, ARR movements, or budget breakdowns showing opening balance, positive/negative deltas, and closing total

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](/llms/components/bar-chart.md) | Independent categories without cumulative bridging |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### WaterfallChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly WaterfallItem[]` | — | — |
| `totalHue?` | `Hue` | `'accent'` | Hue of total bars, defaults to the accent |
| `tone?` | `TileTone` | — | — |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `false` | — |
| `showLegend?` | `boolean` | `true` | — |
| `showLabels?` | `boolean` | `true` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `yTickFormatter?` | `(value: unknown) => string` | — | — |
| `valueFormatter?` | `(value: number, kind?: 'up' \| 'down' \| 'total') => string` | — | — |
| `animate?` | `boolean` | `true` | — |

### Supporting Types

#### `WaterfallItem`

| Property | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `number` | No |
| `isTotal` | `boolean` | No |
| `hue` | `Hue` | No |

#### `WaterfallRow`

| Property | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `range` | `[number, number]` | Yes |
| `start` | `number` | Yes |
| `end` | `number` | Yes |
| `raw` | `number` | Yes |
| `kind` | `'up' \| 'down' \| 'total'` | Yes |
| `fill` | `string` | Yes |
| `textColor` | `string` | Yes |
| `formatted` | `string` | Yes |

## Source Code

```tsx
import * as React from 'react'
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from 'cn'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartContainer,
  ChartTooltip,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'
import { HUE_PALETTES, TREND_HUES, type Hue, type TileTone } from '@/lib/tokens'

export interface WaterfallItem {
  label: string
  /** Change amount; when isTotal is true, omit it (accumulated automatically) or pass it explicitly */
  value?: number
  /** Marks a total bar (starts from 0) */
  isTotal?: boolean
  hue?: Hue
}

export interface WaterfallChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly WaterfallItem[]
  /** Hue of total bars, defaults to the accent */
  totalHue?: Hue
  tone?: TileTone
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showLegend?: boolean
  showLabels?: boolean
  showTooltip?: boolean
  yTickFormatter?: (value: unknown) => string
  valueFormatter?: (value: number, kind?: 'up' | 'down' | 'total') => string
  animate?: boolean
}

interface WaterfallRow {
  label: string
  range: [number, number]
  start: number
  end: number
  raw: number
  kind: 'up' | 'down' | 'total'
  fill: string
  textColor: string
  formatted: string
}

interface WaterfallBarShapeProps {
  x?: number
  y?: number
  width?: number
  height?: number
  payload?: WaterfallRow
  showLabels: boolean
}

function WaterfallBarShape({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  payload,
  showLabels,
}: WaterfallBarShapeProps) {
  if (!payload || width <= 0) return null
  const rectY = height >= 0 ? y : y + height
  const rectH = Math.max(3, Math.abs(height))
  const r = Math.min(8, width / 2, rectH / 2)

  return (
    <g>
      <rect
        x={x}
        y={rectY}
        width={width}
        height={rectH}
        rx={r}
        ry={r}
        fill={payload.fill}
      />
      {showLabels && (
        <text
          x={x + width / 2}
          y={rectY - 7}
          textAnchor="middle"
          fill={payload.textColor}
          fontSize={11}
          fontWeight={700}
          style={{ pointerEvents: 'none', fontVariantNumeric: 'tabular-nums' }}
        >
          {payload.formatted}
        </text>
      )}
    </g>
  )
}

function WaterfallTooltipBox({
  active,
  payload,
  valueFormatter,
}: {
  active?: boolean
  payload?: readonly { payload?: WaterfallRow }[]
  valueFormatter?: (value: number, kind?: 'up' | 'down' | 'total') => string
}) {
  if (!active || !payload?.length) return null
  const row = payload[0]?.payload
  if (!row) return null
  const cumulative = valueFormatter ? valueFormatter(row.end, 'total') : row.end.toLocaleString()

  return (
    <div className="rounded-overlay border border-glaze-n100 bg-glaze-n0 px-3 py-2 text-xs text-glaze-n900 shadow-glaze-overlay">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: row.fill }} />
        <span className="font-semibold">{row.label}</span>
      </div>
      <div className="mt-1 flex flex-col gap-0.5 font-glaze-mono tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="text-glaze-n500">{row.kind === 'total' ? '汇总' : '本期变动'}</span>
          <span className="font-bold" style={{ color: row.textColor }}>
            {row.formatted}
          </span>
        </div>
        {row.kind !== 'total' && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-glaze-n500">变动后累计</span>
            <span className="font-semibold text-glaze-n900">{cumulative}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export function WaterfallChart({
  data,
  totalHue = 'accent',
  tone,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showLegend = true,
  showLabels = true,
  showTooltip = true,
  yTickFormatter,
  valueFormatter,
  animate = true,
  className,
  ...props
}: WaterfallChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)

  const formatSigned = React.useCallback(
    (raw: number, kind: 'up' | 'down' | 'total') => {
      if (valueFormatter) return valueFormatter(raw, kind)
      const prefix = kind === 'total' ? '' : raw > 0 ? '+' : ''
      return `${prefix}${raw.toLocaleString()}`
    },
    [valueFormatter],
  )

  const rows = React.useMemo<WaterfallRow[]>(() => {
    let running = 0
    return data.map((item) => {
      if (item.isTotal) {
        const total = item.value ?? running
        running = total
        const hue = item.hue ?? totalHue
        return {
          label: item.label,
          range: [Math.min(0, total), Math.max(0, total)],
          start: 0,
          end: total,
          raw: total,
          kind: 'total',
          fill: HUE_PALETTES[hue][500],
          textColor: theme.isDark ? theme.tile.ink : HUE_PALETTES[hue][700],
          formatted: formatSigned(total, 'total'),
        }
      }
      const val = item.value ?? 0
      const start = running
      const end = running + val
      running = end
      const kind = val >= 0 ? 'up' : 'down'
      const palette = item.hue ? HUE_PALETTES[item.hue] : kind === 'up' ? TREND_HUES.up : TREND_HUES.down
      return {
        label: item.label,
        range: [Math.min(start, end), Math.max(start, end)],
        start,
        end,
        raw: val,
        kind,
        fill: palette[500],
        textColor: palette[700],
        formatted: formatSigned(val, kind),
      }
    })
  }, [data, totalHue, theme.isDark, theme.tile.ink, formatSigned])

  const config = React.useMemo<ChartConfig>(
    () => ({
      range: { label: '金额', color: HUE_PALETTES[totalHue][500] },
    }),
    [totalHue],
  )

  const legendItems = [
    { label: '增加', color: TREND_HUES.up[500] },
    { label: '减少', color: TREND_HUES.down[500] },
    { label: '汇总', color: HUE_PALETTES[totalHue][500] },
  ]

  const a11ySummary = React.useMemo(
    () =>
      rows.map((r) =>
        r.kind === 'total'
          ? `${r.label}：汇总 ${r.formatted}`
          : `${r.label}：${r.formatted}（累计 ${formatSigned(r.end, 'total')}）`,
      ),
    [rows, formatSigned],
  )

  return (
    <div data-slot="waterfall-chart" className={cn('mx-auto flex w-full flex-col gap-2', className)} {...props}>
      {showLegend && (
        <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: theme.axisColor }}>
          {legendItems.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      )}

      <ChartContainer config={config} tone={tone} a11ySummary={a11ySummary} className="aspect-auto h-60">
        <RechartsBarChart
          data={rows}
          margin={{ top: showLabels ? 24 : 10, right: 12, bottom: 0, left: showYAxis ? 4 : 12 }}
        >
          {showGrid && (
            <CartesianGrid vertical={false} stroke={theme.gridColor} />
          )}
          {showXAxis && (
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tick={{ fill: theme.axisColor }}
            />
          )}
          {showYAxis && (
            <YAxis
              axisLine={false}
              tickLine={false}
              tickMargin={6}
              domain={[
                0,
                (dataMax: number) => {
                  const padded = dataMax * 1.12
                  const step = Math.pow(10, Math.max(0, Math.floor(Math.log10(Math.max(padded, 1))) - 1)) * 2
                  return Math.ceil(padded / step) * step
                },
              ]}
              tick={{ fill: theme.axisColor }}
              tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
            />
          )}
          <ReferenceLine y={0} stroke={theme.gridColor} />
          {showTooltip && (
            <ChartTooltip
              cursor={{ fill: theme.cursorFill }}
              content={<WaterfallTooltipBox valueFormatter={valueFormatter} />}
            />
          )}
          <Bar
            dataKey="range"
            maxBarSize={38}
            shape={<WaterfallBarShape showLabels={showLabels} />}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          />
        </RechartsBarChart>
      </ChartContainer>
    </div>
  )
}
```
