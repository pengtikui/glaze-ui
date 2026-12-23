# FunnelChart

> Stage conversion funnel with step-to-step conversion rates.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/funnel-chart
```

- **Registry JSON**: `/r/funnel-chart.json`
- **Import Path**: `@/components/ui/funnel-chart`
- **Exports**: `FunnelChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Strictly monotonic stage conversion analysis (Visit → Sign up → Trial → Paid) with automatic step conversion rates

| Alternative | When to Choose It Instead |
| --- | --- |
| [SankeyChart](/llms/components/sankey-chart.md) | Flows with branching, loops, or multiple converging sources |
| [BarChart](/llms/components/bar-chart.md) | Independent categories without sequential drop-off |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### FunnelChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `readonly FunnelStep[]` | — | — |
| `hue?` | `Hue` | — | Default single hue; falls back to the card's main color or the categorical palette when omitted |
| `variant?` | `'bars' \| 'centered' \| 'trapezoid'` | `'bars'` | `bars`: left-aligned progress bars; `centered`: centered bars; `trapezoid`: a classic funnel with sloped sides |
| `showConversion?` | `boolean` | `false` | Shows step-to-step conversion rates between steps |
| `tone?` | `TileTone` | — | — |
| `animate?` | `boolean` | `true` | Entrance animation of the `trapezoid` variant |

### Supporting Types

#### `FunnelStep`

| Property | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `number` | No |
| `displayValue` | `React.ReactNode` | No |
| `pct` | `number` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-variant` | Layout style (bars | centered) |

## Source Code

```tsx
import * as React from 'react'
import { Funnel, FunnelChart as RechartsFunnelChart, LabelList, useChartWidth } from 'recharts'
import { cn } from 'cn'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'
import { alpha, DATAVIZ_PALETTES, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface FunnelStep {
  label: string
  /** Raw value; pass this, pct, or both */
  value?: number
  /** Custom display text (e.g. "12,480") */
  displayValue?: React.ReactNode
  /** Percentage 0..100; derived from the first step's value when omitted */
  pct?: number
  hue?: Hue
  color?: string
}

export interface FunnelChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  steps: readonly FunnelStep[]
  /** Default single hue; falls back to the card's main color or the categorical palette when omitted */
  hue?: Hue
  /** `bars`: left-aligned progress bars; `centered`: centered bars; `trapezoid`: a classic funnel with sloped sides */
  variant?: 'bars' | 'centered' | 'trapezoid'
  /** Shows step-to-step conversion rates between steps */
  showConversion?: boolean
  tone?: TileTone
  /** Entrance animation of the `trapezoid` variant */
  animate?: boolean
}

type ResolvedStep = FunnelStep & { pct: number; stepRate: number | null; fill: string; display: React.ReactNode }

/** One column of labels at the chart edge, so they never touch the slopes */
function FunnelLabels({ dataKey, side, color }: { dataKey: string; side: 'left' | 'right'; color: string }) {
  const chartWidth = useChartWidth() ?? 0
  return (
    <LabelList
      dataKey={dataKey}
      content={({ viewBox, value }) => {
        if (!viewBox || !('y' in viewBox)) return null
        return (
          <text
            x={side === 'left' ? 0 : chartWidth}
            y={(viewBox.y ?? 0) + (viewBox.height ?? 0) / 2}
            textAnchor={side === 'left' ? 'start' : 'end'}
            dominantBaseline="central"
            fill={color}
            fontSize={12}
            fontWeight={600}
          >
            {value}
          </text>
        )
      }}
    />
  )
}

