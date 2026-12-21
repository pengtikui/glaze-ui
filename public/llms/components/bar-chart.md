# BarChart

> Vertical and horizontal bar chart supporting grouped and stacked layouts.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/bar-chart
```

- **Registry JSON**: `/r/bar-chart.json`
- **Import Path**: `@/components/ui/bar-chart`
- **Exports**: `BarChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- Discrete category comparisons, grouped/stacked bars, or horizontal rankings (layout="vertical")

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](/llms/components/line-chart.md) | Dense time series (> 20 points) focused on continuous slope |
| [WaterfallChart](/llms/components/waterfall-chart.md) | Positive and negative step changes from opening to closing totals |
| [BulletChart](/llms/components/bullet-chart.md) | Single metric compared against a target line and threshold bands |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### BarChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | — |
| `xKey` | `string` | — | — |
| `series` | `BarSeries[]` | — | — |
| `config?` | `ChartConfig` | — | — |
| `tone?` | `TileTone` | — | — |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | 'vertical' renders upright columns; 'horizontal' renders left-to-right bars |
| `stacked?` | `boolean` | `false` | — |
| `barSize?` | `number` | — | — |
| `barGap?` | `number` | `6` | — |
| `barCategoryGap?` | `number \| string` | `'22%'` | — |
| `radius?` | `number \| [number, number, number, number]` | — | — |
| `highlightKey?` | `string` | — | Boolean property on each data item to highlight that bar (other bars use mutedColor) |
| `highlightIndex?` | `number` | — | Index of a single bar to highlight (other bars use mutedColor) |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `false` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `referenceLine?` | `{ value: number; label?: string; color?: string }` | — | — |
| `xTickFormatter?` | `(value: unknown) => string` | — | — |
| `yTickFormatter?` | `(value: unknown) => string` | — | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | — |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `margin?` | `{ top?: number; right?: number; bottom?: number; left?: number }` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Supporting Types

#### `BarSeries`

| Property | Type | Required |
| --- | --- | --- |
| `dataKey` | `string` | Yes |
| `label` | `string` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `mutedColor` | `string` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Rectangle,
  ReferenceLine,
  XAxis,
  YAxis,
  type BarShapeProps,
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

export interface BarChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly object[]
  xKey: string
  series: BarSeries[]
  config?: ChartConfig
  tone?: TileTone
  /** 'vertical' renders upright columns; 'horizontal' renders left-to-right bars */
  orientation?: 'vertical' | 'horizontal'
  stacked?: boolean
  barSize?: number
  barGap?: number
  barCategoryGap?: number | string
  radius?: number | [number, number, number, number]
  /** Boolean property on each data item to highlight that bar (other bars use mutedColor) */
  highlightKey?: string
  /** Index of a single bar to highlight (other bars use mutedColor) */
  highlightIndex?: number
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  referenceLine?: { value: number; label?: string; color?: string }
  xTickFormatter?: (value: unknown) => string
  yTickFormatter?: (value: unknown) => string
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
  yAxisWidth?: number | 'auto'
  margin?: { top?: number; right?: number; bottom?: number; left?: number }
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface BarSeries {
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  /** Optional muted color for non-highlighted bars when using highlightKey or highlightIndex */
  mutedColor?: string
}

