import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface MiniCalendarDayCardProps extends CardTileProps {
  month: string
  day: number
  weekday: string
  eventsCount: number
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
          className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
          style={{ backgroundColor: theme.accent, color: 'var(--glaze-on-accent)' }}
        >
          {month}
        </span>
        <span className="text-[12px] font-semibold" style={{ color: theme.soft }}>
          {weekday}
        </span>
      </div>
      <div className="font-glaze-display text-[68px] leading-[68px] font-bold tracking-[-0.04em]">
        {day}
      </div>
      <span className="text-[12px] font-medium" style={{ color: theme.soft }}>
        今天 {eventsCount} 个日程
      </span>
    </Tile>
  )
}
