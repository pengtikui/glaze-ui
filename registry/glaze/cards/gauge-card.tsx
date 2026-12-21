import { cn } from 'cn'
import { GaugeChart } from '@/components/ui/radial-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface GaugeCardProps extends CardTileProps {
  /** Metric label */
  label: string
  /** Secondary label in the top-right corner */
  subLabel?: string
  /** Current percentage (0–100) */
  percent: number
  /** Caption at the bottom */
  description?: string
  /** Gauge accent hue (defaults to the card accent) */
  hue?: Hue
}

export function GaugeCard({
  label,
  subLabel,
  percent,
  description,
  hue,
  tone = 'white',
  size = 's',
  className,
  ...props
}: GaugeCardProps) {
  const theme = TILE_THEMES[tone]
  const clamped = Math.max(0, Math.min(100, percent))
  const gaugeColor = hue
    ? theme.dark
      ? HUE_PALETTES[hue][300]
      : HUE_PALETTES[hue][500]
    : theme.accent

  return (
    <Tile size={size} tone={tone} data-slot="gauge-card" className={className} {...props}>
      <span
        className="flex items-center justify-between gap-2 text-[14px] font-medium"
        style={{ color: theme.soft }}
      >
        <span className="truncate">{label}</span>
        {subLabel && <span className="shrink-0 whitespace-nowrap">{subLabel}</span>}
      </span>
      <div className="self-center">
        <GaugeChart
          value={clamped}
          max={100}
          label={label}
          valueText={`${clamped}%`}
          variant="semicircle"
          color={gaugeColor}
          trackColor={theme.track}
          tone={tone}
          className="h-20.5 w-35.5"
          barSize={12}
        />
      </div>
      {description && (
        <span className="truncate text-center text-[14px]" style={{ color: theme.soft }}>
          {description}
        </span>
      )}
    </Tile>
  )
}
