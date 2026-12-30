import { addQuarters, endOfQuarter, format, startOfQuarter, startOfYear } from 'date-fns'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'

const QUARTER: DateUnit = {
  slot: 'quarter-picker',
  start: (date) => startOfQuarter(date),
  end: (date) => endOfQuarter(date),
  format: (date, locale) =>
    format(date, isChineseLocale(locale) ? 'yyyy 年QQQQ' : 'QQQ yyyy', { locale }),
  serialize: (date) => format(date, 'yyyy-QQQ'),
  placeholder: '选择季度',
  rangePlaceholder: '选择起止季度',
  grid: {
    count: 4,
    columns: 2,
    years: 1,
    tall: true,
    pageStart: startOfYear,
    add: addQuarters,
    label(date, locale) {
      const chinese = isChineseLocale(locale)
      const last = endOfQuarter(date)
      return (
        <span className="flex flex-col items-center gap-0.5 py-2">
          {format(date, chinese ? 'QQQQ' : 'QQQ', { locale })}
          <span dir="auto" className="text-xs font-normal opacity-70">
            {chinese
              ? `${date.getMonth() + 1} – ${last.getMonth() + 1} 月`
              : `${format(date, 'LLL', { locale })} – ${format(last, 'LLL', { locale })}`}
          </span>
        </span>
      )
    },
  },
}

export interface QuarterPickerProps extends DatePickerRootProps {}

/**
 * Picks a quarter. Renders no DOM itself: put QuarterPickerCalendar in QuarterPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function QuarterPicker(props: QuarterPickerProps) {
  return <DatePickerRoot unit={QUARTER} {...props} />
}

export interface QuarterRangePickerProps extends DateRangePickerRootProps {}

/** Picks the first and last quarter of a period with the same parts as QuarterPicker. */
export function QuarterRangePicker(props: QuarterRangePickerProps) {
  return <DateRangePickerRoot unit={QUARTER} {...props} />
}

export {
  DatePickerTrigger as QuarterPickerTrigger,
  DatePickerValue as QuarterPickerValue,
  DatePickerContent as QuarterPickerContent,
  DatePickerPresets as QuarterPickerPresets,
  DatePickerPreset as QuarterPickerPreset,
  DatePickerClear as QuarterPickerClear,
} from '@/components/ui/date-picker'

export {
  DateGridCalendar as QuarterPickerCalendar,
  DateGridHeader as QuarterPickerHeader,
  DateGridPrevious as QuarterPickerPrevious,
  DateGridTitle as QuarterPickerTitle,
  DateGridNext as QuarterPickerNext,
  DateGrid as QuarterPickerGrid,
  DateGridCell as QuarterPickerCell,
} from '@/lib/date-picker-grid'

export type { DateRange } from '@/components/ui/calendar'
