# WeekPicker

> Picks a whole week or several in a row.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/week-picker
```

- **Registry JSON**: `/r/week-picker.json`
- **Import Path**: `@/components/ui/week-picker`
- **Exports**: `WeekPicker`, `WeekRangePicker`, `WeekPickerCalendar`, `WeekPickerTrigger`, `WeekPickerValue`, `WeekPickerContent`, `WeekPickerPresets`, `WeekPickerPreset`, `WeekPickerClear`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `date-fns`, `react-day-picker`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-root`, `@glaze/style`

## When to Use & Alternatives

- Weekly reports, shift plans, and timesheets

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](/llms/components/date-picker.md) | One day, or a range with any start and end |
| [MonthPicker](/llms/components/month-picker.md) | Whole months |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move to the previous or next week |
| `Enter / Space` | Select the week |
| `Esc` | Close the popup |

## API Reference

### WeekPicker

Extends: `React.ComponentProps<typeof Popover.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `weekStartsOn?` | `WeekStart` | `1` | First day of the week, 0 for Sunday |
| `value?` | `Date \| null` | — | Selected date, always the first day of its week, month, quarter or year (controlled). `null` is empty |
| `defaultValue?` | `Date \| null` | `null` | Initial date when uncontrolled |
| `onValueChange?` | `(value: Date \| null, eventDetails: DatePickerChangeEventDetails) => void` | — | Called when the date changes, with `null` when it is cleared |
| `closeOnSelect?` | `boolean` | `true` | Closes the popup after a click in the calendar |
| `format?` | `string` | — | date-fns format of the selected value, such as `yyyy-MM-dd` |
| `locale?` | `Locale` | — | date-fns locale, Chinese by default |
| `accent?` | `CalendarAccent` | — | Highlight color of the calendar |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | — | Turns off the trigger and leaves the value out of the form |

### WeekRangePicker

Extends: `React.ComponentProps<typeof Popover.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `weekStartsOn?` | `WeekStart` | `1` | First day of the week, 0 for Sunday |
| `value?` | `DateRange \| null` | — | Selected range, from the first day of the first unit to the last day of the last one (controlled). `null` is empty |
| `defaultValue?` | `DateRange \| null` | `null` | Initial range when uncontrolled |
| `onValueChange?` | `(value: DateRange \| null, eventDetails: DatePickerChangeEventDetails) => void` | — | Called when either end changes, with `null` when the range is cleared |
| `name?` | `string` | — | Identifies the field when a form is submitted; both ends are sent under this name |
| `format?` | `string` | — | date-fns format of the selected value, such as `yyyy-MM-dd` |
| `locale?` | `Locale` | — | date-fns locale, Chinese by default |
| `accent?` | `CalendarAccent` | — | Highlight color of the calendar |
| `disabled?` | `boolean` | — | Turns off the trigger and leaves the value out of the form |

### WeekPickerCalendar

Extends: `DatePickerCalendarProps`

Inherits standard Base UI / HTML element props.

### WeekPickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | — |

### WeekPickerValue

Extends: `Omit<React.ComponentProps<'span'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### WeekPickerContent

Inherits standard Base UI / HTML element props.

### WeekPickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### WeekPickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### WeekPickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present on the trigger while the popup is open |
| `data-placeholder` | Present on the value while nothing is selected |

### CSS Variables

- `--transform-origin`
- `--cal-cell`
- `--cal-accent`
- `--cal-accent-ink`
- `--cal-range-bg`
- `--cal-range-ink`
- `--cal-today-bg`
- `--cal-today-ink`

## Source Code

```tsx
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
```
