import { CarIcon, ChatCircleIcon, PhoneIcon, StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface RideTripCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** What the car is doing, such as `Driver on the way` */
  status: string
  /** Minutes until the next stop */
  etaMinutes: number
  /** Share of the way covered, 0–100 */
  progress: number
  /** Driver shown with avatar, name and rating */
  driver: { name: string; initials: string; rating: number; hue?: Hue }
  /** Model and color, not shown in `s` */
  car: string
  /** License plate */
  plate: string
  /** Called when the phone button is clicked */
  onCall?: () => void
  /** Called when the message button is clicked */
  onMessage?: () => void
}

export function RideTripCard({
  status,
  etaMinutes,
  progress,
  driver,
  car,
  plate,
  onCall,
  onMessage,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: RideTripCardProps) {
  const theme = TILE_THEMES[tone]
  const button = theme.dark ? 'dark-surface' : 'secondary'
  const pct = Math.min(100, Math.max(0, progress))

  return (
    <Tile size={size} tone={tone} data-slot="ride-trip-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-lg font-semibold">{status}</span>
        <span className="shrink-0 text-sm text-(--tile-soft)">
          <span className="text-2xl font-semibold tracking-tight text-(--tile-ink)">{etaMinutes}</span> 分钟
        </span>
      </div>

      <div className="relative mx-3.5 h-7" role="progressbar" aria-valuenow={pct} aria-label={status}>
        <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-(--tile-track)" />
        <span
          className="absolute top-1/2 left-0 h-1.5 -translate-y-1/2 rounded-full bg-(--tile-accent)"
          style={{ width: `${pct}%` }}
        />
        <span
          className="absolute top-0 grid size-7 -translate-x-1/2 place-items-center rounded-full bg-(--tile-accent) text-glaze-on-accent"
          style={{ left: `${pct}%` }}
        >
          <CarIcon size={16} weight="fill" />
        </span>
      </div>

      <div className={cn('flex items-center', size === 's' ? 'gap-2' : 'gap-3')}>
        {size !== 's' && (
          <Avatar hue={driver.hue} size="md">
            <AvatarFallback>{driver.initials}</AvatarFallback>
          </Avatar>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base font-semibold">{plate}</span>
          <span className="flex items-center gap-1 truncate text-sm text-(--tile-soft)">
            {driver.name}
            <StarIcon size={12} weight="fill" aria-hidden />
            {size === 's' ? driver.rating : `${driver.rating} · ${car}`}
          </span>
        </div>
        <Button size="icon" variant={button} aria-label="发消息" onClick={onMessage}>
          <ChatCircleIcon size={16} weight="fill" />
        </Button>
        <Button size="icon" variant={button} aria-label="打电话" onClick={onCall}>
          <PhoneIcon size={16} weight="fill" />
        </Button>
      </div>
    </Tile>
  )
}
