# PieChart

> Pie and donut chart with two rings, half circles, slice labels, and click to select.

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
| `outerRadius?` | `number \| string` | — | — |
| `paddingAngle?` | `number` | — | — |
| `cornerRadius?` | `number` | — | — |
| `outerData?` | `PieChartItem[]` | — | Items of a second, thinner ring around the main one, e.g. the breakdown of each slice |
| `labels?` | `'none' \| 'outside' \| 'inside'` | `'none'` | Text on the slices: name and share `outside` with a line, or the share `inside` |
| `startAngle?` | `number` | `90` | Where the first slice starts, in degrees; 90 is the top. Use 180 and 0 for a half circle |
| `endAngle?` | `number` | `-270` | — |
| `minAngle?` | `number` | — | Smallest angle of a slice, so tiny values stay visible |
| `activeIndex?` | `number` | — | Index of a slice drawn larger than the rest |
| `onSliceClick?` | `(item: PieChartItem, index: number) => void` | — | Called with the item and its index when a slice is clicked |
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
| `pattern` | `ChartPattern` | No |

## Source Code

```tsx
import * as React from 'react'
import { Pie, PieChart as RechartsPieChart, Sector, type PieLabelRenderProps, type PieSectorShapeProps } from 'recharts'
import { cn } from 'cn'
import { DATAVIZ_PALETTES, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartCenter,
  chartFill,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  chartLegendOrder,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
  type ChartPattern,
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
  /** Items of a second, thinner ring around the main one, e.g. the breakdown of each slice */
  outerData?: PieChartItem[]
  /** Text on the slices: name and share `outside` with a line, or the share `inside` */
  labels?: 'none' | 'outside' | 'inside'
  /** Where the first slice starts, in degrees; 90 is the top. Use 180 and 0 for a half circle */
  startAngle?: number
  endAngle?: number
  /** Smallest angle of a slice, so tiny values stay visible */
  minAngle?: number
  /** Index of a slice drawn larger than the rest */
  activeIndex?: number
  /** Called with the item and its index when a slice is clicked */
  onSliceClick?: (item: PieChartItem, index: number) => void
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
  /** Draws the slice as a pattern, so slices differ without relying on color */
  pattern?: ChartPattern
}

function resolveItems(items: readonly PieChartItem[], shade: 300 | 500 = 500) {
  return items.map((item, idx) => {
    const color =
      item.color ??
      (item.hue ? HUE_PALETTES[item.hue][shade] : undefined) ??
      DATAVIZ_PALETTES.series[idx % DATAVIZ_PALETTES.series.length]!
    return { ...item, color, fill: chartFill(color, item.pattern) }
  })
}

const RADIAN = Math.PI / 180

/** Slice that grows a little when hovered or selected */
function PieSlice({ isActive, index, selectedIndex, ...sector }: PieSectorShapeProps & { selectedIndex?: number }) {
  const grown = isActive || index === selectedIndex
  return <Sector {...sector} outerRadius={Number(sector.outerRadius ?? 0) + (grown ? 5 : 0)} />
}

export function PieChart({
  data,
  variant = 'donut',
  tone,
  innerRadius,
  outerRadius,
  paddingAngle,
  cornerRadius,
  outerData,
  labels = 'none',
  startAngle = 90,
  endAngle = -270,
  minAngle,
  activeIndex,
  onSliceClick,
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

  const resolvedData = React.useMemo(() => resolveItems(data), [data])
  const resolvedOuter = React.useMemo(
    // Without colors of its own the outer ring uses the light shades, so it reads as secondary
    () => (outerData ? resolveItems(outerData, 300) : undefined),
    [outerData],
  )

  const config = React.useMemo<ChartConfig>(() => {
    const out: ChartConfig = {}
    ;[...(resolvedOuter ?? []), ...resolvedData].forEach((d) => {
      out[d.name] = { label: d.name, color: d.color }
    })
    return out
  }, [resolvedData, resolvedOuter])

  const a11ySummary = React.useMemo(() => {
    const total = resolvedData.reduce((s, d) => s + d.value, 0)
    return resolvedData.map((d) => {
      const pct = total > 0 ? Math.round((d.value / total) * 100) : 0
      return `${d.name}：${d.display ?? d.value.toLocaleString()}（${pct}%）`
    })
  }, [resolvedData])

  const hasOuter = Boolean(resolvedOuter?.length)
  // An upper half circle sits on the bottom edge, so it can be nearly twice as large
  const isHalf = Math.abs(endAngle - startAngle) === 180 && Math.min(startAngle, endAngle) === 0
  const scale = isHalf ? 1.9 : 1
  const mainRadius = outerRadius ?? `${(labels === 'outside' ? 66 : hasOuter ? 64 : 88) * scale}%`
  const cy = isHalf ? '96%' : '50%'

  const renderLabel = (label: PieLabelRenderProps) => {
    const share = Math.round(Number(label.percent ?? 0) * 100)
    if (labels === 'outside') {
      return (
        <text
          x={label.x}
          y={label.y}
          textAnchor={label.textAnchor as 'start' | 'middle' | 'end'}
          dominantBaseline="central"
          fontSize={12}
          fontWeight={600}
          fill={theme.tile.ink}
          stroke="none"
        >
          {label.name}
          <tspan dx={5} fontWeight={500} fill={theme.axisColor}>
            {share}%
          </tspan>
        </text>
      )
    }
    if (share < 6) return null
    const inner = Number(label.innerRadius)
    const radius = inner + (Number(label.outerRadius) - inner) * (inner > 0 ? 0.5 : 0.62)
    const angle = -Number(label.midAngle ?? 0) * RADIAN
    return (
      <text
        x={Number(label.cx) + radius * Math.cos(angle)}
        y={Number(label.cy) + radius * Math.sin(angle)}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={12}
        fontWeight={700}
        fill="var(--glaze-on-accent)"
        stroke="none"
        pointerEvents="none"
      >
        {share}%
      </text>
    )
  }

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
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          minAngle={minAngle}
          innerRadius={innerRadius ?? (isDonut ? `${(labels === 'inside' || hasOuter ? 42 : 65) * scale}%` : 0)}
          outerRadius={mainRadius}
          paddingAngle={paddingAngle ?? (isDonut ? 3 : 1.5)}
          cornerRadius={cornerRadius ?? (isDonut ? 6 : 3)}
          stroke="none"
          shape={(sector: PieSectorShapeProps) => <PieSlice {...sector} selectedIndex={activeIndex} />}
          label={labels === 'none' ? false : renderLabel}
          labelLine={labels === 'outside' ? { stroke: theme.cursorStroke, strokeWidth: 1.25 } : false}
          onClick={onSliceClick ? (_, index) => data[index] && onSliceClick(data[index], index) : undefined}
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
        {hasOuter && (
          <Pie
            data={resolvedOuter}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy={cy}
            startAngle={startAngle}
            endAngle={endAngle}
            innerRadius={`${72 * scale}%`}
            outerRadius={`${88 * scale}%`}
            paddingAngle={1.5}
            cornerRadius={4}
            legendType="none"
            stroke="none"
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          />
        )}
        {isDonut && (centerValue !== undefined || centerLabel !== undefined) && (
          <ChartCenter className={isHalf ? 'justify-end pb-2' : undefined}>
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
