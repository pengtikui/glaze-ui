# ComposedChart

> Mixed bar, line, and area chart with dual Y-axis support.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/composed-chart
```

- **Registry JSON**: `/r/composed-chart.json`
- **Import Path**: `@/components/ui/composed-chart`
- **Exports**: `ComposedChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- Combining mixed series types or dual-axis scales in one chart (e.g. revenue bars + margin line)

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](/llms/components/bar-chart.md) | All series share the same unit and bar representation |
| [LineChart](/llms/components/line-chart.md) | All series share the same unit as trend lines |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### ComposedChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | — |
| `xKey` | `string` | — | — |
| `series` | `ComposedSeries[]` | — | — |
| `config?` | `ChartConfig` | — | — |
| `tone?` | `TileTone` | — | — |
| `curve?` | `'monotone' \| 'natural' \| 'linear'` | `'monotone'` | — |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `true` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `true` | — |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `xTickFormatter?` | `(value: unknown) => string` | — | — |
| `leftYTickFormatter?` | `(value: unknown) => string` | — | — |
| `rightYTickFormatter?` | `(value: unknown) => string` | — | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `leftYAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `rightYAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Supporting Types

#### `ComposedSeries`

| Property | Type | Required |
| --- | --- | --- |
| `type` | `'bar' \| 'line' \| 'area'` | Yes |
| `dataKey` | `string` | Yes |
| `label` | `string` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `yAxisId` | `'left' \| 'right'` | No |
| `stackId` | `string` | No |
| `dashed` | `boolean` | No |
| `barSize` | `number` | No |
| `strokeWidth` | `number` | No |
| `fillOpacity` | `number` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart as RechartsComposedChart,
  Line,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from 'cn'
