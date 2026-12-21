import * as React from 'react'
import { cn } from 'cn'
import { addDays, differenceInCalendarDays, format } from 'date-fns'
import { CalendarBlank } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface DateRangeCardProps extends CardTileProps {
  /** Card title */
  title?: string
  /** Default start date */
  defaultFrom?: Date
  /** Default end date */
  defaultTo?: Date
  /** Quick day-count presets */
  presets?: { label: string; days: number }[]
  /** Calendar accent color */
  accent?: Hue | 'ink'
  /** Called when the date range changes */
  onChange?: (range: DateRange | undefined) => void
}

const DEFAULT_FROM = new Date(2026, 10, 12)
const DEFAULT_TO = new Date(2026, 10, 26)

export function DateRangeCard({
  title = '统计周期',
  defaultFrom = DEFAULT_FROM,
  defaultTo = DEFAULT_TO,
  presets = [
    { label: '近 7 天', days: 6 },
    { label: '近 14 天', days: 13 },
    { label: '近 30 天', days: 29 },
  ],
  tone = 'white',
  accent = 'periwinkle',
  onChange,
  size = 'w',
  className,
  ...props
}: DateRangeCardProps) {
  const theme = TILE_THEMES[tone]
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: defaultFrom,
    to: defaultTo,
  })

  const dayCount = React.useMemo(() => {
    if (!range?.from) return 0
    const end = range.to ?? range.from
    return Math.max(1, differenceInCalendarDays(end, range.from) + 1)
  }, [range])

  const applyRange = (next: DateRange | undefined) => {
    setRange(next)
    onChange?.(next)
  }

  const applyPreset = (days: number) => {
    const end = new Date(2026, 10, 29)
    applyRange({ from: addDays(end, -days), to: end })
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="date-range-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
          {title}
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold tabular-nums"
          style={{ backgroundColor: theme.track, color: theme.ink }}
        >
          共 {dayCount} 天
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-glaze-display text-[22px] leading-tight font-semibold tabular-nums">
          {range?.from ? format(range.from, 'yyyy/MM/dd') : '开始日期'}
          {' — '}
          {range?.to ? format(range.to, 'MM/dd') : '结束日期'}
        </span>

        <DateRangePicker value={range} onValueChange={applyRange} accent={accent}>
          <DatePickerTrigger
            render={
              <Button variant="secondary" size="sm">
                <CalendarBlank size={15} weight="bold" />
                <span>修改区间</span>
              </Button>
            }
          />
          <DatePickerContent side="bottom" align="end">
            <DatePickerCalendar defaultMonth={range?.from ?? DEFAULT_FROM} />
          </DatePickerContent>
        </DateRangePicker>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p.days)}
            className={`cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-colors hover:brightness-95 ${PRESS_CLASS}`}
            style={{ backgroundColor: theme.track, color: theme.ink }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </Tile>
  )
}
