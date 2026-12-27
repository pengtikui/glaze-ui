import * as React from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
  type XAxisProps,
  type YAxisProps,
} from 'recharts'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  chartAxisTitle,
  chartFill,
  ChartBrush,
  ChartContainer,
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
  type ChartPattern,
} from '@/components/ui/chart'

export interface AreaChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Rows of the chart, in X axis order */
  data: readonly object[]
  /** Field of each row shown along the X axis */
  xKey: string
  /** Areas to draw, one per field */
  series: AreaSeries[]
  /** Label, color and unit of each series, keyed by `dataKey` */
  config?: ChartConfig
  /** Tone of the card the chart sits on; picks matching axis, grid and text colors */
  tone?: TileTone
  /** Shape of the line between points */
  curve?: 'monotone' | 'natural' | 'linear' | 'step' | 'stepAfter'
  /** Stacks the series; `percent` fills the height with shares, `stream` centers them around the middle */
  stacked?: boolean | 'percent' | 'stream'
  /** Fades the fill toward the bottom */
  gradient?: boolean
  /** Shows the grid lines */
  showGrid?: boolean
  /** Shows the X axis */
  showXAxis?: boolean
  /** Shows the Y axis */
  showYAxis?: boolean
  /** Shows a tooltip on hover */
  showTooltip?: boolean
  /** Shows the legend */
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  /** Shows a dot at every point */
  showDots?: boolean
  /** Draws across missing values instead of leaving a gap */
  connectNulls?: boolean
  /** Dashed horizontal line at `y`, e.g. a target or limit */
  referenceLine?: { y: number; label?: string; color?: string }
  /** Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` */
  annotations?: readonly ChartAnnotation[]
  /** Values on the X axis that get a tick */
  xAxisTicks?: (string | number)[]
  /** Formats X axis tick labels */
  xTickFormatter?: (value: unknown) => string
  /** Formats Y axis tick labels */
  yTickFormatter?: (value: unknown) => string
  /** Formats values in the tooltip and point labels; receives the value and the series name */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Formats the title of the tooltip */
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
  /** Range of the Y axis as `[min, max]` */
  yDomain?: [number | 'auto' | 'dataMin' | 'dataMax', number | 'auto' | 'dataMin' | 'dataMax']
  /** Width of the Y axis in px; `auto` fits the tick labels */
  yAxisWidth?: number | 'auto'
  /** Space around the plot in px; sides left out keep their automatic value */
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
  /** Animates the chart when it draws and updates */
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface AreaSeries {
  /** Field with the value, or with a `[low, high]` pair to draw a range band */
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  fillOpacity?: number
  /** Pass 0 to draw the fill only, e.g. for a confidence band */
  strokeWidth?: number
  dashed?: boolean
  /** Curve of this series; defaults to the chart's `curve` */
  curve?: AreaChartProps['curve']
  /** Color of the part below zero */
  negativeHue?: Hue
  /** Draws the fill as a pattern, so series differ without relying on color */
  pattern?: ChartPattern
  /** Shows the value above each point */
  showLabels?: boolean
}

/** Share of the data range above zero, as a gradient offset */
function zeroOffset(data: readonly object[], key: string): number {
  const values = data
    .map((row) => (row as Record<string, unknown>)[key])
    .filter((v): v is number => typeof v === 'number')
  const max = Math.max(0, ...values)
  const min = Math.min(0, ...values)
  return max === min ? 1 : max / (max - min)
}

