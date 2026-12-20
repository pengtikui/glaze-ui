# AreaChart (面积图)

> 面积图，支持多序列和堆叠。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/area-chart
```

- **Registry JSON**: `/r/area-chart.json`
- **Import Path**: `@/components/ui/area-chart`
- **Exports**: `AreaChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- 展示随时间变化的累计量、流量规模或堆叠构成趋势，支持事件标注线（annotations）

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart (折线图)](/llms/components/line-chart.md) | 多条指标线交叉频繁，填充面积会造成遮挡 |
| [BarChart (柱状图)](/llms/components/bar-chart.md) | 强调每个离散周期的独立数值高低 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 按数据点依次读取并播报 |
| `Home / End` | 跳到首尾数据点 |
| `Esc` | 清除当前读取焦点 |

- **Reduced Motion**: useChartAnimate 在系统减动效时关闭 Recharts 过渡动画

## API Reference

### AreaChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | — |
| `xKey` | `string` | — | — |
| `series` | `AreaSeries[]` | — | — |
| `config?` | `ChartConfig` | — | — |
| `tone?` | `TileTone` | — | — |
| `curve?` | `'monotone' \| 'natural' \| 'linear' \| 'step' \| 'stepAfter'` | `'monotone'` | — |
| `stacked?` | `boolean` | `false` | — |
| `gradient?` | `boolean` | `true` | — |
| `showGrid?` | `boolean` | `true` | — |
| `showXAxis?` | `boolean` | `true` | — |
| `showYAxis?` | `boolean` | `false` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `interactiveLegend?` | `boolean` | `true` | 点图例显示 / 隐藏序列 |
| `showDots?` | `boolean` | `false` | — |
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

#### `AreaSeries`

| Property | Type | Required |
| --- | --- | --- |
| `dataKey` | `string` | Yes |
| `label` | `string` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `fillOpacity` | `number` | No |
| `strokeWidth` | `number` | No |
| `dashed` | `boolean` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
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

export interface AreaChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly object[]
  xKey: string
  series: AreaSeries[]
  config?: ChartConfig
  tone?: TileTone
  curve?: 'monotone' | 'natural' | 'linear' | 'step' | 'stepAfter'
  stacked?: boolean
  gradient?: boolean
  showGrid?: boolean
  showXAxis?: boolean
  showYAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** 点图例显示 / 隐藏序列 */
  interactiveLegend?: boolean
  showDots?: boolean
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

export interface AreaSeries {
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  fillOpacity?: number
  strokeWidth?: number
  dashed?: boolean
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
}: AreaChartProps) {
  const uid = React.useId().replace(/:/g, '')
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
      <RechartsAreaChart data={data} margin={chartMargin}>
        {gradient && (
          <defs>
            {resolvedSeries.map((s) => {
              const topOpacity = s.fillOpacity ?? (stacked ? 0.36 : 0.24)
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
          <CartesianGrid vertical={false} stroke={theme.gridColor} strokeDasharray="3 4" />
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
            cursor={{ stroke: theme.cursorStroke, strokeWidth: 1.25, strokeDasharray: '4 4' }}
            content={
              <ChartTooltipContent valueFormatter={valueFormatter} labelFormatter={labelFormatter} />
            }
          />
        )}

        {resolvedSeries.map((s) => (
          <Area
            key={s.dataKey}
            hide={hiddenKeys.has(s.dataKey)}
            type={curve}
            dataKey={s.dataKey}
            name={String(s.resolvedLabel)}
            stackId={stacked ? 'glaze-stack' : undefined}
            stroke={s.resolvedColor}
            strokeWidth={s.strokeWidth ?? 2.5}
            strokeDasharray={s.dashed ? '5 4' : undefined}
            strokeLinecap="round"
            fill={gradient ? `url(#glaze-area-${uid}-${s.dataKey})` : s.resolvedColor}
            fillOpacity={gradient ? 1 : (s.fillOpacity ?? 0.16)}
            dot={
              showDots
                ? { r: 3.5, fill: theme.tile.bg, stroke: s.resolvedColor, strokeWidth: 2 }
                : false
            }
            activeDot={{ r: 4.5, fill: s.resolvedColor, stroke: theme.tile.bg, strokeWidth: 2 }}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          />
        ))}

        {children}
      </RechartsAreaChart>
    </ChartContainer>
  )
}
```
