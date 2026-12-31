import * as React from 'react'
import {
  Bar,
  BarChart as RechartsBarChart,
  BarStack,
  CartesianGrid,
  Rectangle,
  ReferenceLine,
  XAxis,
  YAxis,
  type BarShapeProps,
  type XAxisProps,
  type YAxisProps,
} from 'recharts'
import { cn } from 'cn'
import { HUE_PALETTES, inkOn, type Hue, type TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  chartAxisTitle,
  chartFill,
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

export interface BarChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Rows of the chart, one per category */
  data: readonly object[]
  /** Field of each row that names the category */
  xKey: string
  /** Bars to draw, one per field */
  series: BarSeries[]
  /** Label, color and unit of each series, keyed by `dataKey` */
  config?: ChartConfig
  /** Tone of the card the chart sits on; picks matching axis, grid and text colors */
  tone?: TileTone
  /** 'vertical' renders upright columns; 'horizontal' renders left-to-right bars */
  orientation?: 'vertical' | 'horizontal'
  /** Stacks the series; `percent` fills the length with shares, `sign` stacks negative values to the other side of zero */
  stacked?: boolean | 'percent' | 'sign'
  /** Thickness of each bar in px, at most 32 */
  barSize?: number
  /** Gap between bars of the same category in px */
  barGap?: number
  /** Gap between categories, in px or as a percentage */
  barCategoryGap?: number | string
  /** Corner radius of the bars; by default only the free end is rounded */
  radius?: number | [number, number, number, number]
  /** Boolean property on each data item to highlight that bar (other bars use mutedColor) */
  highlightKey?: string
  /** Index of a single bar to highlight (other bars use mutedColor) */
  highlightIndex?: number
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
  /** Draws a full-length track behind each bar */
  showTrack?: boolean
  /** Shortest length of a bar in px, so small values stay visible */
  minPointSize?: number
  /** Range of the value axis */
  valueDomain?: [number | 'auto' | 'dataMin' | 'dataMax', number | 'auto' | 'dataMin' | 'dataMax']
  /** Dashed line at `value` on the value axis, e.g. a target or limit */
  referenceLine?: { value: number; label?: string; color?: string }
  /** Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` */
  annotations?: readonly ChartAnnotation[]
  /** Formats X axis tick labels */
  xTickFormatter?: (value: unknown) => string
  /** Formats Y axis tick labels */
  yTickFormatter?: (value: unknown) => string
  /** Formats values in the tooltip and bar labels; receives the value and the series name */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Formats the title of the tooltip */
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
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

export interface BarSeries {
  /** Field with the value, or with a `[start, end]` pair to draw a floating bar */
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  /** Optional muted color for non-highlighted bars when using highlightKey or highlightIndex */
  mutedColor?: string
  /** Color of negative values */
  negativeHue?: Hue
  /** Draws the fill as a pattern, so series differ without relying on color */
  pattern?: ChartPattern
  /** Series with the same id stack into one bar, next to the other stacks */
  stackId?: string
  /** Shows the value at the end of each bar, or inside it when stacked */
  showLabels?: boolean
  /** Field with the error of each bar: a distance, or `[below, above]` */
  errorKey?: string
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
  showTrack = false,
  minPointSize,
  valueDomain,
  referenceLine,
  annotations,
  xTickFormatter,
  yTickFormatter,
  valueFormatter,
  labelFormatter,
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
}: BarChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const interaction = useChartInteraction({ data, zoomable, onPointClick })
  const visibleData = interaction.data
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

  const hasEndLabels = resolvedSeries.some((s) => s.showLabels && !stacked && !s.stackId)
  const chartMargin = {
    top: margin?.top ?? (hasEndLabels && !isHorizontal ? 22 : 8),
    right: margin?.right ?? (hasEndLabels && isHorizontal ? 44 : 10),
    bottom: margin?.bottom ?? (showXAxis ? 0 : 4),
    left: margin?.left ?? 4,
  }

  const a11ySummary = React.useMemo(
    () =>
      visibleData.map((row) => {
        const record = row as Record<string, unknown>
        const label = String(record[xKey] ?? '')
        const parts = visibleSeries
          .filter((s) => record[s.dataKey] !== undefined && record[s.dataKey] !== null)
          .map((s) => `${s.resolvedLabel} ${formatChartValue(record[s.dataKey])}${s.unit ? ` ${s.unit}` : ''}`)
        return `${label}：${parts.join('，')}`
      }),
    [visibleData, xKey, visibleSeries],
  )

  const percentTick = stacked === 'percent' ? (v: unknown) => `${Math.round(Number(v) * 100)}%` : undefined
  const stackOf = (s: BarSeries) => s.stackId ?? (stacked ? 'glaze-bar-stack' : undefined)

  const bars = resolvedSeries.map((s) => {
    const stackId = stackOf(s)
    const stack = visibleSeries.filter((v) => stackId !== undefined && stackOf(v) === stackId)
    const isFloating = data.some((d) => Array.isArray((d as Record<string, unknown>)[s.dataKey]))
    // Only the free end is rounded: the top of a stack, the far end of a bar, both ends when floating
    const barRadius: number | [number, number, number, number] =
      radius !== undefined
        ? radius
        : isFloating
          ? 4
          : stacked === 'sign' || (stackId !== undefined && stack[stack.length - 1] !== s)
            ? 0
            : isHorizontal
              ? [0, 4, 4, 0]
              : [4, 4, 0, 0]

    const usePerBarFill =
      highlightKey !== undefined ||
      highlightIndex !== undefined ||
      s.negativeHue !== undefined ||
      data.some((d) => typeof (d as Record<string, unknown>).fill === 'string')

    return (
      <Bar
        key={s.dataKey}
        hide={hiddenKeys.has(s.dataKey)}
        dataKey={s.dataKey}
        name={String(s.resolvedLabel)}
        stackId={stackId}
        fill={chartFill(s.resolvedColor, s.pattern)}
        barSize={barSize}
        maxBarSize={32}
        minPointSize={minPointSize}
        background={showTrack ? { fill: theme.tile.track, radius: 4 } : undefined}
        radius={barRadius}
        shape={
          usePerBarFill
            ? (barProps: BarShapeProps) => {
                const payload = barProps.payload as Record<string, unknown> | undefined
                const idx = barProps.index
                const value = payload?.[s.dataKey]
                let fillColor = barProps.fill
                if (typeof payload?.fill === 'string') {
                  fillColor = payload.fill
                } else if (highlightKey !== undefined) {
                  if (!payload?.[highlightKey]) fillColor = s.mutedColor ?? theme.tile.mutedBar
                } else if (highlightIndex !== undefined) {
                  if (idx !== highlightIndex) fillColor = s.mutedColor ?? theme.tile.mutedBar
                } else if (s.negativeHue && typeof value === 'number' && value < 0) {
                  fillColor = HUE_PALETTES[s.negativeHue][500]
                }
                return <Rectangle {...barProps} fill={fillColor} />
              }
            : undefined
        }
        isAnimationActive={shouldAnimate}
        animationDuration={CHART_ANIMATION_DURATION}
        animationEasing={CHART_ANIMATION_EASING}
      >
        {s.errorKey && <ChartErrorBar dataKey={s.errorKey} />}
        {s.showLabels && (
          <ChartValueLabels
            dataKey={s.dataKey}
            position={stackId !== undefined ? 'center' : isHorizontal ? 'right' : 'top'}
            color={stackId !== undefined ? inkOn(s.resolvedColor) : undefined}
            formatter={valueFormatter}
          />
        )}
      </Bar>
    )
  })

  return (
    <ChartContainer
      config={mergedConfig}
      tone={tone}
      a11ySummary={a11ySummary}
      onPointActivate={interaction.activatePoint}
      className={cn('aspect-auto', showLegend ? 'h-63' : 'h-55', className)}
      {...props}
    >
      <RechartsBarChart
        data={visibleData}
        accessibilityLayer={false}
        syncId={syncId}
        stackOffset={stacked === 'percent' ? 'expand' : stacked === 'sign' ? 'sign' : undefined}
        {...interaction.handlers}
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
              domain={valueDomain ?? (stacked === 'sign' ? undefined : [0, 'auto'])}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tick={{ fill: theme.axisColor }}
              tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : percentTick}
              height={xTitle ? 52 : undefined}
              label={chartAxisTitle(xTitle, 'bottom', theme.axisColor)}
              {...xAxisProps}
            />
            {(showYAxis || yAxisProps) && (
              <YAxis
                type="category"
                hide={!showYAxis}
                dataKey={xKey}
                width={yAxisWidth}
                axisLine={false}
                tickLine={false}
                tickMargin={6}
                tick={{ fill: theme.axisColor }}
                tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
                label={chartAxisTitle(yTitle, 'left', theme.axisColor)}
                {...yAxisProps}
              />
            )}
          </>
        ) : (
          <>
            {/* Hidden rather than left out: the tooltip title, bands and markers still need its field */}
            <XAxis
              hide={!showXAxis}
              dataKey={xKey}
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tick={{ fill: theme.axisColor }}
              tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
              height={xTitle ? 52 : undefined}
              label={chartAxisTitle(xTitle, 'bottom', theme.axisColor)}
              {...xAxisProps}
            />
            {(showYAxis || valueDomain || yAxisProps) && (
              <YAxis
                hide={!showYAxis}
                domain={valueDomain}
                width={yAxisWidth}
                axisLine={false}
                tickLine={false}
                tickMargin={6}
                tick={{ fill: theme.axisColor }}
                tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : percentTick}
                label={chartAxisTitle(yTitle, 'left', theme.axisColor)}
                {...yAxisProps}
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

        <ChartMarks bands={bands} annotations={annotations} markers={markers} />

        {showTooltip && (
          <ChartTooltip
            cursor={{ fill: theme.cursorFill, radius: 6 }}
            content={
              <ChartTooltipContent
                showPercent={stacked === 'percent'}
                valueFormatter={valueFormatter}
                labelFormatter={labelFormatter}
              />
            }
          />
        )}

        {stacked === 'sign' ? (
          <BarStack stackId="glaze-bar-stack" radius={4}>
            {bars}
          </BarStack>
        ) : (
          bars
        )}
        {brush && (
          <ChartBrush dataKey={xKey} tickFormatter={xTickFormatter} {...(brush === true ? undefined : brush)} />
        )}
        {zoomable && <ChartZoom interaction={interaction} />}
        {children}
      </RechartsBarChart>
    </ChartContainer>
  )
}
