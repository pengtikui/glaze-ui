import * as React from 'react'
import { useRovingFocus } from '@/lib/controllable'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { YearPicker, YearPickerCalendar, YearPickerContent, YearPickerTrigger } from '@/components/ui/year-picker'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface YearPixelsCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** What the colors stand for */
  levels: YearPixelLevel[]
  /** Level index per day of the year, starting January 1; `null` for no entry */
  getDays: (year: number) => readonly (number | null)[]
  /** Year shown at first */
  defaultYear: number
  /** Called when a day is clicked */
  onDaySelect?: (date: Date, level: number | null) => void
}

export interface YearPixelLevel {
  label: string
  hue: Hue
}

/** One pixel per day: months run down, days run across. */
export function YearPixelsCard({
  title,
  levels,
  getDays,
  defaultYear,
  onDaySelect,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: YearPixelsCardProps) {
  const [year, setYear] = React.useState(defaultYear)
  const [filter, setFilter] = React.useState<number | null>(null)
  const days = React.useMemo(() => getDays(year), [getDays, year])
  const focusItem = useRovingFocus(new Date(year, 1, 29).getMonth() === 1 ? 366 : 365)
  const counts = levels.map((_, level) => days.filter((day) => day === level).length)

  return (
    <Tile size={size} tone={tone} data-slot="year-pixels-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-xl font-semibold">{title}</span>
        <YearPicker value={new Date(year, 0, 1)} onValueChange={(date) => date && setYear(date.getFullYear())}>
          <YearPickerTrigger size="sm" className="w-32" />
          <YearPickerContent align="end">
            <YearPickerCalendar disabled={{ after: new Date(defaultYear, 11, 31) }} />
          </YearPickerContent>
        </YearPicker>
      </div>
      <div className="flex flex-1 flex-col gap-1">
        {Array.from({ length: 12 }, (_, month) => {
          const length = new Date(year, month + 1, 0).getDate()
          const start = Math.round((Date.UTC(year, month, 1) - Date.UTC(year, 0, 1)) / 86_400_000)
          return (
            <div key={month} className="flex min-h-5 flex-1 items-center gap-1">
              <span className="w-5 shrink-0 text-2xs text-(--tile-soft) tabular-nums">{month + 1}</span>
              <div className="grid flex-1 self-stretch gap-0.5" style={{ gridTemplateColumns: 'repeat(31, minmax(0, 1fr))' }}>
                {Array.from({ length }, (_, day) => {
                  const level = days[start + day] ?? null
                  const item = level === null ? undefined : levels[level]
                  return (
                    <button
                      key={day}
                      type="button"
                      {...focusItem(start + day)}
                      aria-label={`${month + 1} 月 ${day + 1} 日${item ? ` ${item.label}` : ''}`}
                      title={`${month + 1} 月 ${day + 1} 日${item ? ` ${item.label}` : ''}`}
                      onClick={() => onDaySelect?.(new Date(year, month, day + 1), level)}
                      className="glaze-focus cursor-pointer rounded-xs transition-opacity hover:opacity-70 focus-visible:opacity-100!"
                      style={{
                        backgroundColor: item ? HUE_PALETTES[item.hue][500] : 'var(--tile-track)',
                        opacity: filter !== null && filter !== level ? 0.15 : undefined,
                      }}
                    />
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-1">
        {levels.map((level, i) => (
          <button
            key={level.label}
            type="button"
            aria-pressed={filter === i}
            onClick={() => setFilter(filter === i ? null : i)}
            className="glaze-hit-area flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs outline-none hover:bg-(--tile-track) focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-pressed:bg-(--tile-track)"
          >
            <span className="size-3 rounded-xs" style={{ backgroundColor: HUE_PALETTES[level.hue][500] }} />
            {level.label}
            <span className="text-(--tile-soft) tabular-nums">{counts[i]}</span>
          </button>
        ))}
      </div>
    </Tile>
  )
}
