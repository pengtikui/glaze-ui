import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface ParkingCardProps extends CardTileProps<'s' | 'w'> {
  /** Car park name */
  place: string
  /** Space number, such as `B2-117` */
  spot: string
  /** Time parked so far */
  elapsed: string
  /** Amount due with its currency */
  fee: string
  /** Pricing rule */
  rate?: string
  /** Called when the pay button is clicked */
  onPay?: () => void
}

export function ParkingCard({
  place,
  spot,
  elapsed,
  fee,
  rate,
  onPay,
  size = 's',
  tone = 'white',
  className,
  ...props
}: ParkingCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="parking-card" className={cn('gap-3', className)} {...props}>
      <div className="flex min-w-0 flex-col">
        <span className="text-2xl font-semibold tracking-tight">{spot}</span>
        <span className="truncate text-sm text-(--tile-soft)">{place}</span>
      </div>

      <dl className="flex justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <dt className="text-xs text-(--tile-soft)">已停</dt>
          <dd className="m-0 truncate text-base font-semibold">{elapsed}</dd>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <dt className="text-xs text-(--tile-soft)">{rate ?? '费用'}</dt>
          <dd className="m-0 text-base font-semibold">{fee}</dd>
        </div>
      </dl>

      <Button size="sm" variant={theme.dark ? 'dark-surface' : 'primary'} onClick={onPay}>
        缴费
      </Button>
    </Tile>
  )
}
