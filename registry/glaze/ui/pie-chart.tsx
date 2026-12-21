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
          DATAVIZ_PALETTES.categorical[idx % DATAVIZ_PALETTES.categorical.length],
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
                className="font-glaze-display text-[32px] leading-8 font-bold tracking-[-0.02em]"
                style={{ color: theme.tile.ink }}
              >
                {centerValue}
              </span>
            )}
            {centerLabel !== undefined && (
              <span className="mt-0.5 text-[12px] font-medium" style={{ color: theme.axisColor }}>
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
