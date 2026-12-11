# PieChart (饼图)

> 饼图和环形图。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/pie-chart
```

- **Registry JSON**: `/r/pie-chart.json`
- **Import Path**: `@/components/ui/pie-chart`
- **Exports**: `PieChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## API Reference

### PieChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `PieChartItem[]` | — | — |
| `variant?` | `'donut' \| 'pie'` | `'donut'` | 环形图或实心饼图 |
| `tone?` | `TileTone` | — | — |
| `innerRadius?` | `number \| string` | — | — |
| `outerRadius?` | `number \| string` | `'88%'` | — |
| `paddingAngle?` | `number` | — | — |
| `cornerRadius?` | `number` | — | — |
| `centerValue?` | `React.ReactNode` | — | 环形图中心的主数值 |
| `centerLabel?` | `React.ReactNode` | — | 环形图中心数值下方的说明 |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | 追加到 Recharts 图表里的元素，如自定义的 ChartTooltip |

### Supporting Types

#### `PieChartItem`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `display` | `string` | No |

## Source Code

```tsx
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
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'

export interface PieChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: PieChartItem[]
  /** 环形图或实心饼图 */
  variant?: 'donut' | 'pie'
  tone?: TileTone
  innerRadius?: number | string
  outerRadius?: number | string
  paddingAngle?: number
  cornerRadius?: number
  /** 环形图中心的主数值 */
  centerValue?: React.ReactNode
  /** 环形图中心数值下方的说明 */
  centerLabel?: React.ReactNode
  showTooltip?: boolean
  showLegend?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  animate?: boolean
  /** 追加到 Recharts 图表里的元素，如自定义的 ChartTooltip */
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

  return (
    <ChartContainer
      config={config}
      tone={tone}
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
          isAnimationActive={animate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
        {isDonut && (centerValue !== undefined || centerLabel !== undefined) && (
          <ChartCenter>
            {centerValue !== undefined && (
              <span
                className="font-glaze-display text-[28px] leading-8 font-extrabold tracking-[-0.02em]"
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
```
