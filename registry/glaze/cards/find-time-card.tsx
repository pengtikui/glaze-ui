import * as React from 'react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { useRovingFocus } from '@/lib/controllable'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface FindTimeCardProps extends CardTileProps<'l' | 'f'> {
  /** What the meeting is about */
  title: string
  /** Column heads, one per day */
  days: { label: string; date: string }[]
  /** Working hours shown, such as `[9, 18]` */
  hours?: [start: number, end: number]
  /** People to bring together */
  people: FindTimePerson[]
  /** Called with the day index, the start hour and who is free when the slot is booked */
  onBook?: (slot: { day: number; hour: number; free: string[] }) => void
}

export interface FindTimePerson {
  name: string
  initials: string
  hue?: Hue
  /** Busy hours per day, each as `[start, end]` */
  busy: readonly (readonly (readonly [start: number, end: number])[])[]
}

/** The darker a slot, the more people are free. Starts on the first slot that suits everyone. */
export function FindTimeCard({
  title,
  days,
  hours = [9, 18],
  people,
  onBook,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: FindTimeCardProps) {
  const theme = TILE_THEMES[tone]
  const [open, close] = hours
  const rows = Array.from({ length: close - open }, (_, i) => open + i)
  const freeAt = (day: number, hour: number) =>
    people.filter((p) => !(p.busy[day] ?? []).some(([start, end]) => start < hour + 1 && hour < end))
  const slots = rows.flatMap((hour) => days.map((_, day) => ({ day, hour, free: freeAt(day, hour) })))
  const best = [...slots].sort((a, b) => b.free.length - a.free.length || a.day - b.day || a.hour - b.hour)[0]
  const [picked, setPicked] = React.useState({ day: best.day, hour: best.hour })
  const [booked, setBooked] = React.useState(false)
  const focusItem = useRovingFocus(slots.length, days.length)
  const free = freeAt(picked.day, picked.hour)

  return (
    <Tile size={size} tone={tone} data-slot="find-time-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <span className="truncate text-lg font-semibold">{title}</span>
        <span className="flex gap-1">
          {people.map((p) => {
            const busy = !free.includes(p)
            return (
              <Avatar key={p.name} hue={p.hue} size="sm" title={p.name} className={cn('transition-opacity', busy && 'opacity-30')}>
                <AvatarFallback>{p.initials}</AvatarFallback>
              </Avatar>
            )
          })}
        </span>
      </div>

      <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `2.75rem repeat(${days.length}, minmax(0, 1fr))`, gridAutoRows: 'minmax(24px, 1fr)' }}>
        <span />
        {days.map((day, d) => (
          <span key={day.date} className={cn('truncate text-center text-xs', d === picked.day ? 'font-medium' : 'text-(--tile-soft)')}>
            {day.label} {day.date}
          </span>
        ))}
        {slots.map((slot, i) => {
          const share = slot.free.length / people.length
          const active = slot.day === picked.day && slot.hour === picked.hour
          return (
            <React.Fragment key={`${slot.day}-${slot.hour}`}>
              {slot.day === 0 && <span className="self-center text-xs text-(--tile-soft) tabular-nums">{slot.hour}:00</span>}
              <button
                {...focusItem(i)}
                type="button"
                aria-pressed={active}
                aria-label={`${days[slot.day].label} ${slot.hour}:00，${slot.free.length} 人有空`}
                onClick={() => {
                  setPicked({ day: slot.day, hour: slot.hour })
                  setBooked(false)
                }}
                className="cursor-pointer rounded-[5px] outline-none hover:brightness-95 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-pressed:ring-2 aria-pressed:ring-(--tile-ink)"
                style={{
                  backgroundColor:
                    share === 1
                      ? theme.accent
                      : `color-mix(in srgb, ${theme.accent} ${Math.round(share * share * 45)}%, ${theme.track})`,
                }}
              />
            </React.Fragment>
          )
        })}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col" aria-live="polite">
          <span className="text-base font-semibold tabular-nums">
            {days[picked.day].label} {picked.hour}:00–{picked.hour + 1}:00
          </span>
          <span className="truncate text-sm text-(--tile-soft)">
            {free.length === people.length
              ? '所有人都有空'
              : `${people.filter((p) => !free.includes(p)).map((p) => p.name).join('、')}没空`}
          </span>
        </div>
        <Button
          variant={theme.dark ? 'dark-surface' : 'primary'}
          disabled={booked}
          onClick={() => {
            setBooked(true)
            onBook?.({ ...picked, free: free.map((p) => p.name) })
          }}
        >
          {booked ? '已预约' : '预约'}
        </Button>
      </div>
    </Tile>
  )
}
