# PieChart

> Pie and donut chart.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/pie-chart
```

- **Registry JSON**: `/r/pie-chart.json`
- **Import Path**: `@/components/ui/pie-chart`
- **Exports**: `PieChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Part-to-whole proportions across 2–6 categories (donut style with centered total recommended)

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](/llms/components/bar-chart.md) | More than 6 categories or precise comparison of close values |
| [TreemapChart](/llms/components/treemap-chart.md) | Many categories or hierarchical part-to-whole proportions |
| [RadialChart](/llms/components/radial-chart.md) | Completion percentage toward a single goal rather than a full category split |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### PieChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `PieChartItem[]` | — | — |
| `variant?` | `'donut' \| 'pie'` | `'donut'` | Donut or solid pie chart |
| `tone?` | `TileTone` | — | — |
| `innerRadius?` | `number \| string` | — | — |
| `outerRadius?` | `number \| string` | `'88%'` | — |
| `paddingAngle?` | `number` | — | — |
| `cornerRadius?` | `number` | — | — |
| `centerValue?` | `React.ReactNode` | — | Main value in the donut center |
| `centerLabel?` | `React.ReactNode` | — | Caption below the center value |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. a custom ChartTooltip |

### Supporting Types

#### `PieChartItem`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `display` | `string` | No |

## Source Code

```tsx
import * as React from 'react'
import { Pie, PieChart as RechartsPieChart } from 'recharts'
import { cn } from 'cn'
import { DATAVIZ_PALETTES, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartCenter,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  chartLegendOrder,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'

export interface PieChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: PieChartItem[]
  /** Donut or solid pie chart */
  variant?: 'donut' | 'pie'
  tone?: TileTone
  innerRadius?: number | string
  outerRadius?: number | string
  paddingAngle?: number
  cornerRadius?: number
  /** Main value in the donut center */
  centerValue?: React.ReactNode
  /** Caption below the center value */
  centerLabel?: React.ReactNode
  showTooltip?: boolean
  showLegend?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. a custom ChartTooltip */
  children?: React.ReactNode
}

export interface PieChartItem {
  name: string
  value: number
  color?: string
  hue?: Hue
  display?: string
}

export function PieChart({
  data,
  variant = 'donut',
  tone,
  innerRadius,
  outerRadius = '88%',
  paddingAngle,
  cornerRadius,
  centerValue,
  centerLabel,
  showTooltip = true,
  showLegend = false,
  valueFormatter,
  animate = true,
  className,
  children,
  ...props
}: PieChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const isDonut = variant === 'donut'

  const resolvedData = React.useMemo(
    () =>
      data.map((item, idx) => ({
        ...item,
        fill:
          item.color ??
          (item.hue ? HUE_PALETTES[item.hue][500] : undefined) ??
          DATAVIZ_PALETTES.series[idx % DATAVIZ_PALETTES.series.length],
      })),
    [data],
  )

  const config = React.useMemo<ChartConfig>(() => {
    const out: ChartConfig = {}
    resolvedData.forEach((d) => {
      out[d.name] = { label: d.name, color: d.fill }
    })
    return out
  }, [resolvedData])

  const a11ySummary = React.useMemo(() => {
    const total = resolvedData.reduce((s, d) => s + d.value, 0)
    return resolvedData.map((d) => {
      const pct = total > 0 ? Math.round((d.value / total) * 100) : 0
      return `${d.name}：${d.display ?? d.value.toLocaleString()}（${pct}%）`
    })
  }, [resolvedData])

  return (
    <ChartContainer
      config={config}
      tone={tone}
      a11ySummary={a11ySummary}
      className={cn('aspect-auto', showLegend ? 'h-62.5' : 'h-55', className)}
      {...props}
    >
      <RechartsPieChart>
        {showTooltip && (
          <ChartTooltip content={<ChartTooltipContent hideLabel valueFormatter={valueFormatter} />} />
        )}
        {showLegend && (
          <ChartLegend
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{ left: 0, width: '100%' }}
            itemSorter={chartLegendOrder(data.map((d) => d.name))}
            content={<ChartLegendContent />}
          />
        )}
        <Pie
          data={resolvedData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          startAngle={90}
          endAngle={-270}
          innerRadius={innerRadius ?? (isDonut ? '65%' : 0)}
          outerRadius={outerRadius}
          paddingAngle={paddingAngle ?? (isDonut ? 3 : 1.5)}
          cornerRadius={cornerRadius ?? (isDonut ? 6 : 3)}
          stroke="none"
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
        {isDonut && (centerValue !== undefined || centerLabel !== undefined) && (
          <ChartCenter>
            {centerValue !== undefined && (
              <span
                className="font-glaze-display text-3xl leading-8 font-bold tracking-tight"
                style={{ color: theme.tile.ink }}
              >
                {centerValue}
              </span>
            )}
            {centerLabel !== undefined && (
              <span className="mt-0.5 text-xs font-medium" style={{ color: theme.axisColor }}>
                {centerLabel}
              </span>
            )}
          </ChartCenter>
        )}
        {children}
      </RechartsPieChart>
    </ChartContainer>
  )
}
```
