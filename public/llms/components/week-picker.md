# WeekPicker

> Picks a whole week or several in a row.

- Install: `npx shadcn@latest add @glaze/week-picker`
- Import from: `@/components/ui/week-picker`
- Exports: `WeekPicker`, `WeekRangePicker`, `WeekPickerCalendar`, `WeekPickerTrigger`, `WeekPickerValue`, `WeekPickerContent`, `WeekPickerPresets`, `WeekPickerPreset`, `WeekPickerClear`
- Built on: `@base-ui/react/popover` ([Base UI docs](https://base-ui.com/react/components/popover.md))
- npm dependencies: `date-fns`, `react-day-picker`
- Registry dependencies: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-root`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/week-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/week-picker-demo.json

## Usage

```tsx
import {
  WeekPicker,
  WeekPickerCalendar,
  WeekPickerContent,
  WeekPickerTrigger,
} from '@/components/ui/week-picker'

export function Example() {
  return (
    <WeekPicker defaultValue={new Date(2026, 11, 21)}>
      <WeekPickerTrigger className="w-52" />
      <WeekPickerContent>
        <WeekPickerCalendar />
      </WeekPickerContent>
    </WeekPicker>
  )
}
```

## Examples

### On the page

```tsx
import * as React from 'react'
import { WeekPicker, WeekPickerCalendar, WeekPickerValue } from '@/components/ui/week-picker'

export function Example() {
  const [week, setWeek] = React.useState<Date | null>(new Date(2026, 11, 21))

  return (
    <WeekPicker value={week} onValueChange={setWeek}>
      <div className="flex flex-col items-center gap-3">
        <WeekPickerCalendar surface="card" size="md" />
        <WeekPickerValue className="text-sm" />
      </div>
    </WeekPicker>
  )
}
```

### A range of weeks

Use WeekRangePicker as the root; the other parts stay the same.

```tsx
import {
  WeekPickerCalendar,
  WeekPickerClear,
  WeekPickerContent,
  WeekPickerPreset,
  WeekPickerPresets,
  WeekPickerTrigger,
  WeekRangePicker,
} from '@/components/ui/week-picker'

export function Example() {
  return (
    <WeekRangePicker defaultValue={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 27) }}>
      <WeekPickerTrigger className="w-80" />
      <WeekPickerContent>
        <WeekPickerCalendar />
        <WeekPickerPresets>
          <WeekPickerPreset value={{ from: new Date(2026, 11, 14), to: new Date(2026, 11, 27) }}>
            Last 2 weeks
          </WeekPickerPreset>
          <WeekPickerPreset value={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 27) }}>
            Last 4 weeks
          </WeekPickerPreset>
          <WeekPickerClear className="ml-auto" />
        </WeekPickerPresets>
      </WeekPickerContent>
    </WeekRangePicker>
  )
}
```

## When to Use & Alternatives

- Weekly reports, shift plans, and timesheets

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md) | One day, or a range with any start and end |
| [MonthPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/month-picker.md) | Whole months |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move to the previous or next week |
| `Enter / Space` | Select the week |
| `Esc` | Close the popup |

## API Reference

### WeekPicker

Also takes the props of [Base UI Popover.Root](https://base-ui.com/react/components/popover.md).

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

Also takes the props of [Base UI Popover.Root](https://base-ui.com/react/components/popover.md).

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

Also takes the props of [DatePickerCalendar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md).

### WeekPickerTrigger

Also takes the props of [PopoverTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md). Narrowed as `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | Classes of the trigger button |

### WeekPickerValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### WeekPickerContent

No props.

### WeekPickerPresets

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### WeekPickerPreset

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### WeekPickerClear

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Data Attributes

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