function FunnelTrapezoid({
  steps,
  tone,
  animate,
  className,
  ...props
}: Omit<React.ComponentProps<'div'>, 'children'> & {
  steps: ResolvedStep[]
  tone?: TileTone
  animate: boolean
}) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const text = (step: ResolvedStep) =>
    typeof step.display === 'string' || typeof step.display === 'number' ? String(step.display) : `${step.pct}%`
  const data = steps.map((step) => ({
    name: step.label,
    value: step.value ?? step.pct,
    fill: step.fill,
    text: text(step),
  }))
  const config: ChartConfig = Object.fromEntries(steps.map((s) => [s.label, { label: s.label, color: s.fill }]))

  return (
    <ChartContainer
      data-slot="funnel-chart"
      data-variant="trapezoid"
      config={config}
      tone={tone}
      a11ySummary={steps.map((s) => `${s.label}：${text(s)}（${s.pct}%）`)}
      className={cn('aspect-auto h-60', className)}
      {...props}
    >
      <RechartsFunnelChart margin={{ top: 4, right: 96, bottom: 4, left: 96 }}>
        <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
        <Funnel
          data={data}
          dataKey="value"
          nameKey="name"
          lastShapeType="rectangle"
          stroke={theme.tile.bg}
          strokeWidth={3}
          isAnimationActive={shouldAnimate}
          animationDuration={CHART_ANIMATION_DURATION}
          animationEasing={CHART_ANIMATION_EASING}
        >
          <FunnelLabels dataKey="name" side="left" color={theme.tile.ink} />
          <FunnelLabels dataKey="text" side="right" color={theme.axisColor} />
        </Funnel>
      </RechartsFunnelChart>
    </ChartContainer>
  )
}

export function FunnelChart({
  steps,
  hue,
  variant = 'bars',
  showConversion = false,
  tone,
  animate = true,
  className,
  ...props
}: FunnelChartProps) {
  const theme = useChartTheme(tone)
  const firstValue = steps[0]?.value ?? 100

  const resolved = steps.map((step, idx) => {
    const pct =
      step.pct !== undefined
        ? Math.max(0, Math.min(100, step.pct))
        : firstValue > 0 && step.value !== undefined
          ? Math.max(0, Math.min(100, Math.round((step.value / firstValue) * 100)))
          : 0
    const prevPct =
      idx > 0
        ? (steps[idx - 1]?.pct ??
          (firstValue > 0 && steps[idx - 1]?.value !== undefined
            ? (steps[idx - 1]!.value! / firstValue) * 100
            : 0))
        : 100
    const stepRate = idx > 0 && prevPct > 0 ? Math.round((pct / prevPct) * 100) : null
    const fill =
      step.color ??
      (step.hue
        ? HUE_PALETTES[step.hue][500]
        : hue
          ? HUE_PALETTES[hue][500]
          : variant !== 'bars'
            ? DATAVIZ_PALETTES.series[idx % DATAVIZ_PALETTES.series.length]
            : theme.tile.accent)
    const display =
      step.displayValue ??
      (step.value !== undefined ? step.value.toLocaleString() : `${pct}%`)

    return { ...step, pct, stepRate, fill, display }
  })

  if (variant === 'trapezoid') {
    return <FunnelTrapezoid steps={resolved} tone={tone} animate={animate} className={className} {...props} />
  }

  return (
    <div
      data-slot="funnel-chart"
      data-variant={variant}
      className={cn('mx-auto flex w-full flex-col gap-3', className)}
      {...props}
    >
      {resolved.map((step, idx) => (
        <div key={step.label} data-slot="funnel-step" className="flex flex-col gap-1.5">
          {showConversion && step.stepRate !== null && (
            <div
              className="flex items-center justify-between text-2xs font-medium"
              style={{ color: theme.axisColor }}
            >
              <span>↓ 转化率 {step.stepRate}%</span>
              {idx === resolved.length - 1 && <span>总转化 {step.pct}%</span>}
            </div>
          )}
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-semibold" style={{ color: theme.tile.ink }}>
              {step.label}
            </span>
            <span
              className="shrink-0 font-glaze-mono font-bold whitespace-nowrap tabular-nums"
              style={{ color: theme.axisColor }}
            >
              {step.display} · {step.pct}%
            </span>
          </div>
          <div
            className={cn(
              'flex h-6 w-full overflow-hidden rounded-icon',
              variant === 'centered' && 'justify-center',
            )}
            style={{
              backgroundColor: theme.isDark ? alpha(theme.tile.ink, 12) : theme.tile.track,
            }}
          >
            <div
              className="h-full rounded-icon transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${Math.max(step.pct, step.pct > 0 ? 4 : 0)}%`,
                backgroundColor: step.fill,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
```
