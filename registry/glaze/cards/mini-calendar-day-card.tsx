import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface MiniCalendarDayCardProps extends CardTileProps {
  /** Month text in the pill */
  month: string
  /** Day of the month, shown large */
  day: number
  /** Weekday text in the header */
  weekday: string
  /** Number of events today */
  eventsCount: number
  /** Card background */
  tone?: TileTone
}

export function MiniCalendarDayCard({
  month,
  day,
  weekday,
  eventsCount,
  tone = 'rose',
  size = 's',
  className,
  ...props
}: MiniCalendarDayCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="mini-calendar-day-card" {...props}>
      <div className="flex items-center justify-between">
        <span
          className="rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{ backgroundColor: theme.accent, color: 'var(--glaze-on-accent)' }}
        >
          {month}
        </span>
        <span className="text-xs font-medium" style={{ color: theme.soft }}>
          {weekday}
        </span>
      </div>
      <div className="font-glaze-display text-6xl leading-17 font-bold tracking-tight">
        {day}
      </div>
      <span className="text-xs font-medium" style={{ color: theme.soft }}>
        今天 {eventsCount} 个日程
      </span>
    </Tile>
  )
}
