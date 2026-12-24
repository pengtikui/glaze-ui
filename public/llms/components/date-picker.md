# DatePicker

> Picks a day or a range of days, in a popup or on the page.

- Install: `npx shadcn@latest add @glaze/date-picker`
- Import from: `@/components/ui/date-picker`
- Exports: `DatePicker`, `DateRangePicker`, `DatePickerTrigger`, `DatePickerValue`, `DatePickerContent`, `DatePickerCalendar`, `DatePickerPresets`, `DatePickerPreset`, `DatePickerClear`
- Built on: `@base-ui/react/popover` ([Base UI docs](https://base-ui.com/react/components/popover.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `date-fns`, `react-day-picker`
- Registry dependencies: `@glaze/calendar`, `@glaze/controllable`, `@glaze/date-picker-root`, `@glaze/motion`, `@glaze/popover`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/date-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/date-picker-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date())
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <DatePickerTrigger className="w-56">
        <DatePickerValue placeholder="Pick a release date" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={new Date()}>Today</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}
```

## Examples

### Date range and presets

```tsx
import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>(null)
  const today = new Date()
  return (
    <DateRangePicker value={range} onValueChange={setRange}>
      <DatePickerTrigger className="w-72">
        <DatePickerValue placeholder="Pick a date range" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={{ from: addDays(today, -6), to: today }}>Last 7 days</DatePickerPreset>
          <DatePickerPreset value={{ from: addDays(today, -29), to: today }}>Last 30 days</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DateRangePicker>
  )
}
```

### On the page

Leave out DatePickerContent and the calendar stays visible; the other parts can go anywhere.

```tsx
import * as React from 'react'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <div className="flex flex-col items-center gap-3">
        <DatePickerCalendar surface="card" size="md" />
        <div className="flex h-7 items-center gap-1 text-sm">
          <DatePickerValue />
          <DatePickerClear />
        </div>
      </div>
    </DatePicker>
  )
}
```

### Two-month view, custom format, and disabled dates

format sets how the date reads and closeOnSelect={false} keeps the popup open; DatePickerCalendar takes the props of Calendar.

```tsx
import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 20))
  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      format="MM/dd/yyyy"
      closeOnSelect={false}
    >
      <DatePickerTrigger className="w-60">
        <DatePickerValue placeholder="Pick a date" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar
          numberOfMonths={2}
          showOutsideDays={false}
          disabled={{ before: new Date(2026, 10, 15) }}
        />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>Today</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 14)}>In 2 weeks</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}
```

### Surfaces, sizes, and disabled

DatePickerTrigger supports surface="white" and size="sm" / "md"; disabled locks the entire picker.

```tsx
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DatePicker defaultValue={new Date(2026, 10, 18)}>
        <DatePickerTrigger surface="white" size="sm" className="w-48">
          <DatePickerValue />
        </DatePickerTrigger>
        <DatePickerContent>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
      <DatePicker defaultValue={new Date(2026, 10, 18)} disabled>
        <DatePickerTrigger surface="white" size="md" className="w-52">
          <DatePickerValue />
        </DatePickerTrigger>
        <DatePickerContent>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
    </div>
  )
}
```

## When to Use & Alternatives

- Form field that opens a calendar for a day or a range of days
- The calendar comes with shortcuts such as Today or Last 7 days

| Alternative | When to Choose It Instead |
| --- | --- |
| [WeekPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/week-picker.md) | Whole weeks |
| [MonthPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/month-picker.md) | Whole months |
| [QuarterPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/quarter-picker.md) | Quarters |
| [YearPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/year-picker.md) | Years |
| [Calendar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/calendar.md) | Just the month grid, without a popup, clearing, or shortcuts |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | Picking from fixed presets (Last 7 days / Last 30 days) |
| [TimeField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/time-field.md) | Entering a time of day |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | Move between dates |
| `Enter / Space` | Select |
| `Esc` | Close the popup |

## API Reference

### DatePicker

Also takes the props of [Base UI Popover.Root](https://base-ui.com/react/components/popover.md).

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

Also takes the props of [Base UI Popover.Root](https://base-ui.com/react/components/popover.md).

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

Also takes the props of [PopoverTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md). Narrowed as `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | Classes of the trigger button |

### DatePickerValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### DatePickerContent

No props.

### DatePickerCalendar

Also takes the props of [React DayPicker PropsBase](https://daypicker.dev/api/interfaces/PropsBase), [CalendarStyle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/calendar.md). Narrowed as `Omit<PropsBase, 'mode' \| 'required' \| 'locale'>, CalendarStyleProps`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `numberOfMonths?` | `number` | — | Number of months shown at once |
| `defaultMonth?` | `Date` | — | Month shown first; the one with the selection by default |
| `disabled?` | `Matcher \| Matcher[]` | — | Dates that can't be picked |
| `showOutsideDays?` | `boolean` | — | Whether to show days from the previous / next month |
| `size?` | `CalendarSize` | `'sm'` | Cell density |
| `className?` | `string` | — | Classes of the calendar |

### DatePickerPresets

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DatePickerPreset

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### DatePickerClear

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

- `DatePickerSurface` = `'soft' \| 'white'`
- `DatePickerSize` = `'sm' \| 'md'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present on the trigger while the popup is open |
| `data-placeholder` | Present on the value while no date is selected |

### CSS Variables

- `--transform-origin`
