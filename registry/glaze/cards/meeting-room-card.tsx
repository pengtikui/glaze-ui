import { UsersIcon } from '@phosphor-icons/react'
import { useRovingFocus } from '@/lib/controllable'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { TILE_THEMES } from '@/lib/tokens'

export interface MeetingRoomCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Room name */
  room: string
  /** Floor or building */
  location: string
  /** Number of seats */
  capacity: number
  /** Bookings of the day */
  bookings: MeetingRoomBooking[]
  /** Current time in hours, such as `13.5` for 13:30 */
  now: number
  /** Opening hours shown on the timeline */
  hours?: [start: number, end: number]
  /** Called when the book button is pressed */
  onBook?: () => void
}

export interface MeetingRoomBooking {
  /** Start in hours, such as `9.5` for 9:30 */
  start: number
  end: number
  title: string
}

const clock = (hours: number) => {
  const minutes = Math.round((hours % 1) * 60)
  return `${Math.floor(hours)}:${String(minutes).padStart(2, '0')}`
}

export function MeetingRoomCard({
  room,
  location,
  capacity,
  bookings,
  now,
  hours = [8, 20],
  onBook,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: MeetingRoomCardProps) {
  const theme = TILE_THEMES[tone]
  const focusItem = useRovingFocus(bookings.length)
  const [open, close] = hours
  const toPct = (h: number) => ((Math.min(close, Math.max(open, h)) - open) / (close - open)) * 100
  const current = bookings.find((b) => b.start <= now && now < b.end)
  const next = bookings.filter((b) => b.start > now).sort((a, b) => a.start - b.start)[0]

  return (
    <Tile size={size} tone={tone} data-slot="meeting-room-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-lg font-semibold">{room}</span>
          <span className="flex items-center gap-1 text-sm text-(--tile-soft)">
            {location} · <UsersIcon size={14} aria-hidden /> {capacity}
          </span>
        </div>
        <StatusPill status={current ? 'error' : 'normal'}>
          {current ? `${clock(current.end)} 结束` : next ? `空闲到 ${clock(next.start)}` : '空闲'}
        </StatusPill>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="relative h-8 rounded-item bg-(--tile-track)">
          {bookings.map((b, i) => (
            <Tooltip key={b.start}>
              <TooltipTrigger
                render={
                  <span
                    {...focusItem(i)} role="img" aria-label={`${clock(b.start)}–${clock(b.end)} ${b.title}`} className="glaze-focus absolute inset-y-0 rounded-item border-x border-(--tile-bg) bg-(--tile-accent)"
                    style={{ insetInlineStart: `${toPct(b.start)}%`, width: `${toPct(b.end) - toPct(b.start)}%` }}
                  />
                }
              />
              <TooltipContent>
                {clock(b.start)}–{clock(b.end)} {b.title}
              </TooltipContent>
            </Tooltip>
          ))}
          <span
            aria-hidden
            className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-(--tile-ink)"
            style={{ insetInlineStart: `${toPct(now)}%` }}
          />
        </div>
        <div className="flex justify-between text-2xs text-(--tile-soft)">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>{clock(open + ((close - open) / 3) * i)}</span>
          ))}
        </div>
      </div>

      <Button
        className="self-start"
        size="sm"
        variant={theme.dark ? 'dark-surface' : current ? 'secondary' : 'primary'}
        onClick={onBook}
      >
        预订
      </Button>
    </Tile>
  )
}
