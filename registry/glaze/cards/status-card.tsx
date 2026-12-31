import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Status, type TileTone } from '@/lib/tokens'

export interface StatusCardProps extends CardTileProps<'s' | 'w'> {
  /** Name of what is being monitored */
  label: string
  /** Current state, shown large */
  statusText: string
  /** Detail line under the state */
  description: string
  /** State shown by the dot */
  status?: Status
  /** Card background */
  tone?: TileTone
  /** Adds a ripple to the status dot */
  animated?: boolean
  /** Called on click; setting it makes the card interactive */
  onClick?: () => void
}

export function StatusCard({
  label,
  statusText,
  description,
  status = 'normal',
  tone = 'mint',
  animated = true,
  onClick,
  size = 's',
  className,
  ...props
}: StatusCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile render={onClick ? <button type="button" /> : undefined} size={size} tone={tone} onClick={onClick} interactive={Boolean(onClick)} data-slot="status-card" className={cn('@container', className)} {...props}>
      <StatusDot status={status} mode={animated ? 'ripple' : 'static'} size="lg" className="absolute end-6.5 top-7" />
      <span className="truncate pe-6 text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <span className={cn('flex min-w-0 flex-col gap-1', size === 'w' && '@sm:flex-row @sm:items-end @sm:justify-between @sm:gap-6')}>
        <span className="-mb-1 truncate pb-1 font-glaze-display text-5xl leading-12.5 font-bold">
          {statusText}
        </span>
        <span className="truncate text-sm" style={{ color: theme.soft }}>
          {description}
        </span>
      </span>
    </Tile>
  )
}
