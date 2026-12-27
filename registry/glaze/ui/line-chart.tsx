import * as React from 'react'
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ReferenceLine,
  XAxis,
  YAxis,
  type XAxisProps,
  type YAxisProps,
} from 'recharts'
import { cn } from 'cn'
import type { Hue, TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  chartAxisTitle,
  ChartBrush,
  ChartContainer,
  ChartErrorBar,
  ChartLegend,
  ChartLegendContent,
  ChartMarks,
  ChartTooltip,
  ChartTooltipContent,
  ChartValueLabels,
  ChartZoom,
  chartLegendOrder,
  formatChartValue,
  resolveSeriesColor,
  referenceHeadroom,
  useChartAnimate,
  useChartHiddenKeys,
  useChartInteraction,
  useChartTheme,
  type ChartAnnotation,
  type ChartBand,
  type ChartBrushProps,
  type ChartConfig,
  type ChartMarker,
} from '@/components/ui/chart'

export interface LineChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Rows to plot, one per X position */
  data: readonly object[]
  /** Field of each row used for the category axis */
  xKey: string
  /** Lines to draw */
  series: LineSeries[]
  /** Label, color and unit for each series, keyed by dataKey */
  config?: ChartConfig
  /** Card tone that sets grid and axis colors; follows the enclosing Tile when omitted */
  tone?: TileTone
  /** How points are joined; a series can override it */
  curve?: 'monotone' | 'natural' | 'linear' | 'step' | 'stepAfter'
  /** Shows the grid lines */
  showGrid?: boolean
  /** Shows the X axis */
  showXAxis?: boolean
  /** Shows the Y axis */
  showYAxis?: boolean
  /** Shows a tooltip on hover */
  showTooltip?: boolean
  /** Shows the legend above the plot */
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  /** Draws a dot at each point; a series can override it */
  showDots?: boolean
  /** Draws the line across missing values */
  connectNulls?: boolean
  /** Dashed horizontal line at y, with an optional label */
  referenceLine?: { y: number; label?: string; color?: string }
  /** Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` */
  annotations?: readonly ChartAnnotation[]
  /** X values that get a tick; chosen automatically when omitted */
  xAxisTicks?: (string | number)[]
  /** Formats the X axis tick labels */
  xTickFormatter?: (value: unknown) => string
  /** Formats the Y axis tick labels */
  yTickFormatter?: (value: unknown) => string
  /** Formats values in the tooltip and value labels */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Formats the tooltip title */
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
  /** Minimum and maximum of the Y axis */
  yDomain?: [number | 'auto' | 'dataMin' | 'dataMax', number | 'auto' | 'dataMin' | 'dataMax']
  /** Width of the Y axis in px; auto fits the tick labels */
  yAxisWidth?: number | 'auto'
  /** Space around the plot in px; omitted sides keep the chart defaults */
  margin?: { top?: number; right?: number; bottom?: number; left?: number }
  /** Shaded ranges, e.g. a target zone or a maintenance window */
  bands?: readonly ChartBand[]
  /** Highlighted points with an optional label */
  markers?: readonly ChartMarker[]
  /** Range slider below the chart; pass an object for the initial range, height and `onChange` */
  brush?: boolean | Omit<ChartBrushProps, 'dataKey'>
  /** Drag across the plot to zoom in; a reset button appears while zoomed */
  zoomable?: boolean
  /** Charts with the same id share the hovered position and the brush range */
  syncId?: string | number
  /** Title of the X axis */
  xTitle?: string
  /** Title of the Y axis */
  yTitle?: string
  /** Any other Recharts `XAxis` props: `type`, `scale`, `domain`, `interval`, `angle`, `reversed` … */
  xAxisProps?: Partial<XAxisProps>
  /** Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed`, `orientation` … */
  yAxisProps?: Partial<YAxisProps>
  /** Called with the data row and its index when a position is clicked */
  onPointClick?: (row: object, index: number) => void
  /** Animates the series; always off when the user prefers reduced motion */
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface LineSeries {
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  dashed?: boolean
  strokeWidth?: number
  showDots?: boolean
  /** Curve of this series; defaults to the chart's `curve` */
  curve?: LineChartProps['curve']
  /** Shows the value above each point */
  showLabels?: boolean
  /** Field with the error of each point: a distance, or `[below, above]` */
  errorKey?: string
}

