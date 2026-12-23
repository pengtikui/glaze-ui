import { endOfYear, format, startOfYear } from 'date-fns'
import { YEAR_GRID } from '@/lib/date-picker-grid'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'

const YEAR: DateUnit = {
  slot: 'year-picker',
  start: (date) => startOfYear(date),
  end: (date) => endOfYear(date),
  format: (date, locale) => format(date, isChineseLocale(locale) ? 'yyyy 年' : 'yyyy', { locale }),
  serialize: (date) => format(date, 'yyyy'),
  placeholder: '选择年份',
  rangePlaceholder: '选择起止年份',
  grid: YEAR_GRID,
}

export interface YearPickerProps extends DatePickerRootProps {}

/**
 * Picks a year. Renders no DOM itself: put YearPickerCalendar in YearPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function YearPicker(props: YearPickerProps) {
  return <DatePickerRoot unit={YEAR} {...props} />
}

export interface YearRangePickerProps extends DateRangePickerRootProps {}

/** Picks the first and last year of a period with the same parts as YearPicker. */
export function YearRangePicker(props: YearRangePickerProps) {
  return <DateRangePickerRoot unit={YEAR} {...props} />
}

export {
  DatePickerTrigger as YearPickerTrigger,
  DatePickerValue as YearPickerValue,
  DatePickerContent as YearPickerContent,
  DatePickerPresets as YearPickerPresets,
  DatePickerPreset as YearPickerPreset,
  DatePickerClear as YearPickerClear,
} from '@/components/ui/date-picker'

export {
  DateGridCalendar as YearPickerCalendar,
  DateGridHeader as YearPickerHeader,
  DateGridPrevious as YearPickerPrevious,
  DateGridPageTitle as YearPickerTitle,
  DateGridNext as YearPickerNext,
  DateGrid as YearPickerGrid,
  DateGridCell as YearPickerCell,
} from '@/lib/date-picker-grid'

export type { DateRange } from '@/components/ui/calendar'
