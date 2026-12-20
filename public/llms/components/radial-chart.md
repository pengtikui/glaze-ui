# RadialChart (环形进度与仪表盘)

> 多环进度图和半圆仪表盘。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/radial-chart
```

- **Registry JSON**: `/r/radial-chart.json`
- **Import Path**: `@/components/ui/radial-chart`
- **Exports**: `RadialChart`, `GaugeChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 单个或多个目标的完成度环形条、半圆仪表盘（GaugeChart）

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart (饼图)](/llms/components/pie-chart.md) | 展示各分类加总为 100% 的占比拆分 |
| [Progress (进度条)](/llms/components/progress.md) | 列表或表单内简洁的线性进度条 |
| [BulletChart (子弹图)](/llms/components/bullet-chart.md) | 空间紧凑且需要标出目标线与优/良/差区间 |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate 在系统减动效时关闭 Recharts 过渡动画

## API Reference

### RadialChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `RadialChartItem[]` | — | — |
| `max?` | `number` | `100` | 满环对应的数值 |
| `tone?` | `TileTone` | — | — |
| `startAngle?` | `number` | `90` | — |
| `endAngle?` | `number` | `-270` | — |
| `innerRadius?` | `number \| string` | `'36%'` | — |
| `outerRadius?` | `number \| string` | `'92%'` | — |
| `barSize?` | `number` | `12` | — |
| `centerValue?` | `React.ReactNode` | — | 中心的主数值 |
| `centerLabel?` | `React.ReactNode` | — | 中心数值下方的说明 |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | 追加到 Recharts 图表里的元素，如自定义的 ChartTooltip |

### GaugeChart

Extends: `Omit<React.ComponentProps<'div'>, 'children' | 'color'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | — |
| `max?` | `number` | `100` | — |
| `label?` | `string` | `'数值'` | — |
| `valueText?` | `React.ReactNode` | — | 替换中心显示的数值文本 |
| `unit?` | `string` | — | — |
| `subLabel?` | `React.ReactNode` | — | 数值下方的说明 |
| `variant?` | `'semicircle' \| 'ring'` | `'semicircle'` | 半圆仪表或整圆进度环 |
| `color?` | `string` | — | 进度色，优先于 hue |
| `hue?` | `Hue` | — | — |
| `trackColor?` | `string` | — | 轨道色 |
| `tone?` | `TileTone` | — | — |
| `barSize?` | `number` | — | 环的粗细（px） |
| `showTooltip?` | `boolean` | `false` | — |
| `animate?` | `boolean` | `true` | — |

### Supporting Types

#### `RadialChartItem`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `color` | `string` | No |
| `hue` | `Hue` | No |

## Source Code

```tsx
import * as React from 'react'
import {
  PolarAngleAxis,
  RadialBar,
  RadialBarChart as RechartsRadialBarChart,
} from 'recharts'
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
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'

export interface RadialChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: RadialChartItem[]
  /** 满环对应的数值 */
  max?: number
  tone?: TileTone
  startAngle?: number
  endAngle?: number
  innerRadius?: number | string
  outerRadius?: number | string
  barSize?: number
  /** 中心的主数值 */
  centerValue?: React.ReactNode
  /** 中心数值下方的说明 */
  centerLabel?: React.ReactNode
  showTooltip?: boolean
  showLegend?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  animate?: boolean
  /** 追加到 Recharts 图表里的元素，如自定义的 ChartTooltip */
  children?: React.ReactNode
}

export interface RadialChartItem {
  name: string
  value: number
  color?: string
  hue?: Hue
}

export function RadialChart({
  data,
  max = 100,
  tone,
  startAngle = 90,
  endAngle = -270,
  innerRadius = '36%',
  outerRadius = '92%',
  barSize = 12,
  centerValue,
  centerLabel,
  showTooltip = true,
  showLegend = false,
  valueFormatter,
  animate = true,
  className,
  children,
  ...props
}: RadialChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)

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
      <RechartsRadialBarChart
        data={resolvedData}
        cx="50%"
        cy="50%"
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        barSize={barSize}
        startAngle={startAngle}
        endAngle={endAngle}
      >
        <PolarAngleAxis type="number" domain={[0, max]} tick={false} axisLine={false} />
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
        <RadialBar
          dataKey="value"
          cornerRadius={999}
          background={{ fill: theme.tile.track }}
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        />
        {(centerValue !== undefined || centerLabel !== undefined) && (
          <ChartCenter>
            {centerValue !== undefined && (
              <span
                className="font-glaze-display text-[22px] leading-7 font-semibold"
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
      </RechartsRadialBarChart>
    </ChartContainer>
  )
}

export interface GaugeChartProps extends Omit<React.ComponentProps<'div'>, 'children' | 'color'> {
  value: number
  max?: number
  label?: string
  /** 替换中心显示的数值文本 */
  valueText?: React.ReactNode
  unit?: string
  /** 数值下方的说明 */
  subLabel?: React.ReactNode
  /** 半圆仪表或整圆进度环 */
  variant?: 'semicircle' | 'ring'
  /** 进度色，优先于 hue */
  color?: string
  hue?: Hue
  /** 轨道色 */
  trackColor?: string
  tone?: TileTone
  /** 环的粗细（px） */
  barSize?: number
  showTooltip?: boolean
  animate?: boolean
}

/** 默认尺寸：半圆 148 × 86，整圆 96 × 96 */
const GAUGE_DEFAULT_SIZE = {
  semicircle: { width: 148, height: 86, className: 'h-21.5 w-37' },
  ring: { width: 96, height: 96, className: 'size-24' },
} as const

function useElementSize<T extends HTMLElement>(fallback: { width: number; height: number }) {
  const ref = React.useRef<T>(null)
  const [size, setSize] = React.useState(fallback)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (w > 0 && h > 0) {
        setSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }))
      }
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, size] as const
}

