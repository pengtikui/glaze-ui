import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { format, startOfDay } from 'date-fns'
import type { PropsBase } from 'react-day-picker'
import { CalendarBlankIcon, CaretDownIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  Calendar,
  type CalendarSize,
  type CalendarStyleProps,
  type DateRange,
  type Matcher,
} from '@/components/ui/calendar'
import { PopoverContent, PopoverTrigger, type PopoverContentProps } from '@/components/ui/popover'
import { createChangeEventDetails, useMergedRefs } from '@/lib/controllable'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  useDatePicker,
  type DatePickerChangeEventDetails,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL, PRESS_CLASS } from '@/lib/motion'

const DAY: DateUnit = {
  slot: 'date-picker',
  start: (date) => startOfDay(date),
  // Like Calendar, a range ends at the start of its last day
  end: (date) => startOfDay(date),
  format: (date, locale) => format(date, 'yyyy/MM/dd', { locale }),
  serialize: (date) => format(date, 'yyyy-MM-dd'),
  placeholder: '选择日期',
  rangePlaceholder: '选择日期区间',
}

export interface DatePickerProps extends DatePickerRootProps {}

/**
 * Picks one date. Renders no DOM itself: put the calendar in DatePickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function DatePicker(props: DatePickerProps) {
  return <DatePickerRoot unit={DAY} {...props} />
}

export interface DateRangePickerProps extends DateRangePickerRootProps {}

/** Picks a start and an end date with the same parts as DatePicker. The click after the end starts over. */
export function DateRangePicker(props: DateRangePickerProps) {
  return <DateRangePickerRoot unit={DAY} {...props} />
}

export type DatePickerSurface = 'soft' | 'white'
export type DatePickerSize = 'sm' | 'md'

export interface DatePickerTriggerProps
  extends Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'> {
  /** Background: soft on white cards, white on the page background */
  surface?: DatePickerSurface
  /** Height: sm 36px, md 40px */
  size?: DatePickerSize
  /** Classes of the trigger button */
  className?: string
}

const TRIGGER_SIZE: Record<DatePickerSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-10 px-4 text-sm',
}

