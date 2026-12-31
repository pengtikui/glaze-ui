import { HeartIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface HealthPulseCardProps extends CardTileProps<'s' | 'w'> {
  /** Caption in the card header, also the chart label */
  label?: string
  /** Heart rate in beats per minute */
  bpm: number
  /** Recent readings in beats per minute for the line chart, oldest first */
  points: number[]
  /** Line under the chart describing the heart rate zone */
  zone: string
  /** Card background */
  tone?: TileTone
}

export function HealthPulseCard({
  label = '静息心率',
  bpm,
  points,
  zone,
  tone = 'rose',
  size = 's',
  className,
  ...props
}: HealthPulseCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="health-pulse-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        <HeartIcon size={18} weight="fill" style={{ color: theme.accent }} />
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-glaze-display text-5xl leading-none font-bold">
          {bpm}
        </span>
        <span className="text-sm font-semibold" style={{ color: theme.soft }}>
          bpm
        </span>
      </div>
      <SparkChart
        data={points}
        variant="line"
        curve="linear"
        color={theme.accent}
        label={label}
        unit="bpm"
        tone={tone}
        className="h-7.5"
        strokeWidth={2.2}
      />
      <span className="truncate text-xs" style={{ color: theme.soft }}>
        {zone}
      </span>
    </Tile>
  )
}
