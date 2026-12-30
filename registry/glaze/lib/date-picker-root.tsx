import * as React from 'react'
import { Popover } from '@base-ui/react/popover'
import { format as formatDate, type Locale } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import type { CalendarAccent, DateRange } from '@/components/ui/calendar'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'

/** `item-press` from the calendar and the presets */
export type DatePickerChangeEventDetails = ChangeEventDetails<'item-press' | 'clear-press'>

export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6

/** What a picker selects with one click: a day, week, month, quarter or year. */
export interface DateUnit {
  /** Prefix of the `data-slot` of every part */
  slot: string
  /** First day of the unit a date falls in */
  start: (date: Date, weekStartsOn: WeekStart) => Date
  /** Last moment of the unit a date falls in */
  end: (date: Date, weekStartsOn: WeekStart) => Date
  /** Name of the unit, such as `Q4 2026` */
  format: (date: Date, locale: Locale, weekStartsOn: WeekStart) => string
  /** Text submitted with a form */
  serialize: (date: Date) => string
  placeholder: string
  rangePlaceholder: string
  /** Pages of cells, for units that are not shown in a calendar of days */
  grid?: DateGridLayout
}

export interface DateGridLayout {
  /** Cells on a page */
  count: number
  /** Cells in a row */
  columns: number
  /** Years on a page */
  years: number
  /** First cell of the page a date is on */
  pageStart: (date: Date) => Date
  /** Moves by a number of cells */
  add: (date: Date, amount: number) => Date
  /** Content of a cell */
  label: (date: Date, locale: Locale) => React.ReactNode
  /** Cells hold two lines: they take the inner radius, where one-line cells are pills */
  tall?: boolean
}

export const isChineseLocale = (locale: Locale) => locale.code.toLowerCase().startsWith('zh')

interface DatePickerContextValue {
  unit: DateUnit
  mode: 'single' | 'range'
  value: Date | DateRange | null
  /** First day of the first selected unit to the end of the last one */
  range: { from: Date; to: Date } | null
  /** Returns false when the change was canceled */
  setValue: (value: Date | DateRange | null, eventDetails: DatePickerChangeEventDetails) => boolean
  /** Selects the unit a date falls in, or extends the range to it */
  pick: (date: Date, event: React.SyntheticEvent) => void
  close: () => void
  format: (date: Date) => string
  locale: Locale
  weekStartsOn: WeekStart
  accent: CalendarAccent
  disabled: boolean
}

const DatePickerContext = React.createContext<DatePickerContextValue | null>(null)

export function useDatePicker() {
  const context = React.useContext(DatePickerContext)
  if (!context) throw new Error('Picker parts must be used inside their root, such as <DatePicker>.')
  return context
}

export interface DatePickerRootProps extends React.ComponentProps<typeof Popover.Root> {
  /** Selected date, always the first day of its week, month, quarter or year (controlled). `null` is empty */
  value?: Date | null
  /** Initial date when uncontrolled */
  defaultValue?: Date | null
  /** Called when the date changes, with `null` when it is cleared */
  onValueChange?: (value: Date | null, eventDetails: DatePickerChangeEventDetails) => void
  /** Closes the popup after a click in the calendar */
  closeOnSelect?: boolean
  /** date-fns format of the selected value, such as `yyyy-MM-dd` */
  format?: string
  /** date-fns locale, Chinese by default */
  locale?: Locale
  /** Highlight color of the calendar */
  accent?: CalendarAccent
  /** Identifies the field when a form is submitted */
  name?: string
  /** Turns off the trigger and leaves the value out of the form */
  disabled?: boolean
}

export interface DateRangePickerRootProps
  extends Omit<DatePickerRootProps, 'value' | 'defaultValue' | 'onValueChange' | 'closeOnSelect'> {
  /** Selected range, from the first day of the first unit to the last day of the last one (controlled). `null` is empty */
  value?: DateRange | null
  /** Initial range when uncontrolled */
  defaultValue?: DateRange | null
  /** Called when either end changes, with `null` when the range is cleared */
  onValueChange?: (value: DateRange | null, eventDetails: DatePickerChangeEventDetails) => void
  /** Identifies the field when a form is submitted; both ends are sent under this name */
  name?: string
}

