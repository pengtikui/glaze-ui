import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface SparkMetricCardProps extends CardTileProps {
  /** Metric name */
  label: string
  /** Main value */
  value: string | number
  /** Value unit */
  unit?: string
  /** Trend series (for the area, line or mini bar sparkline) */
  points: number[]
  /** Sparkline style: area / bar (mini bars) / line */
  variant?: 'area' | 'bar' | 'line'
  /** Period-over-period change, e.g. +12.4% */
  delta?: string
  /** Semantic status of the change, drives its text colour */
  deltaStatus?: Status
  /** Sparkline accent hue (defaults to the card accent) */
  hue?: Hue
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

export function SparkMetricCard({
  label,
  value,
  unit,
  points,
  variant = 'area',
  delta,
  deltaStatus = 'normal',
  hue,
  size = 's',
  tone = 'white',
  className,
  ...props
}: SparkMetricCardProps) {
  const theme = TILE_THEMES[tone]
  const deltaHue = DELTA_HUES[deltaStatus]
  const accent = hue
    ? theme.dark
      ? HUE_PALETTES[hue][300]
      : HUE_PALETTES[hue][500]
    : theme.accent

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="spark-metric-card"
      className={cn(className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        {delta && (
          <span
            className="shrink-0 text-xs font-medium whitespace-nowrap tabular-nums"
            style={{
              color: deltaHue ? HUE_PALETTES[deltaHue][theme.dark ? 300 : 700] : theme.soft,
            }}
          >
            {delta}
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="font-glaze-display text-5xl leading-12.5 font-bold tracking-tight tabular-nums">
          {value}
        </span>
        {unit && (
          <span className="text-sm font-semibold" style={{ color: theme.soft }}>
            {unit}
          </span>
        )}
      </div>

      <SparkChart
        data={points}
        variant={variant}
        color={accent}
        mutedColor={theme.mutedBar}
        label={label}
        unit={unit}
        tone={tone}
        className={variant === 'bar' ? 'h-8.5' : 'h-10'}
      />
    </Tile>
  )
}
