import * as React from 'react'
import { cn } from 'cn'
import { AreaChart } from '@/components/ui/area-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface HeroSubMetric {
  label: string
  value: string | number
}

export interface HeroMetricCardProps extends CardTileProps<'w' | 't' | 'l' | 'f'> {
  /** Name of the metric */
  label: string
  /** Current value, shown large */
  value: string | number
  /** Formatted change shown in a pill beside the value */
  delta?: string
  /** Values of the area chart, oldest first */
  points: number[]
  /** Secondary figures shown in equal columns below the chart */
  subMetrics: HeroSubMetric[]
  /** Card background */
  tone?: TileTone
}

export function HeroMetricCard({
  label,
  value,
  delta,
  points,
  subMetrics,
  tone = 'sky',
  size = 'l',
  className,
  ...props
}: HeroMetricCardProps) {
  const theme = TILE_THEMES[tone]
  const chartData = React.useMemo(
    () => points.map((v, i) => ({ idx: `#${i + 1}`, value: v })),
    [points],
  )

  const chart = (
    <div className={cn('relative w-full flex-1', size === 'w' ? 'min-h-16' : 'min-h-30')}>
      <AreaChart
        data={chartData}
        xKey="idx"
        series={[{ dataKey: 'value', label, color: theme.accent, strokeWidth: 3, fillOpacity: 0.24 }]}
        tone={tone}
        showGrid={false}
        showXAxis={false}
        showYAxis={false}
        margin={{ top: 8, right: 4, bottom: 2, left: 4 }}
        className="absolute inset-0 h-full"
      />
    </div>
  )

  if (size === 'w') {
    return (
      <Tile size="w" tone={tone} className={cn('@container', className)} data-slot="hero-metric-card" {...props}>
        <div className="flex flex-1 flex-col gap-4 @sm:flex-row @sm:gap-6">
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
            <span className="flex items-baseline justify-between gap-2 text-sm font-medium" style={{ color: theme.soft }}>
              <span className="truncate">{label}</span>
              {delta && <bdi dir="ltr" className="shrink-0 font-semibold" style={{ color: theme.ink }}>{delta}</bdi>}
            </span>
            <span className="font-glaze-display text-5xl font-bold tracking-tight">{value}</span>
            <span className="flex gap-4">
              {subMetrics.map((m, i) => (
                <span key={i} className="flex min-w-0 flex-col">
                  <span className="truncate text-xs" style={{ color: theme.soft }}>{m.label}</span>
                  <span className="font-glaze-display text-base font-semibold">{m.value}</span>
                </span>
              ))}
            </span>
          </div>
          {chart}
        </div>
      </Tile>
    )
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-2.5', className)} data-slot="hero-metric-card" {...props}>
      <span className="text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <span className="flex flex-wrap items-center gap-3.5">
        <span className="font-glaze-display text-5xl leading-12.5 sm:text-6xl sm:leading-17 font-bold tracking-tight">
          {value}
        </span>
        {delta && (
          <span
            className="rounded-full px-2.5 py-1 text-sm font-semibold"
            style={{ backgroundColor: theme.track, color: theme.ink }}
          >
            <bdi dir="ltr">{delta}</bdi>
          </span>
        )}
      </span>
      {chart}
      <div
        className="grid pt-3.5"
        style={{
          gridTemplateColumns: `repeat(${subMetrics.length}, minmax(0, 1fr))`,
          borderTop: `1px solid ${theme.divider}`,
        }}
      >
        {subMetrics.map((m, i) => (
          <span key={i} className="flex flex-col gap-0.5">
            <span className="text-sm" style={{ color: theme.soft }}>
              {m.label}
            </span>
            <span className="font-glaze-display text-xl font-semibold">
              {m.value}
            </span>
          </span>
        ))}
      </div>
    </Tile>
  )
}
