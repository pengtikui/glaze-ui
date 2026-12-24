# ComposedChart

> Bars, lines, areas, and points in one chart, with dual Y axes, forecast ranges, a range slider, and drag to zoom.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/composed-chart
```

- **Registry JSON**: `/r/composed-chart.json`
- **Import Path**: `@/components/ui/composed-chart`
- **Exports**: `ComposedChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- Combining mixed series types or dual-axis scales in one chart (e.g. revenue bars + margin line)

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](/llms/components/bar-chart.md) | All series share the same unit and bar representation |
| [LineChart](/llms/components/line-chart.md) | All series share the same unit as trend lines |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### ComposedChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | — |
| `xKey` | `string` | — | — |
| `series` | `ComposedSeries[]` | — | — |
| `config?` | `ChartConfig` | — | — |
| `tone?` | `TileTone` | — | — |
| `curve?` | `'monotone' \| 'natural' \| 'linear' \| 'step' \| 'stepAfter'` | `'monotone'` | — |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | `horizontal` swaps the axes: categories on the left, values running to the right |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `true` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `true` | — |
| `interactiveLegend?` | `boolean` | `true` | Click legend items to show / hide series |
| `referenceLine?` | `{ value: number; label?: string; color?: string }` | — | — |
| `annotations?` | `readonly ChartAnnotation[]` | — | Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` |
| `xTickFormatter?` | `(value: unknown) => string` | — | — |
| `leftYTickFormatter?` | `(value: unknown) => string` | — | — |
| `rightYTickFormatter?` | `(value: unknown) => string` | — | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | — |
| `leftYAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `rightYAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `margin?` | `{ top?: number; right?: number; bottom?: number; left?: number }` | — | — |
| `bands?` | `readonly ChartBand[]` | — | Shaded ranges, e.g. a target zone or a maintenance window |
| `markers?` | `readonly ChartMarker[]` | — | Highlighted points with an optional label |
| `brush?` | `boolean \| Omit<ChartBrushProps, 'dataKey'>` | `false` | Range slider below the chart; pass an object for the initial range, height and `onChange` |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom in; a reset button appears while zoomed |
| `syncId?` | `string \| number` | — | Charts with the same id share the hovered position and the brush range |
| `xTitle?` | `string` | — | Title of the X axis |
| `yTitle?` | `string` | — | Title of the Y axis |
| `rightYTitle?` | `string` | — | Title of the right Y axis |
| `xAxisProps?` | `Partial<XAxisProps>` | — | Any other Recharts `XAxis` props: `type`, `scale`, `domain`, `interval`, `angle`, `reversed` … |
| `yAxisProps?` | `Partial<YAxisProps>` | — | Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed`, `orientation` … |
| `rightYAxisProps?` | `Partial<YAxisProps>` | — | Any other Recharts `YAxis` props of the right axis |
| `onPointClick?` | `(row: object, index: number) => void` | — | Called with the data row and its index when a position is clicked |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip |

### Supporting Types

#### `ComposedSeries`

| Property | Type | Required |
| --- | --- | --- |
| `type` | `'bar' \| 'line' \| 'area' \| 'scatter'` | Yes |
| `dataKey` | `string` | Yes |
| `label` | `string` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `yAxisId` | `'left' \| 'right'` | No |
| `stackId` | `string` | No |
| `dashed` | `boolean` | No |
| `barSize` | `number` | No |
| `strokeWidth` | `number` | No |
| `fillOpacity` | `number` | No |
| `curve` | `ComposedChartProps['curve']` | No |
| `showDots` | `boolean` | No |
| `showLabels` | `boolean` | No |
| `errorKey` | `string` | No |
| `pattern` | `ChartPattern` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart as RechartsComposedChart,
  Line,
  ReferenceLine,
  Scatter,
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

export interface ComposedChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly object[]
  xKey: string
  series: ComposedSeries[]
  config?: ChartConfig
  tone?: TileTone
  curve?: 'monotone' | 'natural' | 'linear' | 'step' | 'stepAfter'
  /** `horizontal` swaps the axes: categories on the left, values running to the right */
  orientation?: 'vertical' | 'horizontal'
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** Click legend items to show / hide series */
  interactiveLegend?: boolean
  referenceLine?: { value: number; label?: string; color?: string }
  /** Marker lines: vertical at `x` (a release, the forecast start), horizontal at `y` */
  annotations?: readonly ChartAnnotation[]
  xTickFormatter?: (value: unknown) => string
  leftYTickFormatter?: (value: unknown) => string
  rightYTickFormatter?: (value: unknown) => string
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
  leftYAxisWidth?: number | 'auto'
  rightYAxisWidth?: number | 'auto'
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
  /** Title of the right Y axis */
  rightYTitle?: string
  /** Any other Recharts `XAxis` props: `type`, `scale`, `domain`, `interval`, `angle`, `reversed` … */
  xAxisProps?: Partial<XAxisProps>
  /** Any other Recharts `YAxis` props: `scale`, `tickCount`, `reversed`, `orientation` … */
  yAxisProps?: Partial<YAxisProps>
  /** Any other Recharts `YAxis` props of the right axis */
  rightYAxisProps?: Partial<YAxisProps>
  /** Called with the data row and its index when a position is clicked */
  onPointClick?: (row: object, index: number) => void
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. ReferenceArea or a custom ChartTooltip */
  children?: React.ReactNode
}