export function GaugeChart({
  value,
  max = 100,
  label = '数值',
  valueText,
  unit,
  subLabel,
  variant = 'semicircle',
  color,
  hue,
  trackColor,
  tone,
  barSize,
  showTooltip = false,
  animate = true,
  className,
  ref,
  ...props
}: GaugeChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const clamped = Math.max(0, Math.min(max, value))
  const accent = color ?? (hue ? HUE_PALETTES[hue][500] : theme.tile.accent)
  const track = trackColor ?? theme.tile.track
  const isSemi = variant === 'semicircle'
  const defaults = GAUGE_DEFAULT_SIZE[variant]

  // Size comes from className; measure it so the geometry below can work in pixels.
  const [rootRef, { width: w, height: h }] = useElementSize<HTMLDivElement>(defaults)
  const mergedRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    },
    [rootRef, ref],
  )
  const thickness = barSize ?? (isSemi ? 12 : 10)

  // Recharts resolves percentage radii against `min(width, height) / 2`, which breaks the
  // semicircle whenever the box is not ~2:1. Resolve the geometry in pixels instead so the
  // arc always fits and stays centered regardless of the box size.
  const EDGE = 1
  // Rounded caps on the semicircle stick out `thickness / 2` below the baseline.
  const capPad = isSemi ? thickness / 2 : 0
  const outerRadius = Math.max(
    thickness,
    isSemi ? Math.min(w / 2 - EDGE, h - capPad - EDGE) : Math.min(w, h) / 2 - EDGE,
  )
  const innerRadius = Math.max(0, outerRadius - thickness)
  const cy = isSemi ? (h - (outerRadius + capPad)) / 2 + outerRadius : h / 2
  const labelBottom = isSemi ? h - cy : undefined

  const data = React.useMemo(
    () => [{ name: label, value: clamped, fill: accent }],
    [label, clamped, accent],
  )

  const config = React.useMemo<ChartConfig>(
    () => ({ [label]: { label, color: accent, unit } }),
    [label, accent, unit],
  )

  return (
    <div
      ref={mergedRef}
      role="img"
      aria-label={`${label} ${valueText ?? `${clamped}${unit ?? '%'}`}`}
      data-slot="gauge-chart"
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center',
        defaults.className,
        className,
      )}
      {...props}
    >
      <ChartContainer config={config} tone={tone} className="absolute inset-0 aspect-auto h-full">
        <RechartsRadialBarChart
          data={data}
          cx={w / 2}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          barSize={thickness}
          startAngle={isSemi ? 180 : 90}
          endAngle={isSemi ? 0 : -270}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        >
          <PolarAngleAxis type="number" domain={[0, max]} tick={false} axisLine={false} />
          {showTooltip && (
            <ChartTooltip content={<ChartTooltipContent surface="ink" compact hideLabel />} />
          )}
          <RadialBar
            dataKey="value"
            cornerRadius={999}
            background={{ fill: track }}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          />
        </RechartsRadialBarChart>
      </ChartContainer>

      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 flex flex-col items-center justify-center text-center',
          !isSemi && 'inset-y-0',
        )}
        style={isSemi ? { bottom: labelBottom } : undefined}
      >
        <span
          className="inline-flex items-baseline gap-0.5 whitespace-nowrap font-glaze-display font-bold"
          style={{
            color: theme.tile.ink,
            fontSize: isSemi ? 24 : 19,
            lineHeight: isSemi ? '26px' : '22px',
          }}
        >
          <span>{valueText ?? (unit ? clamped : `${Math.round((clamped / max) * 100)}%`)}</span>
          {unit && (
            <span className="text-[12px] font-semibold" style={{ color: theme.axisColor }}>
              {unit}
            </span>
          )}
        </span>
        {subLabel && (
          <span className="mt-0.5 text-[12px] font-medium" style={{ color: theme.axisColor }}>
            {subLabel}
          </span>
        )}
      </div>
    </div>
  )
}
```
