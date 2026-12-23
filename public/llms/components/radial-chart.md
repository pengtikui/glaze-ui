# RadialChart

> Multi-ring radial progress chart and semi-circular gauge.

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

- Circular goal-completion rings or semi-circular gauges (GaugeChart) for one or more targets

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart](/llms/components/pie-chart.md) | Category shares summing to 100% |
| [Progress](/llms/components/progress.md) | Simple linear progress bar inside lists or forms |
| [BulletChart](/llms/components/bullet-chart.md) | Compact single-row target marker with qualitative performance bands |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### RadialChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `RadialChartItem[]` | — | — |
| `max?` | `number` | `100` | Value of a full ring |
| `tone?` | `TileTone` | — | — |
| `startAngle?` | `number` | `90` | — |
| `endAngle?` | `number` | `-270` | — |
| `innerRadius?` | `number \| string` | `'36%'` | — |
| `outerRadius?` | `number \| string` | `'92%'` | — |
| `barSize?` | `number` | `12` | — |
| `stacked?` | `boolean` | `false` | Joins all items into one ring instead of one ring per item |
| `showLabels?` | `boolean` | `false` | Shows the name at the start of each ring |
| `centerValue?` | `React.ReactNode` | — | Main value in the center |
| `centerLabel?` | `React.ReactNode` | — | Caption below the center value |
| `showTooltip?` | `boolean` | `true` | — |
| `showLegend?` | `boolean` | `false` | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `animate?` | `boolean` | `true` | — |
| `children?` | `React.ReactNode` | — | Elements appended inside the Recharts chart, e.g. a custom ChartTooltip |

### GaugeChart

Extends: `Omit<React.ComponentProps<'div'>, 'children' | 'color'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | — |
| `max?` | `number` | `100` | — |
| `label?` | `string` | `'数值'` | — |
| `valueText?` | `React.ReactNode` | — | Replaces the value text shown in the center |
| `unit?` | `string` | — | — |
| `subLabel?` | `React.ReactNode` | — | Caption below the value |
| `variant?` | `'semicircle' \| 'ring'` | `'semicircle'` | Semicircle gauge or full progress ring |
| `color?` | `string` | — | Progress color; takes precedence over hue |
| `hue?` | `Hue` | — | — |
| `trackColor?` | `string` | — | Track color |
| `tone?` | `TileTone` | — | — |
| `barSize?` | `number` | — | Ring thickness (px) |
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
  ChartValueLabels,
  chartLegendOrder,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'

export interface RadialChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: RadialChartItem[]
  /** Value of a full ring */
  max?: number
  tone?: TileTone
  startAngle?: number
  endAngle?: number
  innerRadius?: number | string
  outerRadius?: number | string
  barSize?: number
  /** Joins all items into one ring instead of one ring per item */
  stacked?: boolean
  /** Shows the name at the start of each ring */
  showLabels?: boolean
  /** Main value in the center */
  centerValue?: React.ReactNode
  /** Caption below the center value */
  centerLabel?: React.ReactNode
  showTooltip?: boolean
  showLegend?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  animate?: boolean
  /** Elements appended inside the Recharts chart, e.g. a custom ChartTooltip */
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
  stacked = false,
  showLabels = false,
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
          DATAVIZ_PALETTES.series[idx % DATAVIZ_PALETTES.series.length],
      })),
    [data],
  )

  // Stacked: one row with a field per item, so all of them share a ring
  const rings: object[] = stacked
    ? [Object.fromEntries(resolvedData.map((d, idx) => [`v${idx}`, d.value]))]
    : resolvedData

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
        data={rings}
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
            content={
              stacked
                ? // Recharts lists rows, and a stacked ring is a single row
                  () => (
                    <ChartLegendContent
                      align="center"
                      verticalAlign="bottom"
                      payload={resolvedData.map((d) => ({ value: d.name, color: d.fill, type: 'circle' }))}
                    />
                  )
                : <ChartLegendContent />
            }
          />
        )}
        {stacked ? (
          resolvedData.map((d, idx) => (
            <RadialBar
              key={d.name}
              dataKey={`v${idx}`}
              name={d.name}
              stackId="glaze-radial"
              fill={d.fill}
              cornerRadius={4}
              // One track behind the whole ring
              background={idx === 0 ? { fill: theme.tile.track } : undefined}
              isAnimationActive={shouldAnimate}
              animationDuration={CHART_ANIMATION_DURATION}
              animationEasing={CHART_ANIMATION_EASING}
            />
          ))
        ) : (
          <RadialBar
            dataKey="value"
            cornerRadius={999}
            background={{ fill: theme.tile.track }}
            isAnimationActive={shouldAnimate}
            animationDuration={CHART_ANIMATION_DURATION}
            animationEasing={CHART_ANIMATION_EASING}
          >
            {showLabels && <ChartValueLabels dataKey="name" position="insideStart" color="var(--glaze-on-accent)" />}
          </RadialBar>
        )}
        {(centerValue !== undefined || centerLabel !== undefined) && (
          <ChartCenter>
            {centerValue !== undefined && (
              <span
                className="font-glaze-display text-xl font-semibold"
                style={{ color: theme.tile.ink }}
              >
                {centerValue}
              </span>
            )}
            {centerLabel !== undefined && (
              <span className="mt-0.5 text-xs font-medium" style={{ color: theme.axisColor }}>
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
  /** Replaces the value text shown in the center */
  valueText?: React.ReactNode
  unit?: string
  /** Caption below the value */
  subLabel?: React.ReactNode
  /** Semicircle gauge or full progress ring */
  variant?: 'semicircle' | 'ring'
  /** Progress color; takes precedence over hue */
  color?: string
  hue?: Hue
  /** Track color */
  trackColor?: string
  tone?: TileTone
  /** Ring thickness (px) */
  barSize?: number
  showTooltip?: boolean
  animate?: boolean
}

/** Default size: semicircle 148 × 86, full ring 96 × 96 */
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
            <span className="text-xs font-medium" style={{ color: theme.axisColor }}>
              {unit}
            </span>
          )}
        </span>
        {subLabel && (
          <span className="mt-0.5 text-xs font-medium" style={{ color: theme.axisColor }}>
            {subLabel}
          </span>
        )}
      </div>
    </div>
  )
}
```
