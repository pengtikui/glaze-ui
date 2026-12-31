import { LightningIcon, StopIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface EvChargingCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Station and charger number */
  station: string
  /** Battery level, 0–100 */
  level: number
  /** Level the charge stops at */
  target?: number
  /** Time left until the target */
  timeLeft: string
  /** Values in the bottom row, such as power, energy and cost, the first two in `s` */
  stats: { label: string; value: string }[]
  /** Called when the stop charging button is clicked */
  onStop?: () => void
}

export function EvChargingCard({
  station,
  level,
  target = 100,
  timeLeft,
  stats,
  onStop,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: EvChargingCardProps) {
  const theme = TILE_THEMES[tone]
  const small = size === 's'

  return (
    <Tile size={size} tone={tone} data-slot="ev-charging-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className={cn('text-sm text-(--tile-soft)', small ? 'line-clamp-2' : 'truncate')}>{station}</span>
          <span className="flex items-center gap-1.5">
            <span className="text-3xl font-bold tracking-tight">{level}%</span>
            <LightningIcon size={18} weight="fill" className="animate-pulse text-(--tile-accent) motion-reduce:animate-none" />
            <span className="text-sm text-(--tile-soft)">{timeLeft}</span>
          </span>
        </div>
        {small ? (
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'secondary'}
            className="size-8"
            aria-label="停止充电"
            onClick={onStop}
          >
            <StopIcon size={14} weight="fill" />
          </Button>
        ) : (
          <Button size="sm" variant={theme.dark ? 'dark-surface' : 'secondary'} onClick={onStop}>
            停止充电
          </Button>
        )}
      </div>

      <div className="relative">
        <div className="relative h-6 overflow-hidden rounded-item bg-(--tile-track)" role="meter" aria-valuenow={level} aria-label="电量">
          <span className="absolute inset-y-0 left-0 bg-(--tile-accent)" style={{ width: `${level}%` }} />
        </div>
        {target < 100 && (
          <span
            className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full bg-(--tile-ink)"
            style={{ left: `${target}%` }}
            role="img"
            aria-label={`充至 ${target}%`}
          />
        )}
      </div>

      <dl className={cn('gap-3', small ? 'grid grid-cols-2' : 'flex justify-between')}>
        {(small ? stats.slice(0, 2) : stats).map((s) => (
          <div key={s.label} className="flex min-w-0 flex-col">
            <dt className="text-xs text-(--tile-soft)">{s.label}</dt>
            <dd className="m-0 truncate text-sm font-semibold">{s.value}</dd>
          </div>
        ))}
      </dl>
    </Tile>
  )
}
