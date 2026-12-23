# DatePicker

> Popover date and range picker with quick presets.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/date-picker
```

- **Registry JSON**: `/r/date-picker.json`
- **Import Path**: `@/components/ui/date-picker`
- **Exports**: `DatePicker`, `DateRangePicker`, `DatePickerTrigger`, `DatePickerValue`, `DatePickerContent`, `DatePickerCalendar`, `DatePickerPresets`, `DatePickerPreset`, `DatePickerClear`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `date-fns`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/motion`, `@glaze/popover`, `@glaze/style`

## When to Use & Alternatives

- Form field that opens a calendar popover to pick a single date or date range

| Alternative | When to Choose It Instead |
| --- | --- |
| [Calendar](/llms/components/calendar.md) | Always-visible inline month grid on a page or card |
| [Select](/llms/components/select.md) | Picking from fixed presets (Last 7 days / Last 30 days) |
| [TimeField](/llms/components/time-field.md) | Entering a time of day |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | Move focus between dates in the calendar |
| `Enter / Space` | Select the focused date |
| `Esc` | Close the date popover |

## API Reference

### DatePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `Date` | — | Selected date (controlled) |
| `defaultValue?` | `Date` | — | Default selected date (uncontrolled) |
| `onValueChange?` | `(date: Date \| undefined) => void` | — | Called when the selected date changes |
| `open?` | `boolean` | — | Popup open state (controlled) |
| `defaultOpen?` | `boolean` | `false` | — |
| `onOpenChange?` | `(open: boolean) => void` | — | — |
| `closeOnSelect?` | `boolean` | `true` | Closes the popup after a date is selected |
| `formatStr?` | `string` | `'yyyy/MM/dd'` | Display format, defaults to yyyy/MM/dd |
| `locale?` | `Locale` | `zhCN` | date-fns locale |
| `accent?` | `CalendarAccent` | `'accent'` | Calendar highlight color |
| `disabled?` | `boolean` | `false` | Disables selection |
| `children?` | `React.ReactNode` | — | — |

### DateRangePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `DateRange` | — | Selected date range (controlled) |
| `defaultValue?` | `DateRange` | — | Default selected range (uncontrolled) |
| `onValueChange?` | `(range: DateRange \| undefined) => void` | — | Called when the selected range changes |
| `open?` | `boolean` | — | Popup open state (controlled) |
| `defaultOpen?` | `boolean` | `false` | — |
| `onOpenChange?` | `(open: boolean) => void` | — | — |
| `formatStr?` | `string` | `'yyyy/MM/dd'` | Display format, defaults to yyyy/MM/dd |
| `locale?` | `Locale` | `zhCN` | date-fns locale |
| `accent?` | `CalendarAccent` | `'accent'` | Calendar highlight color |
| `disabled?` | `boolean` | `false` | Disables selection |
| `children?` | `React.ReactNode` | — | — |

### DatePickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 32px, md 40px |
| `className?` | `string` | — | — |

### DatePickerValue

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `string` | — | Placeholder text when nothing is selected |
| `formatStr?` | `string` | — | Overrides the parent format string |

### DatePickerContent

Inherits standard Base UI / HTML element props.

### DatePickerCalendar

Extends: `Omit<CalendarStyleProps, 'surface'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `numberOfMonths?` | `number` | — | Number of months shown at once |
| `defaultMonth?` | `Date` | — | Month shown by default |
| `disabled?` | `Matcher \| Matcher[]` | — | Disabled date matcher |
| `showOutsideDays?` | `boolean` | — | Whether to show days from the previous / next month |
| `locale?` | `Locale` | — | Overrides the locale |
| `size?` | `CalendarSize` | `'sm'` | Cell density |
| `className?` | `string` | — | — |

### DatePickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DatePickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date or range set on click |
| `closeOnSelect?` | `boolean` | `true` | Closes the popup after selection |

### DatePickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `DatePickerContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `mode` | `'single' \| 'range'` | Yes |
| `singleValue` | `Date \| undefined` | Yes |
| `rangeValue` | `DateRange \| undefined` | Yes |
| `onSelectSingle` | `(date: Date \| undefined) => void` | Yes |
| `onSelectRange` | `(range: DateRange \| undefined) => void` | Yes |
| `open` | `boolean` | Yes |
| `setOpen` | `(open: boolean) => void` | Yes |
| `formatStr` | `string` | Yes |
| `locale` | `Locale` | Yes |
| `accent` | `CalendarAccent` | Yes |
| `disabled` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the calendar popover is open |
| `data-placeholder` | Present when no date is selected |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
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
  accent = 'accent',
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
  accent = 'accent',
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
  /** Height: sm 32px, md 40px */
  size?: DatePickerSize
  className?: string
}

const TRIGGER_SIZE: Record<DatePickerSize, string> = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-10 px-4 text-sm',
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
        'inline-flex h-7 cursor-pointer items-center rounded-full bg-glaze-n50 px-3 text-xs font-medium text-glaze-n700 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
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
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium text-glaze-n600 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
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
```
