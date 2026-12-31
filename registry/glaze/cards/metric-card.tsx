import * as React from 'react'
import { TrendUpIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface MetricCardProps extends CardTileProps<'s'> {
  /** Name of the metric */
  label: string
  /** Current value of the metric */
  value: string | number
  /** Unit after the value, omit to hide */
  unit?: string
  /** Icon in the top right corner, a rising trend icon if omitted */
  icon?: React.ReactNode
  /** Card background */
  tone?: TileTone
  /** Called when the card is clicked, also makes the card interactive */
  onClick?: () => void
}

export function MetricCard({
  label,
  value,
  unit,
  icon,
  tone = 'sky',
  onClick,
  size = 's',
  className,
  ...props
}: MetricCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile render={onClick ? <button type="button" /> : undefined} size={size} tone={tone} onClick={onClick} interactive={Boolean(onClick)} data-slot="metric-card" className={className} {...props}>
      <span
        className="flex items-center justify-between gap-2 text-sm font-medium"
        style={{ color: theme.soft }}
      >
        <span className="truncate">{label}</span>
        <span className="shrink-0">{icon ?? <TrendUpIcon size={18} weight="bold" />}</span>
      </span>
      <span className="flex items-baseline gap-1.5 whitespace-nowrap">
        <span className="font-glaze-display text-5xl leading-12.5 font-bold tracking-tight">
          {value}
        </span>
        {unit && (
          <span className="text-base font-semibold" style={{ color: theme.soft }}>
            {unit}
          </span>
        )}
      </span>
    </Tile>
  )
}
