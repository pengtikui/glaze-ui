import * as React from 'react'
import { format, type Locale } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { CalendarBlank, CaretDown, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  Calendar,
  type CalendarAccent,
  type CalendarSize,
  type CalendarStyleProps,
  type DateRange,
  type Matcher,
} from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  type PopoverContentProps,
} from '@/components/ui/popover'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL, PRESS_CLASS } from '@/lib/motion'

export type DatePickerSurface = 'soft' | 'white'
export type DatePickerSize = 'sm' | 'md'

interface DatePickerContextValue {
  mode: 'single' | 'range'
  singleValue: Date | undefined
  rangeValue: DateRange | undefined
  onSelectSingle: (date: Date | undefined) => void
  onSelectRange: (range: DateRange | undefined) => void
  open: boolean
  setOpen: (open: boolean) => void
  formatStr: string
  locale: Locale
  accent: CalendarAccent
  disabled: boolean
}

const DatePickerContext = React.createContext<DatePickerContextValue | null>(null)

function useDatePickerContext() {
  const ctx = React.useContext(DatePickerContext)
  if (!ctx) {
    throw new Error('DatePicker parts must be used inside <DatePicker> or <DateRangePicker>.')
  }
  return ctx
}

export interface DatePickerProps {
  /** Selected date (controlled) */
  value?: Date
  /** Default selected date (uncontrolled) */
  defaultValue?: Date
  /** Called when the selected date changes */
  onValueChange?: (date: Date | undefined) => void
  /** Popup open state (controlled) */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Closes the popup after a date is selected */
  closeOnSelect?: boolean
  /** Display format, defaults to yyyy/MM/dd */
  formatStr?: string
  /** date-fns locale */
  locale?: Locale
  /** Calendar highlight color */
  accent?: CalendarAccent
  /** Disables selection */
  disabled?: boolean
  children?: React.ReactNode
}

export function DatePicker({
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnSelect = true,
  formatStr = 'yyyy/MM/dd',
  locale = zhCN,
  accent = 'periwinkle',
  disabled = false,
  children,
}: DatePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<Date | undefined>(defaultValue)
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [controlledOpen, onOpenChange],
  )

  const onSelectSingle = React.useCallback(
    (next: Date | undefined) => {
      if (controlledValue === undefined) setUncontrolledValue(next)
      onValueChange?.(next)
      if (closeOnSelect && next) setOpen(false)
    },
    [controlledValue, onValueChange, closeOnSelect, setOpen],
  )

  const ctx = React.useMemo<DatePickerContextValue>(
    () => ({
      mode: 'single',
      singleValue: value,
      rangeValue: undefined,
      onSelectSingle,
      onSelectRange: () => {},
      open,
      setOpen,
      formatStr,
      locale,
      accent,
      disabled,
    }),
    [value, onSelectSingle, open, setOpen, formatStr, locale, accent, disabled],
  )

  return (
    <DatePickerContext.Provider value={ctx}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DatePickerContext.Provider>
  )
}

export interface DateRangePickerProps {
  /** Selected date range (controlled) */
  value?: DateRange
  /** Default selected range (uncontrolled) */
  defaultValue?: DateRange
  /** Called when the selected range changes */
  onValueChange?: (range: DateRange | undefined) => void
  /** Popup open state (controlled) */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Display format, defaults to yyyy/MM/dd */
  formatStr?: string
  /** date-fns locale */
  locale?: Locale
  /** Calendar highlight color */
  accent?: CalendarAccent
  /** Disables selection */
  disabled?: boolean
  children?: React.ReactNode
}

export function DateRangePicker({
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  formatStr = 'yyyy/MM/dd',
  locale = zhCN,
  accent = 'periwinkle',
  disabled = false,
  children,
}: DateRangePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<DateRange | undefined>(defaultValue)
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [controlledOpen, onOpenChange],
  )

  const onSelectRange = React.useCallback(
    (next: DateRange | undefined) => {
      if (controlledValue === undefined) setUncontrolledValue(next)
      onValueChange?.(next)
    },
    [controlledValue, onValueChange],
  )

  const ctx = React.useMemo<DatePickerContextValue>(
    () => ({
      mode: 'range',
      singleValue: undefined,
      rangeValue: value,
      onSelectSingle: () => {},
      onSelectRange,
      open,
      setOpen,
      formatStr,
      locale,
      accent,
      disabled,
    }),
    [value, onSelectRange, open, setOpen, formatStr, locale, accent, disabled],
  )

  return (
    <DatePickerContext.Provider value={ctx}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DatePickerContext.Provider>
  )
}

export interface DatePickerTriggerProps
  extends Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'> {
  /** Background: soft on white cards, white on the page background */
  surface?: DatePickerSurface
  /** Height: sm 36px, md 44px */
  size?: DatePickerSize
  className?: string
}

const TRIGGER_SIZE: Record<DatePickerSize, string> = {
  sm: 'h-9 px-3.5 text-[14px]',
  md: 'h-11 px-4 text-[14px]',
}

