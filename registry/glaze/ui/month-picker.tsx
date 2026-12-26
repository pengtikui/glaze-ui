import { addMonths, endOfMonth, format, startOfMonth, startOfYear } from 'date-fns'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'

const MONTH: DateUnit = {
  slot: 'month-picker',
  start: (date) => startOfMonth(date),
  end: (date) => endOfMonth(date),
  format: (date, locale) =>
    format(date, isChineseLocale(locale) ? 'yyyy 年 M 月' : 'MMM yyyy', { locale }),
  serialize: (date) => format(date, 'yyyy-MM'),
  placeholder: '选择月份',
  rangePlaceholder: '选择起止月份',
  grid: {
    count: 12,
    columns: 3,
    years: 1,
    pageStart: startOfYear,
    add: addMonths,
    label: (date, locale) => <bdi>{format(date, 'LLL', { locale })}</bdi>,
  },
}

export interface MonthPickerProps extends DatePickerRootProps {}

/**
 * Picks a month. Renders no DOM itself: put MonthPickerCalendar in MonthPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function MonthPicker(props: MonthPickerProps) {
  return <DatePickerRoot unit={MONTH} {...props} />
}

export interface MonthRangePickerProps extends DateRangePickerRootProps {}

/** Picks the first and last month of a period with the same parts as MonthPicker. */
export function MonthRangePicker(props: MonthRangePickerProps) {
  return <DateRangePickerRoot unit={MONTH} {...props} />
}

export {
  DatePickerTrigger as MonthPickerTrigger,
  DatePickerValue as MonthPickerValue,
  DatePickerContent as MonthPickerContent,
  DatePickerPresets as MonthPickerPresets,
  DatePickerPreset as MonthPickerPreset,
  DatePickerClear as MonthPickerClear,
} from '@/components/ui/date-picker'

export {
  DateGridCalendar as MonthPickerCalendar,
  DateGridHeader as MonthPickerHeader,
  DateGridPrevious as MonthPickerPrevious,
  DateGridTitle as MonthPickerTitle,
  DateGridNext as MonthPickerNext,
  DateGrid as MonthPickerGrid,
  DateGridCell as MonthPickerCell,
} from '@/lib/date-picker-grid'

export type { DateRange } from '@/components/ui/calendar'
