import { NavigationArrowIcon, PhoneIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES } from '@/lib/tokens'

export interface HotelStayCardProps extends CardTileProps<'w' | 'f'> {
  /** Hotel name */
  hotel: string
  /** Street address of the hotel */
  address: string
  /** Room type */
  room: string
  /** Arrival date and earliest check-in time */
  checkIn: HotelStayTime
  /** Departure date and latest check-out time */
  checkOut: HotelStayTime
  /** Number of nights */
  nights: number
  /** Called when the directions button is clicked */
  onNavigate?: () => void
  /** Called when the phone button is clicked */
  onCall?: () => void
}

export interface HotelStayTime {
  /** Date such as `Fri, Jun 12` */
  date: string
  /** Earliest check-in or latest check-out */
  time: string
}

export function HotelStayCard({
  hotel,
  address,
  room,
  checkIn,
  checkOut,
  nights,
  onNavigate,
  onCall,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: HotelStayCardProps) {
  const theme = TILE_THEMES[tone]
  const panel = theme.dark ? alpha(theme.ink, 10) : theme.id === 'white' ? 'var(--glaze-n25)' : glass(0.6)
  const button = theme.dark ? 'dark-surface' : 'secondary'

  return (
    <Tile size={size} tone={tone} data-slot="hotel-stay-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-lg font-semibold">{hotel}</span>
          <span className="truncate text-sm text-(--tile-soft)">{address}</span>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button size="icon" variant={button} aria-label="导航" onClick={onNavigate}>
            <NavigationArrowIcon size={16} weight="fill" />
          </Button>
          <Button size="icon" variant={button} aria-label="打电话" onClick={onCall}>
            <PhoneIcon size={16} weight="fill" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-inner px-4 py-3" style={{ backgroundColor: panel }}>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-semibold">{checkIn.date}</span>
          <span className="text-xs text-(--tile-soft)">{checkIn.time} 后入住</span>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-xs text-(--tile-soft)">
          <span className="h-px w-4 bg-(--tile-track)" />
          {nights} 晚
          <span className="h-px w-4 bg-(--tile-track)" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col items-end">
          <span className="truncate text-sm font-semibold">{checkOut.date}</span>
          <span className="text-xs text-(--tile-soft)">{checkOut.time} 前退房</span>
        </div>
      </div>

      <span className="truncate text-sm text-(--tile-soft)">{room}</span>
    </Tile>
  )
}
