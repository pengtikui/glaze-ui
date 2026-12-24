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
  label: string
  value: string | number
  delta?: string
  points?: number[]
  subMetrics: HeroSubMetric[]
  tone?: TileTone
}

export function HeroMetricCard({
  label,
  value,
  delta,
  points = [18, 22, 16, 28, 46, 38, 24, 48, 82, 74, 96, 102],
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
      <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <span className="flex flex-wrap items-center gap-3.5">
        <span className="font-glaze-display text-[48px] leading-[50px] sm:text-[68px] sm:leading-[68px] font-bold tracking-[-0.03em]">
          {value}
        </span>
        {delta && (
          <span
            className="rounded-full px-2.5 py-1 text-[14px] font-semibold"
            style={{ backgroundColor: theme.track, color: theme.ink }}
          >
            {delta}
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
            <span className="text-[14px]" style={{ color: theme.soft }}>
              {m.label}
            </span>
            <span className="font-glaze-display text-[22px] font-semibold">
              {m.value}
            </span>
          </span>
        ))}
      </div>
    </Tile>
  )
}
