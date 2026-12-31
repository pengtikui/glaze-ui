import * as React from 'react'
import { cn } from 'cn'
import { Calendar, CalendarDayButton } from '@/components/ui/calendar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface CalendarCardProps extends CardTileProps<'t' | 'l'> {
  /** Card title */
  title?: string
  /** Year of the month shown at first; the current year when omitted */
  defaultYear?: number
  /** Month shown at first (1–12); the current month when omitted */
  defaultMonth?: number
  /** Day of that month selected at first; nothing is selected when omitted */
  todayDay?: number
  /** Days of the month marked with an event dot */
  eventDays?: number[]
  /** Called when a date is selected */
  onSelectDate?: (year: number, month: number, day: number) => void
}

const TONE_TO_ACCENT: Partial<Record<TileTone, Hue | 'ink'>> = {
  white: 'periwinkle',
  sky: 'sky',
  mint: 'mint',
  peach: 'peach',
  lilac: 'lilac',
  rose: 'rose',
  lemon: 'lemon',
  aqua: 'aqua',
  periwinkle: 'periwinkle',
  coral: 'coral',
  'sky-dark': 'sky',
  'lilac-dark': 'lilac',
  'aqua-dark': 'aqua',
  ink: 'ink',
}

export function CalendarCard({
  title = '日程',
  defaultYear,
  defaultMonth,
  todayDay,
  eventDays,
  tone = 'lilac',
  onSelectDate,
  size = 'l',
  className,
  ...tileProps
}: CalendarCardProps) {
  const theme = TILE_THEMES[tone]
  const [month, setMonth] = React.useState(() => {
    const today = new Date()
    return new Date(
      defaultYear ?? today.getFullYear(),
      defaultMonth === undefined ? today.getMonth() : defaultMonth - 1,
      1,
    )
  })
  const [selected, setSelected] = React.useState<Date | undefined>(() =>
    todayDay === undefined ? undefined : new Date(month.getFullYear(), month.getMonth(), todayDay),
  )

  const eventDaySet = React.useMemo(() => new Set(eventDays), [eventDays])
  const accent = TONE_TO_ACCENT[tone] ?? 'periwinkle'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2 px-4 py-5 sm:px-6', className)} data-slot="calendar-card" {...tileProps}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-base font-semibold">
          {title}
        </span>
        <span className="text-xs font-medium" style={{ color: theme.soft }}>
          {selected
            ? `${selected.getFullYear()} 年 ${selected.getMonth() + 1} 月 ${selected.getDate()} 日`
            : `${month.getFullYear()} 年 ${month.getMonth() + 1} 月`}
        </span>
      </div>

      <div className="flex flex-1 items-center justify-center">
        <Calendar
          mode="single"
          surface="embedded"
          size="sm"
          accent={accent}
          month={month}
          onMonthChange={setMonth}
          selected={selected}
          onSelect={(date) => {
            setSelected(date)
            if (date) {
              onSelectDate?.(date.getFullYear(), date.getMonth() + 1, date.getDate())
            }
          }}
          components={{
            DayButton: (props) => {
              const isInDisplayedMonth =
                props.day.date.getMonth() === month.getMonth() &&
                props.day.date.getFullYear() === month.getFullYear()
              const hasEvent = isInDisplayedMonth && eventDaySet.has(props.day.date.getDate())
              return (
                <CalendarDayButton {...props} showTodayDot={false}>
                  <span>{props.day.date.getDate()}</span>
                  {hasEvent && !props.modifiers.selected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}
                </CalendarDayButton>
              )
            },
          }}
          className="w-full"
        />
      </div>
    </Tile>
  )
}