export function BarChart({
  data,
  xKey,
  series,
  config,
  tone,
  orientation = 'vertical',
  stacked = false,
  barSize,
  barGap = 6,
  barCategoryGap = '22%',
  radius,
  highlightKey,
  highlightIndex,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showTooltip = true,
  showLegend = false,
  interactiveLegend = true,
  referenceLine,
  xTickFormatter,
  yTickFormatter,
  valueFormatter,
  labelFormatter,
  yAxisWidth = 'auto',
  margin,
  animate = true,
  className,
  children,
  ...props
}: BarChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()
  const isHorizontal = orientation === 'horizontal'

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

  const visibleSeries = resolvedSeries.filter((s) => !hiddenKeys.has(s.dataKey))

  const chartMargin = {
    top: margin?.top ?? 8,
    right: margin?.right ?? 10,
    bottom: margin?.bottom ?? (showXAxis ? 0 : 4),
    left: margin?.left ?? 4,
  }

  const a11ySummary = React.useMemo(
    () =>
      data.map((row) => {
        const record = row as Record<string, unknown>
        const label = String(record[xKey] ?? '')
        const parts = visibleSeries
          .filter((s) => record[s.dataKey] !== undefined && record[s.dataKey] !== null)
          .map((s) => `${s.resolvedLabel} ${String(record[s.dataKey])}${s.unit ? ` ${s.unit}` : ''}`)
        return `${label}：${parts.join('，')}`
      }),
    [data, xKey, visibleSeries],
  )

  return (
    <ChartContainer
      config={mergedConfig}
      tone={tone}
      a11ySummary={a11ySummary}
      className={cn('aspect-auto', showLegend ? 'h-63' : 'h-55', className)}
      {...props}
    >
      <RechartsBarChart
        data={data}
        layout={isHorizontal ? 'vertical' : 'horizontal'}
        barGap={barGap}
        barCategoryGap={barCategoryGap}
        margin={chartMargin}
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

        {showGrid && (
          <CartesianGrid
            vertical={isHorizontal}
            horizontal={!isHorizontal}
            stroke={theme.gridColor}
          />
        )}

        {isHorizontal ? (
          <>
            <XAxis
              type="number"
              hide={!showXAxis}
              domain={[0, 'auto']}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tick={{ fill: theme.axisColor }}
              tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
            />
            {showYAxis && (
              <YAxis
                type="category"
                dataKey={xKey}
                width={yAxisWidth}
                axisLine={false}
                tickLine={false}
                tickMargin={6}
                tick={{ fill: theme.axisColor }}
                tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
              />
            )}
          </>
        ) : (
          <>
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
                width={yAxisWidth}
                axisLine={false}
                tickLine={false}
                tickMargin={6}
                tick={{ fill: theme.axisColor }}
                tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
              />
            )}
          </>
        )}

        {referenceLine && (
          <ReferenceLine
            x={isHorizontal ? referenceLine.value : undefined}
            y={!isHorizontal ? referenceLine.value : undefined}
            stroke={referenceLine.color ?? theme.cursorStroke}
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={
              referenceLine.label
                ? {
                    value: referenceLine.label,
                    position: 'insideTopRight',
                    fill: referenceLine.color ?? theme.axisColor,
                    fontSize: 12,
                    fontWeight: 600,
                  }
                : undefined
            }
          />
        )}

        {showTooltip && (
          <ChartTooltip
            cursor={{ fill: theme.cursorFill, radius: 6 }}
            content={
              <ChartTooltipContent valueFormatter={valueFormatter} labelFormatter={labelFormatter} />
            }
          />
        )}

        {resolvedSeries.map((s) => {
          const visIdx = visibleSeries.indexOf(s)
          const isTopOfStack = stacked && visIdx === visibleSeries.length - 1
          const isBottomOfStack = stacked && visIdx === 0
          const computedRadius: number | [number, number, number, number] =
            radius !== undefined
              ? radius
              : stacked
                ? isHorizontal
                  ? isTopOfStack
                    ? [0, 4, 4, 0]
                    : isBottomOfStack
                      ? [0, 0, 0, 0]
                      : [0, 0, 0, 0]
                  : isTopOfStack
                    ? [4, 4, 0, 0]
                    : isBottomOfStack
                      ? [0, 0, 0, 0]
                      : [0, 0, 0, 0]
                : isHorizontal
                  ? [0, 4, 4, 0]
                  : [4, 4, 0, 0]

          const usePerBarFill =
            highlightKey !== undefined ||
            highlightIndex !== undefined ||
            data.some((d) => typeof (d as Record<string, unknown>).fill === 'string')

          return (
            <Bar
              key={s.dataKey}
              hide={visIdx === -1}
              dataKey={s.dataKey}
              name={String(s.resolvedLabel)}
              stackId={stacked ? 'glaze-bar-stack' : undefined}
              fill={s.resolvedColor}
              barSize={barSize}
              maxBarSize={32}
              radius={computedRadius}
              shape={
                usePerBarFill
                  ? (barProps: BarShapeProps) => {
                      const payload = barProps.payload as Record<string, unknown> | undefined
                      const idx = barProps.index
                      let fillColor = s.resolvedColor
                      if (typeof payload?.fill === 'string') {
                        fillColor = payload.fill
                      } else if (highlightKey !== undefined) {
                        fillColor = payload?.[highlightKey]
                          ? s.resolvedColor
                          : (s.mutedColor ?? theme.tile.mutedBar)
                      } else if (highlightIndex !== undefined) {
                        fillColor =
                          idx === highlightIndex
                            ? s.resolvedColor
                            : (s.mutedColor ?? theme.tile.mutedBar)
                      }
                      return <Rectangle {...barProps} fill={fillColor} />
                    }
                  : undefined
              }
              isAnimationActive={shouldAnimate}
              animationDuration={CHART_ANIMATION_DURATION}
              animationEasing={CHART_ANIMATION_EASING}
            />
          )
        })}
        {children}
      </RechartsBarChart>
    </ChartContainer>
  )
}
```
