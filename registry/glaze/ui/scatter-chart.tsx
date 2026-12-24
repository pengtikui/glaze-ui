import * as React from 'react'
import {
  CartesianGrid,
  Scatter,
  ScatterChart as RechartsScatterChart,
  XAxis,
  YAxis,
  ZAxis,
  type XAxisProps,
  type YAxisProps,
} from 'recharts'
import { cn } from 'cn'
import type { Hue, TileTone } from '@/lib/tokens'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  chartAxisTitle,
  ChartContainer,
  ChartErrorBar,
  ChartLegend,
  ChartLegendContent,
  ChartMarks,
  ChartTooltip,
  ChartTooltipContent,
  ChartValueLabels,
  chartLegendOrder,
  resolveSeriesColor,
  useChartAnimate,
  useChartHiddenKeys,
  useChartTheme,
  type ChartAnnotation,
  type ChartBand,
  type ChartConfig,
  type ChartMarker,
} from '@/components/ui/chart'

export interface ScatterChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Groups of points, each with its own data */
  series: ScatterSeries[]
  /** Numeric field plotted on the X axis */
  xKey: string
  /** Numeric field plotted on the Y axis */
  yKey: string
  /** Numeric field that sets the point size */
  zKey?: string
  /** Name of the X value in the tooltip; the field name when omitted */
  xLabel?: string
  /** Name of the Y value in the tooltip; the field name when omitted */
  yLabel?: string
  /** Unit of the X value */
  xUnit?: string
  /** Unit of the Y value */
  yUnit?: string
  /** Smallest and largest point area in square pixels, used with zKey */
  zRange?: [number, number]
  /** Card tone that sets grid and axis colors; follows the enclosing Tile when omitted */
  tone?: TileTone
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
  /** Formats the X axis tick labels */
  xTickFormatter?: (value: unknown) => string
  /** Formats the Y axis tick labels */
  yTickFormatter?: (value: unknown) => string
  /** Width of the Y axis in px; auto fits the tick labels */
  yAxisWidth?: number | 'auto'
  /** Range of the X axis; fits the data when omitted */
  xDomain?: XAxisProps['domain']
  /** Range of the Y axis; fits the data when omitted */
  yDomain?: YAxisProps['domain']
  /** Field shown as text above each point */
  labelKey?: string
  /** Field with the horizontal error of each point: a distance, or `[below, above]` */
  errorXKey?: string
  /** Field with the vertical error of each point: a distance, or `[below, above]` */
  errorYKey?: string
  /** Shaded ranges, e.g. a target zone or one quadrant */
  bands?: readonly ChartBand[]
  /** Marker lines: vertical at `x`, horizontal at `y`; two of them split the plot into quadrants */
  annotations?: readonly ChartAnnotation[]
  /** Highlighted points with an optional label */
  markers?: readonly ChartMarker[]
  /** Title of the X axis */
  xTitle?: string
  /** Title of the Y axis */
  yTitle?: string
  /** Any other Recharts `XAxis` props: `scale`, `tickCount`, `reversed` … */
  xAxisProps?: Partial<XAxisProps>
  /** Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed` … */
  yAxisProps?: Partial<YAxisProps>
  /** Called with the data row when a point is clicked */
  onPointClick?: (row: object) => void
  /** Animates the series; always off when the user prefers reduced motion */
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
  /** Symbol of the points, so series differ without relying on color */
  shape?: 'circle' | 'cross' | 'diamond' | 'square' | 'star' | 'triangle' | 'wye'
  /** `joint` connects the points in order, `fit` draws the line of best fit */
  line?: 'joint' | 'fit'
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
  xDomain,
  yDomain,
  labelKey,
  errorXKey,
  errorYKey,
  bands,
  annotations,
  markers,
  xTitle,
  yTitle,
  xAxisProps,
  yAxisProps,
  onPointClick,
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
          <CartesianGrid stroke={theme.gridColor} />
        )}
        <XAxis
          hide={!showXAxis}
          domain={xDomain}
          type="number"
          dataKey={xKey}
          name={xLabel ?? xKey}
          unit={xUnit}
          axisLine={false}
          tickLine={false}
          tickMargin={8}
          tick={{ fill: theme.axisColor }}
          tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
          height={xTitle ? 52 : undefined}
          label={chartAxisTitle(xTitle, 'bottom', theme.axisColor)}
          {...xAxisProps}
        />
        <YAxis
          hide={!showYAxis}
          domain={yDomain}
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
          label={chartAxisTitle(yTitle, 'left', theme.axisColor)}
          {...yAxisProps}
        />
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
            shape={s.shape}
            line={
              s.line
                ? { stroke: s.resolvedColor, strokeWidth: 2, strokeDasharray: s.line === 'fit' ? '5 4' : undefined }
                : false
            }
            lineType={s.line === 'fit' ? 'fitting' : 'joint'}
            onClick={onPointClick ? (point) => onPointClick(point.payload as object) : undefined}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          >
            {errorXKey && <ChartErrorBar dataKey={errorXKey} direction="x" />}
            {errorYKey && <ChartErrorBar dataKey={errorYKey} direction="y" />}
            {labelKey && <ChartValueLabels dataKey={labelKey} />}
          </Scatter>
        ))}
        {/* After the series: Recharts stacks marker points and scatter points on one layer, in document order */}
        <ChartMarks bands={bands} annotations={annotations} markers={markers} />
        {children}
      </RechartsScatterChart>
    </ChartContainer>
  )
}
