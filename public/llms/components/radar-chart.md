# RadarChart (雷达图)

> 雷达图，可以对比两组数据。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/radar-chart
```

- **Registry JSON**: `/r/radar-chart.json`
- **Import Path**: `@/components/ui/radar-chart`
- **Exports**: `RadarChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/tokens`

## When to Use & Alternatives

- 3–8 个固定维度的综合能力画像或多对象能力对比（模型评测、岗位画像）

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart (柱状图)](/llms/components/bar-chart.md) | 维度超过 8 个或需要精确读取每个维度数值 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 按数据点依次读取并播报 |
| `Home / End` | 跳到首尾数据点 |
| `Esc` | 清除当前读取焦点 |

- **Reduced Motion**: useChartAnimate 在系统减动效时关闭 Recharts 过渡动画

## API Reference

### RadarChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly object[]` | — | — |
| `angleKey` | `string` | — | — |
| `series` | `RadarSeries[]` | — | — |
| `config?` | `ChartConfig` | — | — |
| `tone?` | `TileTone` | — | — |
| `domain?` | `[number, number]` | `[0, 100]` | — |
| `gridType?` | `'polygon' \| 'circle'` | `'polygon'` | — |
| `outerRadius?` | `number \| string` | `'74%'` | — |
| `showGrid?` | `boolean` | `true` | — |
| `showRadiusAxis?` | `boolean` | `false` | — |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `interactiveLegend?` | `boolean` | `true` | 点图例显示 / 隐藏序列 |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | 追加到 Recharts 图表里的元素，如 ReferenceArea、自定义的 ChartTooltip |

### Supporting Types

#### `RadarSeries`

| Property | Type | Required |
| --- | --- | --- |
| `dataKey` | `string` | Yes |
| `label` | `string` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `fillOpacity` | `number` | No |
| `strokeWidth` | `number` | No |

## Source Code

```tsx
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
  data: readonly object[]
  angleKey: string
  series: RadarSeries[]
  config?: ChartConfig
  tone?: TileTone
  domain?: [number, number]
  gridType?: 'polygon' | 'circle'
  outerRadius?: number | string
  showGrid?: boolean
  showRadiusAxis?: boolean
  showTooltip?: boolean
  showLegend?: boolean
  /** 点图例显示 / 隐藏序列 */
  interactiveLegend?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  animate?: boolean
  /** 追加到 Recharts 图表里的元素，如 ReferenceArea、自定义的 ChartTooltip */
  children?: React.ReactNode
}

export interface RadarSeries {
  dataKey: string
  label?: string
  color?: string
  hue?: Hue
  unit?: string
  fillOpacity?: number
  strokeWidth?: number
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
```