import type { Hue, TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  chartLegendOrder,
  resolveSeriesColor,
  useChartAnimate,
  useChartHiddenKeys,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'

export interface ComposedChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly object[]
  xKey: string
  series: ComposedSeries[]
  config?: ChartConfig
  tone?: TileTone
  curve?: 'monotone' | 'natural' | 'linear'
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  xTickFormatter?: (value: unknown) => string
  leftYTickFormatter?: (value: unknown) => string
  rightYTickFormatter?: (value: unknown) => string
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  leftYAxisWidth?: number | 'auto'
  rightYAxisWidth?: number | 'auto'
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface ComposedSeries {
  type: 'bar' | 'line' | 'area'
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  yAxisId?: 'left' | 'right'
  stackId?: string
  dashed?: boolean
  barSize?: number
  strokeWidth?: number
  fillOpacity?: number
}

export function ComposedChart({
  data,
  xKey,
  series,
  config,
  tone,
  curve = 'monotone',
  showGrid = true,
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showLegend = true,
  interactiveLegend = true,
  xTickFormatter,
  leftYTickFormatter,
  rightYTickFormatter,
  valueFormatter,
  leftYAxisWidth = 'auto',
  rightYAxisWidth = 'auto',
  animate = true,
  className,
  children,
  ...props
}: ComposedChartProps) {
  const uid = React.useId().replace(/:/g, '')
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()

  const hasRightAxis = series.some((s) => s.yAxisId === 'right')

  const resolvedSeries = React.useMemo(
    () =>
      series.map((s, idx) => ({
        ...s,
        resolvedColor: resolveSeriesColor(s.dataKey, idx, config, s.color, s.hue),
        resolvedLabel: s.label ?? config?.[s.dataKey]?.label ?? s.dataKey,
      })),
    [series, config],
  )

  const mergedConfig = React.useMemo<ChartConfig>(() => {
    const out: ChartConfig = { ...config }
    resolvedSeries.forEach((s) => {
      out[s.dataKey] = {
        ...out[s.dataKey],
        label: s.resolvedLabel,
        color: s.resolvedColor,
        unit: s.unit ?? out[s.dataKey]?.unit,
      }
    })
    return out
  }, [config, resolvedSeries])

  const a11ySummary = React.useMemo(
    () =>
      data.map((row) => {
        const record = row as Record<string, unknown>
        const label = String(record[xKey] ?? '')
        const parts = resolvedSeries
          .filter((s) => !hiddenKeys.has(s.dataKey) && record[s.dataKey] !== undefined)
          .map((s) => `${s.resolvedLabel} ${String(record[s.dataKey])}${s.unit ? ` ${s.unit}` : ''}`)
        return `${label}：${parts.join('，')}`
      }),
    [data, xKey, resolvedSeries, hiddenKeys],
  )

  return (
    <ChartContainer
      config={mergedConfig}
      tone={tone}
      a11ySummary={a11ySummary}
      className={cn('aspect-auto', showLegend ? 'h-68' : 'h-60', className)}
      {...props}
    >
      <RechartsComposedChart
        data={data}
        margin={{ top: 8, right: hasRightAxis ? 8 : 10, bottom: 0, left: 6 }}
      >
        {showLegend && (
          <ChartLegend
            verticalAlign="top"
            align="left"
            wrapperStyle={{ top: 0, left: 0, width: '100%' }}
            itemSorter={chartLegendOrder(series.map((s) => s.dataKey))}
            content={<ChartLegendContent onToggleKey={interactiveLegend ? toggleKey : undefined} />}
          />
        )}

        <defs>
          {resolvedSeries
            .filter((s) => s.type === 'area')
            .map((s) => (
              <linearGradient
                key={s.dataKey}
                id={`glaze-composed-${uid}-${s.dataKey}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.resolvedColor} stopOpacity={s.fillOpacity ?? 0.24} />
                <stop offset="96%" stopColor={s.resolvedColor} stopOpacity={0.01} />
              </linearGradient>
            ))}
        </defs>

        {showGrid && (
          <CartesianGrid
            vertical={false}
            stroke={theme.gridColor}
          />
        )}

        {showXAxis && (
          <XAxis
            dataKey={xKey}
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            tick={{ fill: theme.axisColor }}
            tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
          />
        )}

        {showYAxis && (
          <YAxis
            yAxisId="left"
            width={leftYAxisWidth}
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={leftYTickFormatter ? (v) => leftYTickFormatter(v) : undefined}
          />
        )}

        {showYAxis && hasRightAxis && (
          <YAxis
            yAxisId="right"
            orientation="right"
            width={rightYAxisWidth}
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={rightYTickFormatter ? (v) => rightYTickFormatter(v) : undefined}
          />
        )}

        {showTooltip && (
          <ChartTooltip
            cursor={{ fill: theme.cursorFill, radius: 6 }}
            content={<ChartTooltipContent valueFormatter={valueFormatter} />}
          />
        )}

        {resolvedSeries.map((s) => {
          const hide = hiddenKeys.has(s.dataKey)
          const yAxisId = s.yAxisId ?? 'left'
          if (s.type === 'bar') {
            return (
              <Bar
                key={s.dataKey}
                hide={hide}
                yAxisId={yAxisId}
                dataKey={s.dataKey}
                name={String(s.resolvedLabel)}
                stackId={s.stackId}
                fill={s.resolvedColor}
                barSize={s.barSize ?? 20}
                radius={[4, 4, 0, 0]}
                isAnimationActive={shouldAnimate}
                animationDuration={CHART_ANIMATION_DURATION}
                animationEasing={CHART_ANIMATION_EASING}
              />
            )
          }
          if (s.type === 'area') {
            return (
              <Area
                key={s.dataKey}
                hide={hide}
                yAxisId={yAxisId}
                type={curve}
                dataKey={s.dataKey}
                name={String(s.resolvedLabel)}
                stackId={s.stackId}
                stroke={s.resolvedColor}
                strokeWidth={s.strokeWidth ?? 2}
                strokeDasharray={s.dashed ? '5 4' : undefined}
                fill={`url(#glaze-composed-${uid}-${s.dataKey})`}
                dot={false}
                activeDot={{ r: 4, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
                isAnimationActive={shouldAnimate}
                animationDuration={CHART_ANIMATION_DURATION}
                animationEasing={CHART_ANIMATION_EASING}
              />
            )
          }
          return (
            <Line
              key={s.dataKey}
              hide={hide}
              yAxisId={yAxisId}
              type={curve}
              dataKey={s.dataKey}
              name={String(s.resolvedLabel)}
              stroke={s.resolvedColor}
              strokeWidth={s.strokeWidth ?? 2}
              strokeDasharray={s.dashed ? '5 4' : undefined}
              strokeLinecap="round"
              dot={{ r: 3.5, fill: theme.tile.bg, stroke: s.resolvedColor, strokeWidth: 2 }}
              activeDot={{ r: 4.5, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
              isAnimationActive={shouldAnimate}
              animationDuration={CHART_ANIMATION_DURATION}
              animationEasing={CHART_ANIMATION_EASING}
            />
          )
        })}
        {children}
      </RechartsComposedChart>
    </ChartContainer>
  )
}
```
