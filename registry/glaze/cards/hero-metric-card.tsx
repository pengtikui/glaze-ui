import * as React from 'react'
import { cn } from 'cn'
import { AreaChart } from '@/components/ui/area-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface HeroSubMetric {
  label: string
  value: string | number
}

export interface HeroMetricCardProps extends CardTileProps {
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
      <div className="relative min-h-30 flex-1 w-full">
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
