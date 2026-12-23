# SparkChart

> Axis-free sparkline chart designed to sit inside cards.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/spark-chart
```

- **Registry JSON**: `/r/spark-chart.json`
- **Import Path**: `@/components/ui/spark-chart`
- **Exports**: `SparkChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- Minimal axis-free trend sparkline inside metric cards, table rows, or lists

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](/llms/components/line-chart.md) | Axis ticks, legends, and interactive point tooltips |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### SparkChart

Extends: `Omit<React.ComponentProps<'div'>, 'children' | 'color'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `SparkChartDataItem[]` | — | — |
| `variant?` | `'line' \| 'area' \| 'bar'` | `'line'` | — |
| `color?` | `string` | — | Main color; takes precedence over hue |
| `hue?` | `Hue` | — | — |
| `mutedColor?` | `string` | — | Color of bars other than the last in a bar sparkline |
| `highlightLast?` | `boolean` | `true` | — |
| `curve?` | `'monotone' \| 'natural' \| 'linear'` | `'monotone'` | — |
| `strokeWidth?` | `number` | `2.4` | — |
| `label?` | `string` | `'数值'` | — |
| `unit?` | `string` | — | — |
| `showTooltip?` | `boolean` | `true` | — |
| `zeroBaseline?` | `boolean` | `false` | Start the value axis at 0 instead of fitting it to the data; bars always start at 0 |
| `valueFormatter?` | `(value: number \| string) => React.ReactNode` | — | — |
| `tone?` | `TileTone` | — | — |
| `animate?` | `boolean` | `true` | — |

## Source Code

```tsx
import * as React from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  BarChart as RechartsBarChart,
  Line,
  LineChart as RechartsLineChart,
  Rectangle,
  YAxis,
  type BarShapeProps,
} from 'recharts'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'

export interface SparkChartProps extends Omit<React.ComponentProps<'div'>, 'children' | 'color'> {
  data: SparkChartDataItem[]
  variant?: 'line' | 'area' | 'bar'
  /** Main color; takes precedence over hue */
  color?: string
  hue?: Hue
  /** Color of bars other than the last in a bar sparkline */
  mutedColor?: string
  highlightLast?: boolean
  curve?: 'monotone' | 'natural' | 'linear'
  strokeWidth?: number
  label?: string
  unit?: string
  showTooltip?: boolean
  /** Start the value axis at 0 instead of fitting it to the data; bars always start at 0 */
  zeroBaseline?: boolean
  valueFormatter?: (value: number | string) => React.ReactNode
  tone?: TileTone
  animate?: boolean
}

// Leaves a little room under the lowest point, so an area keeps some fill there.
function fitDomain([min, max]: readonly [number, number]): [number, number] {
  return min === max ? [min - 1, max + 1] : [min - (max - min) * 0.2, max]
}

export type SparkChartDataItem = number | { label?: string; value: number }

export function SparkChart({
  data,
  variant = 'line',
  color,
  hue,
  mutedColor,
  highlightLast = true,
  curve = 'monotone',
  strokeWidth = 2.4,
  label = '数值',
  unit,
  showTooltip = true,
  zeroBaseline = false,
  valueFormatter,
  tone,
  animate = true,
  className,
  ...props
}: SparkChartProps) {
  const uid = React.useId().replace(/:/g, '')
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const accent = color ?? (hue ? HUE_PALETTES[hue][500] : theme.tile.accent)
  const muted = mutedColor ?? (hue ? HUE_PALETTES[hue][100] : theme.tile.mutedBar)

  const normalized = React.useMemo(
    () =>
      data.map((d, idx) =>
        typeof d === 'number'
          ? { label: `#${idx + 1}`, value: d }
          : { label: d.label ?? `#${idx + 1}`, value: d.value },
      ),
    [data],
  )

  const config = React.useMemo<ChartConfig>(
    () => ({ value: { label, color: accent, unit } }),
    [label, accent, unit],
  )

  const tooltip = showTooltip ? (
    <ChartTooltip
      allowEscapeViewBox={{ x: false, y: true }}
      offset={8}
      cursor={
        variant === 'bar'
          ? { fill: theme.cursorFill, radius: 4 }
          : { stroke: theme.cursorStroke, strokeWidth: 1, strokeDasharray: '3 3' }
      }
      content={
        <ChartTooltipContent
          surface="ink"
          compact
          hideLabel={normalized.every((d, i) => d.label === `#${i + 1}`)}
          valueFormatter={valueFormatter ? (v) => valueFormatter(v) : undefined}
        />
      }
    />
  ) : null

  const valueAxis = zeroBaseline ? null : <YAxis hide domain={fitDomain} />
  const lastIdx = normalized.length - 1
  const chart =
    variant === 'bar' ? (
      <RechartsBarChart
        data={normalized}
        barCategoryGap="18%"
        margin={{ top: 2, right: 0, bottom: 0, left: 0 }}
      >
        {tooltip}
        <Bar
          dataKey="value"
          name={label}
          fill={accent}
          radius={[3, 3, 2, 2]}
          shape={(barProps: BarShapeProps) => (
            <Rectangle
              {...barProps}
              fill={!highlightLast || barProps.index === lastIdx ? accent : muted}
            />
          )}
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
      </RechartsBarChart>
    ) : variant === 'area' ? (
      <RechartsAreaChart
        data={normalized}
        margin={{ top: 3, right: 2, bottom: 2, left: 2 }}
      >
        <defs>
          <linearGradient id={`glaze-spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity={0.26} />
            <stop offset="100%" stopColor={accent} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        {valueAxis}
        {tooltip}
        <Area
          type={curve}
          dataKey="value"
          name={label}
          stroke={accent}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill={`url(#glaze-spark-${uid})`}
          dot={false}
          activeDot={{ r: 3.5, fill: accent, stroke: theme.tile.bg, strokeWidth: 1.5 }}
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
      </RechartsAreaChart>
    ) : (
      <RechartsLineChart
        data={normalized}
        margin={{ top: 3, right: 2, bottom: 3, left: 2 }}
      >
        {valueAxis}
        {tooltip}
        <Line
          type={curve}
          dataKey="value"
          name={label}
          stroke={accent}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          dot={false}
          activeDot={{ r: 3.5, fill: accent, stroke: theme.tile.bg, strokeWidth: 1.5 }}
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
      </RechartsLineChart>
    )

  return (
    <ChartContainer
      config={config}
      tone={tone}
      className={cn('aspect-auto h-9', className)}
      {...props}
    >
      {chart}
    </ChartContainer>
  )
}
```