interface UnitProps {
  unit: DateUnit
  weekStartsOn?: WeekStart
}

/** Selection and popup state of a picker for one date; renders no DOM apart from the hidden form field. */
export function DatePickerRoot({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  closeOnSelect = true,
  ...props
}: DatePickerRootProps & UnitProps) {
  const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange)
  const { unit, weekStartsOn = 1 } = props
  const range = value && { from: unit.start(value, weekStartsOn), to: unit.end(value, weekStartsOn) }
  return (
    <Root
      {...props}
      mode="single"
      value={value}
      range={range}
      onSet={(next, eventDetails) =>
        (next === null || next instanceof Date) &&
        setValue(next && unit.start(next, weekStartsOn), eventDetails)
      }
      onPick={(date, eventDetails, close) => {
        if (setValue(unit.start(date, weekStartsOn), eventDetails) && closeOnSelect) close()
      }}
    />
  )
}

/** Selection and popup state of a picker for a range; renders no DOM apart from the hidden form fields. */
export function DateRangePickerRoot({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  ...props
}: DateRangePickerRootProps & UnitProps) {
  const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange)
  const { unit, weekStartsOn = 1 } = props
  const start = (date: Date) => unit.start(date, weekStartsOn)
  const end = (date: Date) => unit.end(date, weekStartsOn)
  const range = value?.from ? { from: start(value.from), to: end(value.to ?? value.from) } : null

  return (
    <Root
      {...props}
      mode="range"
      value={value}
      range={range}
      onSet={(next, eventDetails) =>
        !(next instanceof Date) &&
        setValue(
          next?.from ? { from: start(next.from), to: end(next.to ?? next.from) } : null,
          eventDetails,
        )
      }
      onPick={(date, eventDetails) => {
        const first = start(date)
        const last = end(date)
        // The second click closes the range, the next one starts over
        const open = range && +end(range.from) === +range.to
        setValue(
          {
            from: open && range.from < first ? range.from : first,
            to: open && range.to > last ? range.to : last,
          },
          eventDetails,
        )
      }}
    />
  )
}

interface RootProps
  extends UnitProps,
    Omit<DatePickerRootProps, 'value' | 'defaultValue' | 'onValueChange' | 'closeOnSelect'>,
    Pick<DatePickerContextValue, 'mode' | 'value' | 'range'> {
  onSet: DatePickerContextValue['setValue']
  onPick: (date: Date, eventDetails: DatePickerChangeEventDetails, close: () => void) => void
}

function Root({
  unit,
  mode,
  value,
  range,
  onSet,
  onPick,
  format: pattern,
  locale = zhCN,
  weekStartsOn = 1,
  accent = 'accent',
  name,
  disabled = false,
  actionsRef,
  onOpenChange,
  children,
  ...props
}: RootProps) {
  const ownActions = React.useRef<Popover.Root.Actions | null>(null)
  const actions = actionsRef ?? ownActions
  const isOpen = React.useRef(props.defaultOpen ?? false)

  function close() {
    // Without a popup, or while it is closed, there is nothing to report to `onOpenChange`
    if (props.open ?? isOpen.current) actions.current?.close()
  }

  const context: DatePickerContextValue = {
    unit,
    mode,
    value,
    range,
    setValue: onSet,
    pick: (date, event) => onPick(date, createChangeEventDetails('item-press', event), close),
    close,
    format: (date) =>
      pattern ? formatDate(date, pattern, { locale }) : unit.format(date, locale, weekStartsOn),
    locale,
    weekStartsOn,
    accent,
    disabled,
  }

  const dates = mode === 'range' ? [range?.from, range?.to] : [range?.from]

  return (
    <DatePickerContext.Provider value={context}>
      <Popover.Root
        {...props}
        actionsRef={actions}
        onOpenChange={(open, details) => {
          onOpenChange?.(open, details)
          if (!details.isCanceled) isOpen.current = open
        }}
      >
        {children}
      </Popover.Root>
      {name &&
        dates.map((date, index) => (
          <input
            key={index}
            type="hidden"
            name={name}
            value={date ? unit.serialize(date) : ''}
            disabled={disabled}
          />
        ))}
    </DatePickerContext.Provider>
  )
}
