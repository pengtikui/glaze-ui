# DatePicker

> Picks a day or a range of days, in a popup or on the page.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/date-picker
```

- **Registry JSON**: `/r/date-picker.json`
- **Import Path**: `@/components/ui/date-picker`
- **Exports**: `DatePicker`, `DateRangePicker`, `DatePickerTrigger`, `DatePickerValue`, `DatePickerContent`, `DatePickerCalendar`, `DatePickerPresets`, `DatePickerPreset`, `DatePickerClear`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `date-fns`, `react-day-picker`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/controllable`, `@glaze/date-picker-root`, `@glaze/motion`, `@glaze/popover`, `@glaze/style`

## When to Use & Alternatives

- Form field that opens a calendar for a day or a range of days
- The calendar comes with shortcuts such as Today or Last 7 days

| Alternative | When to Choose It Instead |
| --- | --- |
| [WeekPicker](/llms/components/week-picker.md) | Whole weeks |
| [MonthPicker](/llms/components/month-picker.md) | Whole months |
| [QuarterPicker](/llms/components/quarter-picker.md) | Quarters |
| [YearPicker](/llms/components/year-picker.md) | Years |
| [Calendar](/llms/components/calendar.md) | Just the month grid, without a popup, clearing, or shortcuts |
| [Select](/llms/components/select.md) | Picking from fixed presets (Last 7 days / Last 30 days) |
| [TimeField](/llms/components/time-field.md) | Entering a time of day |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | Move between dates |
| `Enter / Space` | Select |
| `Esc` | Close the popup |

## API Reference

### DatePicker

Extends: `React.ComponentProps<typeof Popover.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `Date \| null` | — | Selected date, always the first day of its week, month, quarter or year (controlled). `null` is empty |
| `defaultValue?` | `Date \| null` | `null` | Initial date when uncontrolled |
| `onValueChange?` | `(value: Date \| null, eventDetails: DatePickerChangeEventDetails) => void` | — | Called when the date changes, with `null` when it is cleared |
| `closeOnSelect?` | `boolean` | `true` | Closes the popup after a click in the calendar |
| `format?` | `string` | — | date-fns format of the selected value, such as `yyyy-MM-dd` |
| `locale?` | `Locale` | — | date-fns locale, Chinese by default |
| `accent?` | `CalendarAccent` | — | Highlight color of the calendar |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | — | Turns off the trigger and leaves the value out of the form |

### DateRangePicker

Extends: `React.ComponentProps<typeof Popover.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `DateRange \| null` | — | Selected range, from the first day of the first unit to the last day of the last one (controlled). `null` is empty |
| `defaultValue?` | `DateRange \| null` | `null` | Initial range when uncontrolled |
| `onValueChange?` | `(value: DateRange \| null, eventDetails: DatePickerChangeEventDetails) => void` | — | Called when either end changes, with `null` when the range is cleared |
| `name?` | `string` | — | Identifies the field when a form is submitted; both ends are sent under this name |
| `format?` | `string` | — | date-fns format of the selected value, such as `yyyy-MM-dd` |
| `locale?` | `Locale` | — | date-fns locale, Chinese by default |
| `accent?` | `CalendarAccent` | — | Highlight color of the calendar |
| `disabled?` | `boolean` | — | Turns off the trigger and leaves the value out of the form |

### DatePickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | — |

### DatePickerValue

Extends: `Omit<React.ComponentProps<'span'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### DatePickerContent

Inherits standard Base UI / HTML element props.

### DatePickerCalendar

Extends: `Omit<PropsBase, 'mode' | 'required' | 'locale'>, CalendarStyleProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `numberOfMonths?` | `number` | — | Number of months shown at once |
| `defaultMonth?` | `Date` | — | Month shown first; the one with the selection by default |
| `disabled?` | `Matcher \| Matcher[]` | — | Dates that can't be picked |
| `showOutsideDays?` | `boolean` | — | Whether to show days from the previous / next month |
| `size?` | `CalendarSize` | `'sm'` | Cell density |
| `className?` | `string` | — | — |

### DatePickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DatePickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### DatePickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present on the trigger while the popup is open |
| `data-placeholder` | Present on the value while no date is selected |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { format, startOfDay } from 'date-fns'
import type { PropsBase } from 'react-day-picker'
import { CalendarBlank, CaretDown, X } from '@phosphor-icons/react'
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
    text = mode === 'single' || from === to ? from : `${from} – ${to}`
  }

  return (
    <span
      data-slot={`${unit.slot}-value`}
      data-placeholder={range ? undefined : ''}
      className={cn('truncate tabular-nums data-placeholder:text-glaze-n500', className)}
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
        'inline-flex h-7 cursor-pointer items-center rounded-full bg-glaze-n50 px-3 text-xs font-medium text-glaze-n700 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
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
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium text-glaze-n600 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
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
          <X size={13} weight="bold" />
          <span>清除</span>
        </>
      )}
    </button>
  )
}

export type { DatePickerChangeEventDetails, DateRange }
```