export function LineChart({
  data,
  xKey,
  series,
  config,
  tone,
  curve = 'monotone',
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showTooltip = true,
  showLegend = false,
  interactiveLegend = true,
  showDots = false,
  connectNulls = true,
  referenceLine,
  annotations,
  xAxisTicks,
  xTickFormatter,
  yTickFormatter,
  valueFormatter,
  labelFormatter,
  yDomain,
  yAxisWidth = 'auto',
  margin,
  bands,
  markers,
  brush = false,
  zoomable = false,
  syncId,
  xTitle,
  yTitle,
  xAxisProps,
  yAxisProps,
  onPointClick,
  animate = true,
  className,
  children,
  ...props
}: LineChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const interaction = useChartInteraction({ data, zoomable, onPointClick })
  const visibleData = interaction.data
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

  const chartMargin = {
    top: margin?.top ?? 8,
    right: margin?.right ?? 12,
    bottom: margin?.bottom ?? (showXAxis ? 0 : 4),
    left: margin?.left ?? (showYAxis ? 4 : showXAxis ? 12 : 4),
  }

  const a11ySummary = React.useMemo(
    () =>
      visibleData.map((row) => {
        const record = row as Record<string, unknown>
        const label = String(record[xKey] ?? '')
        const parts = resolvedSeries
          .filter((s) => !hiddenKeys.has(s.dataKey) && record[s.dataKey] !== undefined && record[s.dataKey] !== null)
          .map((s) => `${s.resolvedLabel} ${formatChartValue(record[s.dataKey])}${s.unit ? ` ${s.unit}` : ''}`)
        return `${label}：${parts.join('，')}`
      }),
    [visibleData, xKey, resolvedSeries, hiddenKeys],
  )

  return (
    <ChartContainer
      config={mergedConfig}
      tone={tone}
      a11ySummary={a11ySummary}
      onPointActivate={interaction.activatePoint}
      className={cn('aspect-auto', showLegend ? 'h-63' : 'h-55', className)}
      {...props}
    >
      <RechartsLineChart
        data={visibleData}
        accessibilityLayer={false}
        margin={chartMargin}
        syncId={syncId}
        {...interaction.handlers}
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
            vertical={false}
            stroke={theme.gridColor}
          />
        )}

        {/* Hidden rather than left out: the tooltip title, bands and markers still need its field */}
        <XAxis
          hide={!showXAxis}
          dataKey={xKey}
          ticks={xAxisTicks}
          axisLine={false}
          tickLine={false}
          tickMargin={8}
          padding={{ left: 6, right: 6 }}
          tick={{ fill: theme.axisColor }}
          tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
          height={xTitle ? 52 : undefined}
          label={chartAxisTitle(xTitle, 'bottom', theme.axisColor)}
          {...xAxisProps}
        />

        {(showYAxis || Boolean(referenceLine || yDomain || yAxisProps)) && (
          <YAxis
            hide={!showYAxis}
            width={yAxisWidth}
            domain={
              yDomain ??
              (referenceLine
                ? [0, (dataMax: number) => Math.max(dataMax, referenceHeadroom(referenceLine.y))]
                : undefined)
            }
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
            label={chartAxisTitle(yTitle, 'left', theme.axisColor)}
            {...yAxisProps}
          />
        )}

        {referenceLine && (
          <ReferenceLine
            y={referenceLine.y}
            ifOverflow="extendDomain"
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

        <ChartMarks bands={bands} annotations={annotations} markers={markers} />

        {showTooltip && (
          <ChartTooltip
            cursor={{
              stroke: theme.cursorStroke,
              strokeWidth: 1.25,
              strokeDasharray: '4 4',
            }}
            content={<ChartTooltipContent valueFormatter={valueFormatter} labelFormatter={labelFormatter} />}
          />
        )}

        {resolvedSeries.map((s) => {
          const dotsEnabled = s.showDots ?? showDots
          return (
            <Line
              key={s.dataKey}
              hide={hiddenKeys.has(s.dataKey)}
              type={s.curve ?? curve}
              dataKey={s.dataKey}
              name={String(s.resolvedLabel)}
              stroke={s.resolvedColor}
              strokeWidth={s.strokeWidth ?? 2}
              strokeDasharray={s.dashed ? '5 4' : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
              connectNulls={connectNulls}
              dot={
                dotsEnabled
                  ? { r: 3.5, fill: theme.tile.bg, stroke: s.resolvedColor, strokeWidth: 2 }
                  : false
              }
              activeDot={{
                r: 4.5,
                fill: s.resolvedColor,
                stroke: theme.tile.bg,
                strokeWidth: 2,
              }}
              isAnimationActive={shouldAnimate}
              animationDuration={CHART_ANIMATION_DURATION}
              animationEasing={CHART_ANIMATION_EASING}
            >
              {s.errorKey && <ChartErrorBar dataKey={s.errorKey} />}
              {s.showLabels && <ChartValueLabels formatter={valueFormatter} />}
            </Line>
          )
        })}
        {brush && (
          <ChartBrush dataKey={xKey} tickFormatter={xTickFormatter} {...(brush === true ? undefined : brush)} />
        )}
        {zoomable && <ChartZoom interaction={interaction} />}
        {children}
      </RechartsLineChart>
    </ChartContainer>
  )
}
