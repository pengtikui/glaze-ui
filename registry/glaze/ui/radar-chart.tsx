import * as React from 'react'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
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

export interface RadarChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Rows of the chart, one per spoke */
  data: readonly object[]
  /** Field of each row that names the spoke */
  angleKey: string
  /** Shapes to draw, one per field */
  series: RadarSeries[]
  /** Label, color and unit of each series, keyed by `dataKey` */
  config?: ChartConfig
  /** Tone of the card the chart sits on; picks matching axis, grid and text colors */
  tone?: TileTone
  /** Range of the radius axis as `[min, max]` */
  domain?: [number, number]
  /** Shape of the grid */
  gridType?: 'polygon' | 'circle'
  /** Radius of the chart, in px or as a percentage */
  outerRadius?: number | string
  /** Shows the grid lines */
  showGrid?: boolean
  /** Shows the values along the radius axis */
  showRadiusAxis?: boolean
  /** Shows a tooltip on hover */
  showTooltip?: boolean
  /** Shows the legend */
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  /** Formats a value in the tooltip; receives the value and the series name */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Animates the chart when it draws and updates */
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface RadarSeries {
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  /** Pass 0 to draw the outline only */
  fillOpacity?: number
  strokeWidth?: number
  dashed?: boolean
}

export function RadarChart({
  data,
  angleKey,
  series,
  config,
  tone,
  domain = [0, 100],
  gridType = 'polygon',
  outerRadius = '74%',
  showGrid = true,
  showRadiusAxis = false,
  showTooltip = true,
  showLegend = false,
  interactiveLegend = true,
  valueFormatter,
  animate = true,
  className,
  children,
  ...props
}: RadarChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()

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
        const label = String(record[angleKey] ?? '')
        const parts = resolvedSeries
          .filter((s) => !hiddenKeys.has(s.dataKey) && record[s.dataKey] !== undefined)
          .map((s) => `${s.resolvedLabel} ${String(record[s.dataKey])}${s.unit ? ` ${s.unit}` : ''}`)
        return `${label}：${parts.join('，')}`
      }),
    [data, angleKey, resolvedSeries, hiddenKeys],
  )

  return (
    <ChartContainer
      config={mergedConfig}
      tone={tone}
      a11ySummary={a11ySummary}
      className={cn('aspect-auto', showLegend ? 'h-68' : 'h-60', className)}
      {...props}
    >
      <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius={outerRadius}>
        {showLegend && (
          <ChartLegend
            verticalAlign="top"
            align="center"
            wrapperStyle={{ top: 0, left: 0, width: '100%' }}
            itemSorter={chartLegendOrder(series.map((s) => s.dataKey))}
            content={<ChartLegendContent onToggleKey={interactiveLegend ? toggleKey : undefined} />}
          />
        )}

        {showGrid && (
          <PolarGrid
            gridType={gridType}
            stroke={theme.gridColor}
          />
        )}
        <PolarAngleAxis
          dataKey={angleKey}
          tick={{ fill: theme.axisColor, fontSize: 12, fontWeight: 600 }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={domain}
          axisLine={false}
          tick={showRadiusAxis ? { fill: theme.axisColor, fontSize: 12 } : false}
        />
        {showTooltip && (
          <ChartTooltip
            content={<ChartTooltipContent valueFormatter={valueFormatter} />}
          />
        )}
        {resolvedSeries.map((s) => (
          <Radar
            key={s.dataKey}
            hide={hiddenKeys.has(s.dataKey)}
            name={String(s.resolvedLabel)}
            dataKey={s.dataKey}
            stroke={s.resolvedColor}
            strokeWidth={s.strokeWidth ?? 2.25}
            strokeDasharray={s.dashed ? '5 4' : undefined}
            fill={s.resolvedColor}
            fillOpacity={s.fillOpacity ?? 0.22}
            dot={{ r: 3, fill: s.resolvedColor, strokeWidth: 0 }}
            activeDot={{ r: 4.5, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          />
        ))}
        {children}
      </RechartsRadarChart>
    </ChartContainer>
  )
}
