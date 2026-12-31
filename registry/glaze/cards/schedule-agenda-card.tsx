import { CalendarBlankIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface ScheduleAgendaCardProps extends CardTileProps<'w' | 't'> {
  /** Heading naming the day */
  dateLabel: string
  /** Events in display order, each with time, title, room and color */
  events: { time: string; title: string; room: string; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export function ScheduleAgendaCard({
  dateLabel,
  events,
  tone = 'sky',
  size = 't',
  className,
  ...props
}: ScheduleAgendaCardProps) {
  const theme = TILE_THEMES[tone]
  const cardBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.75)
  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-3 p-5', className)} data-slot="schedule-agenda-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-glaze-display text-base font-semibold">{dateLabel}</span>
        <CalendarBlankIcon size={18} weight="duotone" className="shrink-0" style={{ color: theme.accent }} />
      </div>
      <div className={cn('flex flex-col gap-2.5', size === 'w' && 'flex-1 @sm:flex-row')}>
        {events.map((ev) => (
          <div
            key={`${ev.time}-${ev.title}`}
            className={cn('flex min-w-0 gap-2.5 rounded-inner px-3 py-2', size === 'w' && 'flex-1 @sm:py-3')}
            style={{ backgroundColor: cardBg }}
          >
            <span
              className="w-1 shrink-0 rounded-full"
              style={{ backgroundColor: HUE_PALETTES[ev.hue][500] }}
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium" style={{ color: theme.soft }}>
                {ev.time}
              </div>
              <div className="truncate text-sm font-semibold" style={{ color: theme.ink }}>
                {ev.title}
              </div>
              <div className="truncate text-xs" style={{ color: theme.soft }}>
                {ev.room}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
