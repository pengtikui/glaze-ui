# ScatterChart

> Scatter plot and bubble chart.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/scatter-chart
```

- **Registry JSON**: `/r/scatter-chart.json`
- **Import Path**: `@/components/ui/scatter-chart`
- **Exports**: `ScatterChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- Correlation, clustering, or bubble sizing (third dimension zKey) across two continuous variables

| Alternative | When to Choose It Instead |
| --- | --- |
| [HeatmapChart](/llms/components/heatmap-chart.md) | Discrete grids (day × hour) focused on density hotspots |
| [LineChart](/llms/components/line-chart.md) | Strictly ordered time data connected to show progression |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### ScatterChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `series` | `ScatterSeries[]` | — | — |
| `xKey` | `string` | — | — |
| `yKey` | `string` | — | — |
| `zKey?` | `string` | — | — |
| `xLabel?` | `string` | — | — |
| `yLabel?` | `string` | — | — |
| `xUnit?` | `string` | — | — |
| `yUnit?` | `string` | — | — |
| `zRange?` | `[number, number]` | `[48, 280]` | — |
| `tone?` | `TileTone` | — | — |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `true` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `true` | — |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `xTickFormatter?` | `(value: unknown) => string` | — | — |
| `yTickFormatter?` | `(value: unknown) => string` | — | — |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Supporting Types

#### `ScatterSeries`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `string` | No |
| `name` | `string` | Yes |
| `data` | `readonly object[]` | Yes |
| `color` | `string` | No |
| `hue` | `Hue` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  CartesianGrid,
  Scatter,
  ScatterChart as RechartsScatterChart,
  XAxis,
  YAxis,
  ZAxis,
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

export interface ScatterChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  series: ScatterSeries[]
  xKey: string
  yKey: string
  zKey?: string
  xLabel?: string
  yLabel?: string
  xUnit?: string
  yUnit?: string
  zRange?: [number, number]
  tone?: TileTone
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  xTickFormatter?: (value: unknown) => string
  yTickFormatter?: (value: unknown) => string
  yAxisWidth?: number | 'auto'
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface ScatterSeries {
  id?: string
  name: string
  data: readonly object[]
  color?: string
  hue?: Hue
}

export function ScatterChart({
  series,
  xKey,
  yKey,
  zKey,
  xLabel,
  yLabel,
  xUnit,
  yUnit,
  zRange = [48, 280],
  tone,
  showGrid = true,
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showLegend = true,
  interactiveLegend = true,
  xTickFormatter,
  yTickFormatter,
  yAxisWidth = 'auto',
  animate = true,
  className,
  children,
  ...props
}: ScatterChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()

  const resolvedSeries = React.useMemo(
    () =>
      series.map((s, idx) => {
        const key = s.id ?? s.name
        return {
          ...s,
          key,
          resolvedColor: resolveSeriesColor(key, idx, undefined, s.color, s.hue),
        }
      }),
    [series],
  )

  const config = React.useMemo<ChartConfig>(() => {
    const out: ChartConfig = {
      [xKey]: { label: xLabel ?? xKey, unit: xUnit },
      [yKey]: { label: yLabel ?? yKey, unit: yUnit },
    }
    resolvedSeries.forEach((s) => {
      out[s.key] = { label: s.name, color: s.resolvedColor }
    })
    return out
  }, [resolvedSeries, xKey, yKey, xLabel, yLabel, xUnit, yUnit])

  return (
    <ChartContainer
      config={config}
      tone={tone}
      className={cn('aspect-auto', showLegend ? 'h-63' : 'h-55', className)}
      {...props}
    >
      <RechartsScatterChart margin={{ top: 10, right: 16, bottom: 4, left: 6 }}>
        {showLegend && (
          <ChartLegend
            verticalAlign="top"
            align="left"
            wrapperStyle={{ top: 0, left: 0, width: '100%' }}
            itemSorter={chartLegendOrder(series.map((s) => s.name))}
            content={<ChartLegendContent onToggleKey={interactiveLegend ? toggleKey : undefined} />}
          />
        )}

        {showGrid && (
          <CartesianGrid stroke={theme.gridColor} strokeDasharray="3 4" />
        )}
        {showXAxis && (
          <XAxis
            type="number"
            dataKey={xKey}
            name={xLabel ?? xKey}
            unit={xUnit}
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            tick={{ fill: theme.axisColor }}
            tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
          />
        )}
        {showYAxis && (
          <YAxis
            type="number"
            dataKey={yKey}
            name={yLabel ?? yKey}
            unit={yUnit}
            width={yAxisWidth}
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
          />
        )}
        {zKey && <ZAxis type="number" dataKey={zKey} range={zRange} />}
        {showTooltip && (
          <ChartTooltip
            cursor={{ strokeDasharray: '3 3', stroke: theme.cursorStroke }}
            content={<ChartTooltipContent hideLabel />}
          />
        )}
        {resolvedSeries.map((s) => (
          <Scatter
            key={s.key}
            hide={hiddenKeys.has(s.name)}
            name={s.name}
            data={s.data}
            fill={s.resolvedColor}
            fillOpacity={0.78}
            stroke={s.resolvedColor}
            strokeWidth={1.5}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          />
        ))}
        {children}
      </RechartsScatterChart>
    </ChartContainer>
  )
}
```
