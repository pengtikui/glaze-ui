import * as React from 'react'
import { Pie, PieChart as RechartsPieChart, Sector, type PieLabelRenderProps, type PieSectorShapeProps } from 'recharts'
import { cn } from 'cn'
import { DATAVIZ_PALETTES, HUE_PALETTES, inkOn, type Hue, type TileTone } from '@/lib/tokens'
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
  /** Slices of the pie, one per item */
  data: PieChartItem[]
  /** Donut or solid pie chart */
  variant?: 'donut' | 'pie'
  /** Tone of the card the chart sits on; picks matching axis, grid and text colors */
  tone?: TileTone
  /** Radius of the hole, in px or as a percentage */
  innerRadius?: number | string
  /** Radius of the pie, in px or as a percentage */
  outerRadius?: number | string
  /** Gap between slices in degrees */
  paddingAngle?: number
  /** Corner radius of the slices in px */
  cornerRadius?: number
  /** Items of a second, thinner ring around the main one, e.g. the breakdown of each slice */
  outerData?: PieChartItem[]
  /** Text on the slices: name and share `outside` with a line, or the share `inside` */
  labels?: 'none' | 'outside' | 'inside'
  /** Where the first slice starts, in degrees; 90 is the top. Use 180 and 0 for a half circle */
  startAngle?: number
  /** Where the last slice ends, in degrees; -270 closes a full circle from the top */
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
  /** Shows a tooltip on hover */
  showTooltip?: boolean
  /** Shows the legend */
  showLegend?: boolean
  /** Formats a value in the tooltip; receives the value and the item name */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Animates the chart when it draws and updates */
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
        fill={inkOn(resolvedData[Number(label.index)]?.color ?? '')}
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