export function AreaChart({
  data,
  xKey,
  series,
  config,
  tone,
  curve = 'monotone',
  stacked = false,
  gradient = true,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showTooltip = true,
  showLegend = false,
  interactiveLegend = true,
  showDots = false,
  connectNulls = false,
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
}: AreaChartProps) {
  const uid = React.useId().replace(/:/g, '')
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
      <RechartsAreaChart
        data={visibleData}
        accessibilityLayer={false}
        margin={chartMargin}
        syncId={syncId}
        stackOffset={stacked === 'percent' ? 'expand' : stacked === 'stream' ? 'silhouette' : undefined}
        {...interaction.handlers}
      >
        {(gradient || resolvedSeries.some((s) => s.negativeHue)) && (
          <defs>
            {resolvedSeries.map((s) => {
              const topOpacity = s.fillOpacity ?? (stacked ? 0.36 : 0.24)
              if (s.negativeHue) {
                // Both colors meet at zero: the fill and the line span the same data range
                const zero = zeroOffset(visibleData, s.dataKey)
                const below = HUE_PALETTES[s.negativeHue][500]
                return (
                  <React.Fragment key={s.dataKey}>
                    <linearGradient id={`glaze-area-${uid}-${s.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={s.resolvedColor} stopOpacity={topOpacity} />
                      <stop offset={zero} stopColor={s.resolvedColor} stopOpacity={0.02} />
                      <stop offset={zero} stopColor={below} stopOpacity={0.02} />
                      <stop offset="100%" stopColor={below} stopOpacity={topOpacity} />
                    </linearGradient>
                    <linearGradient id={`glaze-area-line-${uid}-${s.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset={zero} stopColor={s.resolvedColor} />
                      <stop offset={zero} stopColor={below} />
                    </linearGradient>
                  </React.Fragment>
                )
              }
              return (
                <linearGradient
                  key={s.dataKey}
                  id={`glaze-area-${uid}-${s.dataKey}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={s.resolvedColor} stopOpacity={topOpacity} />
                  <stop offset="96%" stopColor={s.resolvedColor} stopOpacity={0.01} />
                </linearGradient>
              )
            })}
          </defs>
        )}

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
          <CartesianGrid vertical={false} stroke={theme.gridColor} />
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

        {(showYAxis || stacked === 'stream' || Boolean(referenceLine || yDomain || yAxisProps)) && (
          <YAxis
            hide={!showYAxis}
            width={yAxisWidth}
            domain={
              yDomain ??
              (referenceLine
                ? [0, (dataMax: number) => Math.max(dataMax, referenceHeadroom(referenceLine.y))]
                : stacked === 'stream'
                  ? ['dataMin', 'dataMax']
                  : undefined)
            }
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={
              yTickFormatter
                ? (v) => yTickFormatter(v)
                : stacked === 'percent'
                  ? (v) => `${Math.round(Number(v) * 100)}%`
                  : undefined
            }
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
            cursor={{ stroke: theme.cursorStroke, strokeWidth: 1.25, strokeDasharray: '4 4' }}
            content={
              <ChartTooltipContent
                showPercent={stacked === 'percent'}
                valueFormatter={valueFormatter}
                labelFormatter={labelFormatter}
              />
            }
          />
        )}

        {resolvedSeries.map((s) => (
          <Area
            key={s.dataKey}
            hide={hiddenKeys.has(s.dataKey)}
            type={s.curve ?? curve}
            connectNulls={connectNulls}
            dataKey={s.dataKey}
            name={String(s.resolvedLabel)}
            stackId={stacked ? 'glaze-stack' : undefined}
            stroke={s.negativeHue ? `url(#glaze-area-line-${uid}-${s.dataKey})` : s.resolvedColor}
            strokeWidth={s.strokeWidth ?? 2}
            strokeDasharray={s.dashed ? '5 4' : undefined}
            strokeLinecap="round"
            fill={
              s.pattern
                ? chartFill(s.resolvedColor, s.pattern)
                : gradient || s.negativeHue
                  ? `url(#glaze-area-${uid}-${s.dataKey})`
                  : s.resolvedColor
            }
            fillOpacity={s.pattern ? (s.fillOpacity ?? 0.6) : gradient || s.negativeHue ? 1 : (s.fillOpacity ?? 0.16)}
            dot={
              showDots
                ? { r: 3.5, fill: theme.tile.bg, stroke: s.resolvedColor, strokeWidth: 2 }
                : false
            }
            activeDot={{ r: 4.5, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          >
            {s.showLabels && <ChartValueLabels formatter={valueFormatter} />}
          </Area>
        ))}
        {brush && (
          <ChartBrush dataKey={xKey} tickFormatter={xTickFormatter} {...(brush === true ? undefined : brush)} />
        )}
        {zoomable && <ChartZoom interaction={interaction} />}
        {children}
      </RechartsAreaChart>
    </ChartContainer>
  )
}