/** Opens the popup. Shows the selected value when children is omitted. */
export function DatePickerTrigger({
  surface = 'soft',
  size = 'md',
  render,
  className,
  children,
  ...props
}: DatePickerTriggerProps) {
  const { unit, disabled } = useDatePicker()

  if (render) {
    return (
      <PopoverTrigger
        data-slot={`${unit.slot}-trigger`}
        disabled={disabled}
        render={render}
        className={className}
        {...props}
      >
        {children}
      </PopoverTrigger>
    )
  }

  return (
    <PopoverTrigger
      data-slot={`${unit.slot}-trigger`}
      disabled={disabled}
      className={cn(
        'inline-flex cursor-pointer items-center justify-between gap-2.5 text-start font-medium text-glaze-n900 select-none',
        TRIGGER_SIZE[size],
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
      aria-label={undefined}
    >
      {props['aria-label'] && <span className="sr-only">{props['aria-label']}</span>}
      <span className="flex min-w-0 items-center gap-2">
        <CalendarBlankIcon size={15} weight="bold" className="shrink-0 text-glaze-n500" />
        {children ?? <DatePickerValue />}
      </span>
      <CaretDownIcon size={14} weight="bold" className="shrink-0 text-glaze-n500" />
    </PopoverTrigger>
  )
}

export interface DatePickerValueProps extends Omit<React.ComponentProps<'span'>, 'children'> {
  /** Text shown while nothing is selected */
  placeholder?: React.ReactNode
  /** Replaces the text. A function gets the date or range, `null` when empty */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  children?: React.ReactNode | ((value: any) => React.ReactNode)
}

/** Selected value as text. */
export function DatePickerValue({
  placeholder,
  className,
  children,
  ...props
}: DatePickerValueProps) {
  const picker = useDatePicker()
  const { unit, mode, value, range } = picker

  let text: React.ReactNode = null
  if (typeof children === 'function') text = children(value)
  else if (children != null) text = children
  else if (range) {
    const from = picker.format(range.from)
    const to = picker.format(range.to)
    text = <bdi>{mode === 'single' || from === to ? from : `${from} – ${to}`}</bdi>
  }

  return (
    <span
      data-slot={`${unit.slot}-value`}
      data-placeholder={range ? undefined : ''}
      className={cn('truncate tabular-nums data-placeholder:text-glaze-n600', className)}
      {...props}
    >
      {text ?? placeholder ?? (mode === 'range' ? unit.rangePlaceholder : unit.placeholder)}
    </span>
  )
}

/** Popup that holds the calendar. */
export function DatePickerContent({ align = 'start', className, ref, ...props }: PopoverContentProps) {
  const { unit } = useDatePicker()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const mergedRef = useMergedRefs(contentRef, ref)
  return (
    <PopoverContent
      ref={mergedRef}
      data-slot={`${unit.slot}-content`}
      align={align}
      // Arrow keys work right away: focus lands on the selected date, not on the month buttons
      initialFocus={() =>
        contentRef.current?.querySelector<HTMLElement>('[role=grid] button[tabindex="0"]') ?? true
      }
      className={cn('w-auto gap-3 p-3', className)}
      {...props}
    />
  )
}

export interface DatePickerCalendarProps
  extends Omit<PropsBase, 'mode' | 'required' | 'locale'>,
    CalendarStyleProps {
  /** Number of months shown at once */
  numberOfMonths?: number
  /** Month shown first; the one with the selection by default */
  defaultMonth?: Date
  /** Dates that can't be picked */
  disabled?: Matcher | Matcher[]
  /** Whether to show days from the previous / next month */
  showOutsideDays?: boolean
  /** Cell density */
  size?: CalendarSize
  /** Classes of the calendar */
  className?: string
}

/** Calendar of days. Takes the same props as Calendar, apart from the selection. */
export function DatePickerCalendar({
  size = 'sm',
  surface = 'embedded',
  accent,
  defaultMonth,
  ...props
}: DatePickerCalendarProps) {
  const { mode, range, pick, ...picker } = useDatePicker()
  const shared = {
    'data-slot': 'date-picker-calendar',
    surface,
    size,
    accent: accent ?? picker.accent,
    locale: picker.locale,
    defaultMonth: defaultMonth ?? range?.from,
    ...props,
  }

  if (mode === 'range') {
    return (
      <Calendar
        {...shared}
        mode="range"
        selected={range ?? undefined}
        onSelect={(_, date, __, event) => pick(date, event)}
      />
    )
  }
  return (
    <Calendar
      {...shared}
      mode="single"
      required
      selected={range?.from}
      onSelect={(date, _, __, event) => pick(date, event)}
    />
  )
}

/** Row of shortcuts under the calendar. */
export function DatePickerPresets({ className, ...props }: React.ComponentProps<'div'>) {
  const { unit } = useDatePicker()
  return (
    <div
      data-slot={`${unit.slot}-presets`}
      className={cn('flex flex-wrap items-center gap-1.5 border-t border-glaze-n150 pt-2.5', className)}
      {...props}
    />
  )
}

export interface DatePickerPresetProps extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** Date to select, or a range inside a range picker */
  value: Date | DateRange
  /** Closes the popup on click */
  closeOnClick?: boolean
}

export function DatePickerPreset({
  value,
  closeOnClick = true,
  className,
  ...props
}: DatePickerPresetProps) {
  const { unit, setValue, close } = useDatePicker()

  return (
    <button
      type="button"
      data-slot={`${unit.slot}-preset`}
      className={cn(
        'glaze-hit-area inline-flex h-7 cursor-pointer items-center rounded-full bg-glaze-n50 px-3 text-xs font-medium text-glaze-n700 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        PRESS_CLASS,
        className,
      )}
      {...mergeProps<'button'>(
        {
          onClick(event) {
            if (setValue(value, createChangeEventDetails('item-press', event)) && closeOnClick) close()
          },
        },
        props,
      )}
    />
  )
}

/** Empties the picker. Only there while something is selected. */
export function DatePickerClear({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { unit, range, setValue } = useDatePicker()
  if (!range) return null

  return (
    <button
      type="button"
      data-slot={`${unit.slot}-clear`}
      aria-label="清除日期"
      className={cn(
        'glaze-hit-area inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium text-glaze-n600 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        PRESS_CLASS,
        className,
      )}
      {...mergeProps<'button'>(
        {
          onClick(event) {
            event.stopPropagation()
            setValue(null, createChangeEventDetails('clear-press', event))
          },
        },
        props,
      )}
    >
      {children ?? (
        <>
          <XIcon size={13} weight="bold" />
          <span>清除</span>
        </>
      )}
    </button>
  )
}

export type { DatePickerChangeEventDetails, DateRange }
