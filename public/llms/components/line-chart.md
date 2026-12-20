# LineChart (折线图)

> 折线图，支持多条线和参考线。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/line-chart
```

- **Registry JSON**: `/r/line-chart.json`
- **Import Path**: `@/components/ui/line-chart`
- **Exports**: `LineChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- 展示连续时间序列的趋势走向、多条指标曲线对比，以及关键事件标注（annotations）

| Alternative | When to Choose It Instead |
| --- | --- |
| [AreaChart (面积图)](/llms/components/area-chart.md) | 强调总量规模或需要堆叠面积展示占比构成 |
| [BarChart (柱状图)](/llms/components/bar-chart.md) | 横轴是离散分类而非连续时间 |
| [SparkChart (迷你图)](/llms/components/spark-chart.md) | KPI 卡片内无坐标轴的极简趋势缩略线 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 按数据点依次读取并播报 |
| `Home / End` | 跳到首尾数据点 |
| `Esc` | 清除当前读取焦点 |

- **Reduced Motion**: useChartAnimate 在系统减动效时关闭 Recharts 过渡动画

## API Reference

### LineChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | — |
| `xKey` | `string` | — | — |
| `series` | `LineSeries[]` | — | — |
| `config?` | `ChartConfig` | — | — |
| `tone?` | `TileTone` | — | — |
| `curve?` | `'monotone' \| 'natural' \| 'linear' \| 'step' \| 'stepAfter'` | `'monotone'` | — |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `false` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `interactiveLegend?` | `boolean` | `true` | 点图例显示 / 隐藏序列 |
| `showDots?` | `boolean` | `false` | — |
| `connectNulls?` | `boolean` | `true` | — |
| `referenceLine?` | `{ y: number; label?: string; color?: string }` | — | — |
| `annotations?` | `{ x: string \| number; label?: string; hue?: Hue; color?: string }[]` | — | 竖向事件标注线（如版本发布、上次访问、预测起点） |
| `xAxisTicks?` | `(string \| number)[]` | — | — |
| `xTickFormatter?` | `(value: unknown) => string` | — | — |
| `yTickFormatter?` | `(value: unknown) => string` | — | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `labelFormatter?` | `(label: React.ReactNode) => React.ReactNode` | — | — |
| `yDomain?` | `[number \| 'auto' \| 'dataMin' \| 'dataMax', number \| 'auto' \| 'dataMin' \| 'dataMax']` | — | — |
| `yAxisWidth?` | `number \| 'auto'` | `'auto'` | — |
| `margin?` | `{ top?: number; right?: number; bottom?: number; left?: number }` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | 追加到 Recharts 图表里的元素，如 ReferenceArea、自定义的 ChartTooltip |

### Supporting Types

#### `LineSeries`

| Property | Type | Required |
| --- | --- | --- |
| `dataKey` | `string` | Yes |
| `label` | `string` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `dashed` | `boolean` | No |
| `strokeWidth` | `number` | No |
| `showDots` | `boolean` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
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

export interface LineChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly object[]
  xKey: string
  series: LineSeries[]
  config?: ChartConfig
  tone?: TileTone
  curve?: 'monotone' | 'natural' | 'linear' | 'step' | 'stepAfter'
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** 点图例显示 / 隐藏序列 */
  interactiveLegend?: boolean
  showDots?: boolean
  connectNulls?: boolean
  referenceLine?: { y: number; label?: string; color?: string }
  /** 竖向事件标注线（如版本发布、上次访问、预测起点） */
  annotations?: { x: string | number; label?: string; hue?: Hue; color?: string }[]
  xAxisTicks?: (string | number)[]
  xTickFormatter?: (value: unknown) => string
  yTickFormatter?: (value: unknown) => string
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  labelFormatter?: (label: React.ReactNode) => React.ReactNode
  yDomain?: [number | 'auto' | 'dataMin' | 'dataMax', number | 'auto' | 'dataMin' | 'dataMax']
  yAxisWidth?: number | 'auto'
  margin?: { top?: number; right?: number; bottom?: number; left?: number }
  animate?: boolean
  /** 追加到 Recharts 图表里的元素，如 ReferenceArea、自定义的 ChartTooltip */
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
  animate = true,
  className,
  children,
  ...props
}: LineChartProps) {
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

  const chartMargin = {
    top: margin?.top ?? 8,
    right: margin?.right ?? 12,
    bottom: margin?.bottom ?? (showXAxis ? 0 : 4),
    left: margin?.left ?? (showYAxis ? 4 : showXAxis ? 12 : 4),
  }

  const a11ySummary = React.useMemo(
    () =>
      data.map((row) => {
        const record = row as Record<string, unknown>
        const label = String(record[xKey] ?? '')
        const parts = resolvedSeries
          .filter((s) => !hiddenKeys.has(s.dataKey) && record[s.dataKey] !== undefined && record[s.dataKey] !== null)
          .map((s) => `${s.resolvedLabel} ${String(record[s.dataKey])}${s.unit ? ` ${s.unit}` : ''}`)
        return `${label}：${parts.join('，')}`
      }),
    [data, xKey, resolvedSeries, hiddenKeys],
  )

  return (
    <ChartContainer
      config={mergedConfig}
      tone={tone}
      a11ySummary={a11ySummary}
      className={cn('aspect-auto', showLegend ? 'h-63' : 'h-55', className)}
      {...props}
    >
      <RechartsLineChart data={data} margin={chartMargin}>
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
            strokeDasharray="3 4"
          />
        )}

        {showXAxis && (
          <XAxis
            dataKey={xKey}
            ticks={xAxisTicks}
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            padding={{ left: 6, right: 6 }}
            tick={{ fill: theme.axisColor }}
            tickFormatter={xTickFormatter ? (v) => xTickFormatter(v) : undefined}
          />
        )}

        {(showYAxis || Boolean(referenceLine)) && (
          <YAxis
            hide={!showYAxis}
            width={yAxisWidth}
            domain={
              yDomain ??
              (referenceLine
                ? [0, (dataMax: number) => Math.max(dataMax, Math.ceil(referenceLine.y * 1.12))]
                : undefined)
            }
            axisLine={false}
            tickLine={false}
            tickMargin={6}
            tick={{ fill: theme.axisColor }}
            tickFormatter={yTickFormatter ? (v) => yTickFormatter(v) : undefined}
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

        {annotations?.map((ann, idx) => {
          const stroke = ann.color ?? (ann.hue ? HUE_PALETTES[ann.hue][500] : theme.cursorStroke)
          const labelFill = ann.color ?? (ann.hue ? HUE_PALETTES[ann.hue][700] : theme.axisColor)
          return (
            <ReferenceLine
              key={`${String(ann.x)}-${idx}`}
              x={ann.x}
              stroke={stroke}
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={
                ann.label
                  ? {
                      value: ann.label,
                      position: 'insideTopRight',
                      fill: labelFill,
                      fontSize: 11,
                      fontWeight: 600,
                    }
                  : undefined
              }
            />
          )
        })}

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
              type={curve}
              dataKey={s.dataKey}
              name={String(s.resolvedLabel)}
              stroke={s.resolvedColor}
              strokeWidth={s.strokeWidth ?? 2.5}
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
            />
          )
        })}
        {children}
      </RechartsLineChart>
    </ChartContainer>
  )
}
```