export function DatePickerTrigger({
  surface = 'soft',
  size = 'md',
  render,
  className,
  children,
  ...props
}: DatePickerTriggerProps) {
  const { disabled } = useDatePickerContext()

  if (render) {
    return (
      <PopoverTrigger
        data-slot="date-picker-trigger"
        disabled={disabled}
        render={render}
        className={className}
        {...props}
      />
    )
  }

  return (
    <PopoverTrigger
      data-slot="date-picker-trigger"
      disabled={disabled}
      className={cn(
        'inline-flex cursor-pointer items-center justify-between gap-2.5 text-left font-medium text-glaze-n900 select-none',
        TRIGGER_SIZE[size],
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2">
        <CalendarBlank size={15} weight="bold" className="shrink-0 text-glaze-n500" />
        {children ?? <DatePickerValue />}
      </span>
      <CaretDown size={14} weight="bold" className="shrink-0 text-glaze-n500" />
    </PopoverTrigger>
  )
}

export interface DatePickerValueProps extends React.ComponentProps<'span'> {
  /** Placeholder text when nothing is selected */
  placeholder?: string
  /** Overrides the parent format string */
  formatStr?: string
}

export function DatePickerValue({
  placeholder,
  formatStr: formatOverride,
  className,
  ...props
}: DatePickerValueProps) {
  const { mode, singleValue, rangeValue, formatStr, locale } = useDatePickerContext()
  const fmt = formatOverride ?? formatStr

  let text: string | null = null
  if (mode === 'single') {
    text = singleValue ? format(singleValue, fmt, { locale }) : null
  } else if (rangeValue?.from) {
    const start = format(rangeValue.from, fmt, { locale })
    text = rangeValue.to ? `${start} – ${format(rangeValue.to, fmt, { locale })}` : start
  }

  const fallback = placeholder ?? (mode === 'range' ? '选择日期区间' : '选择日期')

  return (
    <span
      data-slot="date-picker-value"
      data-placeholder={text ? undefined : ''}
      className={cn('truncate tabular-nums', !text && 'text-glaze-n500', className)}
      {...props}
    >
      {text ?? fallback}
    </span>
  )
}

export function DatePickerContent({
  align = 'start',
  className,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverContent
      data-slot="date-picker-content"
      align={align}
      className={cn('w-auto gap-3 p-3', className)}
      {...props}
    />
  )
}

export interface DatePickerCalendarProps extends Omit<CalendarStyleProps, 'surface'> {
  /** Number of months shown at once */
  numberOfMonths?: number
  /** Month shown by default */
  defaultMonth?: Date
  /** Disabled date matcher */
  disabled?: Matcher | Matcher[]
  /** Whether to show days from the previous / next month */
  showOutsideDays?: boolean
  /** Overrides the locale */
  locale?: Locale
  /** Cell density */
  size?: CalendarSize
  className?: string
}

export function DatePickerCalendar({
  size = 'sm',
  accent: accentProp,
  locale: localeProp,
  defaultMonth,
  ...props
}: DatePickerCalendarProps) {
  const {
    mode,
    singleValue,
    rangeValue,
    onSelectSingle,
    onSelectRange,
    accent,
    locale,
  } = useDatePickerContext()

  if (mode === 'range') {
    return (
      <Calendar
        mode="range"
        surface="embedded"
        size={size}
        accent={accentProp ?? accent}
        locale={localeProp ?? locale}
        selected={rangeValue}
        onSelect={onSelectRange}
        defaultMonth={defaultMonth ?? rangeValue?.from}
        {...props}
      />
    )
  }

  return (
    <Calendar
      mode="single"
      surface="embedded"
      size={size}
      accent={accentProp ?? accent}
      locale={localeProp ?? locale}
      selected={singleValue}
      onSelect={onSelectSingle}
      defaultMonth={defaultMonth ?? singleValue}
      {...props}
    />
  )
}

export function DatePickerPresets({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="date-picker-presets"
      className={cn('flex flex-wrap items-center gap-1.5 border-t border-glaze-n150 pt-2.5', className)}
      {...props}
    />
  )
}

export interface DatePickerPresetProps extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** Date or range set on click */
  value: Date | DateRange
  /** Closes the popup after selection */
  closeOnSelect?: boolean
}

export function DatePickerPreset({
  value,
  closeOnSelect = true,
  className,
  onClick,
  ...props
}: DatePickerPresetProps) {
  const { mode, onSelectSingle, onSelectRange, setOpen } = useDatePickerContext()

  return (
    <button
      type="button"
      data-slot="date-picker-preset"
      onClick={(e) => {
        if (mode === 'single' && value instanceof Date) {
          onSelectSingle(value)
        } else if (mode === 'range' && !(value instanceof Date)) {
          onSelectRange(value)
          if (closeOnSelect) setOpen(false)
        }
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center rounded-full bg-glaze-n50 px-3 text-[12px] font-semibold text-glaze-n700 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        PRESS_CLASS,
        className,
      )}
      {...props}
    />
  )
}

export function DatePickerClear({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { mode, singleValue, rangeValue, onSelectSingle, onSelectRange } = useDatePickerContext()
  const hasValue = mode === 'single' ? Boolean(singleValue) : Boolean(rangeValue?.from)
  if (!hasValue) return null

  return (
    <button
      type="button"
      data-slot="date-picker-clear"
      aria-label="清除日期"
      onClick={(e) => {
        e.stopPropagation()
        if (mode === 'single') onSelectSingle(undefined)
        else onSelectRange(undefined)
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold text-glaze-n600 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        PRESS_CLASS,
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <X size={13} weight="bold" />
          <span>清除</span>
        </>
      )}
    </button>
  )
}

export type { DateRange }
