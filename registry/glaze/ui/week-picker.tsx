import {
  addDays,
  endOfWeek,
  format,
  getISOWeek,
  getISOWeekYear,
  getWeek,
  getWeekYear,
  startOfDay,
  startOfWeek,
} from 'date-fns'
import { dateMatchModifiers } from 'react-day-picker'
import { Calendar } from '@/components/ui/calendar'
import type { DatePickerCalendarProps } from '@/components/ui/date-picker'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  useDatePicker,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
  type WeekStart,
} from '@/lib/date-picker-root'

const WEEK: DateUnit = {
  slot: 'week-picker',
  start: (date, weekStartsOn) => startOfWeek(date, { weekStartsOn }),
  end: (date, weekStartsOn) => endOfWeek(date, { weekStartsOn }),
  format(date, locale, weekStartsOn) {
    const options = { locale, weekStartsOn }
    const week = weekStartsOn === 1 ? getISOWeek(date) : getWeek(date, options)
    const year = weekStartsOn === 1 ? getISOWeekYear(date) : getWeekYear(date, options)
    return isChineseLocale(locale) ? `${year} 年第 ${week} 周` : `Week ${week}, ${year}`
  },
  // Same text as `<input type="week">`; the middle of the week counts when it starts on Sunday
  serialize: (date) => format(addDays(date, 3), "RRRR-'W'II"),
  placeholder: '选择周',
  rangePlaceholder: '选择起止周',
}

export interface WeekPickerProps extends DatePickerRootProps {
  /** First day of the week, 0 for Sunday */
  weekStartsOn?: WeekStart
}

/**
 * Picks a week. Renders no DOM itself: put WeekPickerCalendar in WeekPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function WeekPicker({ weekStartsOn = 1, ...props }: WeekPickerProps) {
  return <DatePickerRoot unit={WEEK} weekStartsOn={weekStartsOn} {...props} />
}

export interface WeekRangePickerProps extends DateRangePickerRootProps {
  /** First day of the week, 0 for Sunday */
  weekStartsOn?: WeekStart
}

/** Picks the first and last week of a period with the same parts as WeekPicker. */
export function WeekRangePicker({ weekStartsOn = 1, ...props }: WeekRangePickerProps) {
  return <DateRangePickerRoot unit={WEEK} weekStartsOn={weekStartsOn} {...props} />
}

export interface WeekPickerCalendarProps extends DatePickerCalendarProps {}

/** Calendar that selects whole rows. Takes the same props as Calendar, apart from the selection. */
export function WeekPickerCalendar({
  size = 'sm',
  surface = 'embedded',
  accent,
  defaultMonth,
  disabled,
  showWeekNumber = true,
  classNames,
  ...props
}: WeekPickerCalendarProps) {
  const { range, pick, locale, weekStartsOn, ...picker } = useDatePicker()

  /** A week is off when both its first and last day match. */
  function isDisabled(date: Date) {
    const start = WEEK.start(date, weekStartsOn)
    const end = startOfDay(WEEK.end(date, weekStartsOn))
    return !!disabled && dateMatchModifiers(start, disabled) && dateMatchModifiers(end, disabled)
  }

  return (
    <Calendar
      data-slot="week-picker-calendar"
      {...props}
      mode="range"
      selected={range ?? undefined}
      onSelect={(_, date, __, event) => pick(date, event)}
      disabled={isDisabled}
      size={size}
      surface={surface}
      accent={accent ?? picker.accent}
      locale={locale}
      weekStartsOn={weekStartsOn}
      showWeekNumber={showWeekNumber}
      defaultMonth={defaultMonth ?? range?.from}
      classNames={{
        ...classNames,
        week: `rounded-full hover:bg-glaze-n25 ${classNames?.week ?? ''}`,
        day_button: `hover:bg-transparent ${classNames?.day_button ?? ''}`,
      }}
    />
  )
}

export {
  DatePickerTrigger as WeekPickerTrigger,
  DatePickerValue as WeekPickerValue,
  DatePickerContent as WeekPickerContent,
  DatePickerPresets as WeekPickerPresets,
  DatePickerPreset as WeekPickerPreset,
  DatePickerClear as WeekPickerClear,
} from '@/components/ui/date-picker'

export type { DateRange } from '@/components/ui/calendar'