export interface ComposedSeries {
  type: 'bar' | 'line' | 'area' | 'scatter'
  /** Field with the value, or with a `[low, high]` pair to draw a range */
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  yAxisId?: 'left' | 'right'
  stackId?: string
  dashed?: boolean
  barSize?: number
  strokeWidth?: number
  fillOpacity?: number
  /** Curve of this line or area; defaults to the chart's `curve` */
  curve?: ComposedChartProps['curve']
  /** Dots on a line; on by default */
  showDots?: boolean
  /** Shows the value above each bar or point */
  showLabels?: boolean
  /** Field with the error of each point: a distance, or `[below, above]` */
  errorKey?: string
  /** Draws bars or areas as a pattern, so series differ without relying on color */
  pattern?: ChartPattern
}

export function ComposedChart({
  data,
  xKey,
  series,
  config,
  tone,
  curve = 'monotone',
  orientation = 'vertical',
  showGrid = true,
  showXAxis = true,
  showYAxis = true,
  showTooltip = true,
  showLegend = true,
  interactiveLegend = true,
  referenceLine,
  annotations,
  xTickFormatter,
  leftYTickFormatter,
  rightYTickFormatter,
  valueFormatter,
  labelFormatter,
  leftYAxisWidth = 'auto',
  rightYAxisWidth = 'auto',
  margin,
  bands,
  markers,
  brush = false,
  zoomable = false,
  syncId,
  xTitle,
  yTitle,
  rightYTitle,
  xAxisProps,
  yAxisProps,
  rightYAxisProps,
  onPointClick,
  animate = true,
  className,
  children,
  ...props
}: ComposedChartProps) {
  const uid = React.useId().replace(/:/g, '')
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const interaction = useChartInteraction({ data, zoomable, onPointClick })
  const visibleData = interaction.data
  const [hiddenKeys, toggleKey] = useChartHiddenKeys()

  const isHorizontal = orientation === 'horizontal'
  const hasRightAxis = !isHorizontal && series.some((s) => s.yAxisId === 'right')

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
      visibleData.map((row) => {
        const record = row as Record<string, unknown>
        const label = String(record[xKey] ?? '')
        const parts = resolvedSeries
          .filter((s) => !hiddenKeys.has(s.dataKey) && record[s.dataKey] !== undefined)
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
      className={cn('aspect-auto', showLegend ? 'h-68' : 'h-60', className)}
      {...props}
    >
      <RechartsComposedChart
        data={visibleData}
        layout={isHorizontal ? 'vertical' : 'horizontal'}
        syncId={syncId}
        margin={{
          top: margin?.top ?? (series.some((s) => s.showLabels) ? 22 : 8),
          right: margin?.right ?? (hasRightAxis ? 8 : 10),
          bottom: margin?.bottom ?? 0,
          left: margin?.left ?? 6,
        }}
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

        <defs>
          {resolvedSeries
            .filter((s) => s.type === 'area')
            .map((s) => (
              <linearGradient
                key={s.dataKey}
                id={`glaze-composed-${uid}-${s.dataKey}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.resolvedColor} stopOpacity={s.fillOpacity ?? 0.24} />
                <stop offset="96%" stopColor={s.resolvedColor} stopOpacity={0.01} />
              </linearGradient>
            ))}
        </defs>

        {showGrid && (
          <CartesianGrid
            yAxisId="left"
            vertical={isHorizontal}
            horizontal={!isHorizontal}
            stroke={theme.gridColor}
          />
        )}

        {/* Hidden rather than left out: the tooltip title, bands and markers still need its field */}
        <XAxis
          hide={!showXAxis}
          type={isHorizontal ? 'number' : 'category'}
          dataKey={isHorizontal ? undefined : xKey}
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
          yAxisId="left"
          hide={!showYAxis}
          type={isHorizontal ? 'category' : 'number'}
          dataKey={isHorizontal ? xKey : undefined}
          width={leftYAxisWidth}
          axisLine={false}
          tickLine={false}
          tickMargin={6}
          tick={{ fill: theme.axisColor }}
          tickFormatter={leftYTickFormatter ? (v) => leftYTickFormatter(v) : undefined}
          label={chartAxisTitle(yTitle, 'left', theme.axisColor)}
          {...yAxisProps}
        />

        {hasRightAxis && (
          <YAxis
            hide={!showYAxis}
            yAxisId="right"
            orientation="right"
            width={rightYAxisWidth}
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={rightYTickFormatter ? (v) => rightYTickFormatter(v) : undefined}
            label={chartAxisTitle(rightYTitle, 'right', theme.axisColor)}
            {...rightYAxisProps}
          />
        )}

        {referenceLine && (
          <ReferenceLine
            yAxisId="left"
            x={isHorizontal ? referenceLine.value : undefined}
            y={isHorizontal ? undefined : referenceLine.value}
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

        {showTooltip && (
          <ChartTooltip
            cursor={{ fill: theme.cursorFill, radius: 6 }}
            content={<ChartTooltipContent valueFormatter={valueFormatter} labelFormatter={labelFormatter} />}
          />
        )}

        {resolvedSeries.map((s) => {
          const hide = hiddenKeys.has(s.dataKey)
          const yAxisId = isHorizontal ? 'left' : (s.yAxisId ?? 'left')
          const extras = (
            <>
              {s.errorKey && <ChartErrorBar dataKey={s.errorKey} />}
              {s.showLabels && (
                <ChartValueLabels
                  dataKey={s.dataKey}
                  position={isHorizontal ? 'right' : 'top'}
                  formatter={valueFormatter}
                />
              )}
            </>
          )
          if (s.type === 'scatter') {
            return (
              <Scatter
                key={s.dataKey}
                hide={hide}
                yAxisId={yAxisId}
                dataKey={s.dataKey}
                name={String(s.resolvedLabel)}
                fill={s.resolvedColor}
                isAnimationActive={shouldAnimate}
                animationDuration={CHART_ANIMATION_DURATION}
                animationEasing={CHART_ANIMATION_EASING}
              >
                {extras}
              </Scatter>
            )
          }
          if (s.type === 'bar') {
            return (
              <Bar
                key={s.dataKey}
                hide={hide}
                yAxisId={yAxisId}
                dataKey={s.dataKey}
                name={String(s.resolvedLabel)}
                stackId={s.stackId}
                fill={chartFill(s.resolvedColor, s.pattern)}
                barSize={s.barSize ?? 20}
                radius={isHorizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]}
                isAnimationActive={shouldAnimate}
                animationDuration={CHART_ANIMATION_DURATION}
                animationEasing={CHART_ANIMATION_EASING}
              >
                {extras}
              </Bar>
            )
          }
          if (s.type === 'area') {
            return (
              <Area
                key={s.dataKey}
                hide={hide}
                yAxisId={yAxisId}
                type={s.curve ?? curve}
                dataKey={s.dataKey}
                name={String(s.resolvedLabel)}
                stackId={s.stackId}
                stroke={s.resolvedColor}
                strokeWidth={s.strokeWidth ?? 2}
                strokeDasharray={s.dashed ? '5 4' : undefined}
                fill={s.pattern ? chartFill(s.resolvedColor, s.pattern) : `url(#glaze-composed-${uid}-${s.dataKey})`}
                fillOpacity={s.pattern ? (s.fillOpacity ?? 0.6) : 1}
                dot={false}
                activeDot={{ r: 4, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
                isAnimationActive={shouldAnimate}
                animationDuration={CHART_ANIMATION_DURATION}
                animationEasing={CHART_ANIMATION_EASING}
              >
                {extras}
              </Area>
            )
          }
          return (
            <Line
              key={s.dataKey}
              hide={hide}
              yAxisId={yAxisId}
              type={s.curve ?? curve}
              dataKey={s.dataKey}
              name={String(s.resolvedLabel)}
              stroke={s.resolvedColor}
              strokeWidth={s.strokeWidth ?? 2}
              strokeDasharray={s.dashed ? '5 4' : undefined}
              strokeLinecap="round"
              dot={
                s.showDots === false
                  ? false
                  : { r: 3.5, fill: theme.tile.bg, stroke: s.resolvedColor, strokeWidth: 2 }
              }
              activeDot={{ r: 4.5, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
              isAnimationActive={shouldAnimate}
              animationDuration={CHART_ANIMATION_DURATION}
              animationEasing={CHART_ANIMATION_EASING}
            >
              {extras}
            </Line>
          )
        })}
        {/* After the series: Recharts stacks marker points and scatter points on one layer, in document order */}
        <ChartMarks bands={bands} annotations={annotations} markers={markers} yAxisId="left" />
        {brush && (
          <ChartBrush dataKey={xKey} tickFormatter={xTickFormatter} {...(brush === true ? undefined : brush)} />
        )}
        {zoomable && <ChartZoom interaction={interaction} yAxisId="left" />}
        {children}
      </RechartsComposedChart>
    </ChartContainer>
  )
}
```
