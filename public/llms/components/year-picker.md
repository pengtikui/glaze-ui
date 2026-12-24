# YearPicker

> Picks a year or a range of years.

- Install: `npx shadcn@latest add @glaze/year-picker`
- Import from: `@/components/ui/year-picker`
- Exports: `YearPicker`, `YearRangePicker`, `YearPickerTrigger`, `YearPickerValue`, `YearPickerContent`, `YearPickerPresets`, `YearPickerPreset`, `YearPickerClear`, `YearPickerCalendar`, `YearPickerHeader`, `YearPickerPrevious`, `YearPickerTitle`, `YearPickerNext`, `YearPickerGrid`, `YearPickerCell`
- Built on: `@base-ui/react/popover` ([Base UI docs](https://base-ui.com/react/components/popover.md))
- npm dependencies: `date-fns`
- Registry dependencies: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-grid`, `@glaze/date-picker-root`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/year-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/year-picker-demo.json

## Usage

```tsx
import {
  YearPicker,
  YearPickerCalendar,
  YearPickerContent,
  YearPickerTrigger,
} from '@/components/ui/year-picker'

export function Example() {
  return (
    <YearPicker defaultValue={new Date(2026, 0, 1)}>
      <YearPickerTrigger className="w-40" />
      <YearPickerContent>
        <YearPickerCalendar />
      </YearPickerContent>
    </YearPicker>
  )
}
```

## Examples

### Years that can’t be picked

disabled takes dates, ranges or a function; here it stops at this year.

```tsx
import { YearPicker, YearPickerCalendar } from '@/components/ui/year-picker'

export function Example() {
  return (
    <YearPicker defaultValue={new Date(2024, 0, 1)}>
      <YearPickerCalendar surface="card" size="md" disabled={{ after: new Date(2026, 11, 31) }} />
    </YearPicker>
  )
}
```

### Switch between weeks, months, quarters and years

The pickers share one date, so switching stays at the same point in time.

```tsx
import * as React from 'react'
import {
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerContent,
  MonthPickerTrigger,
} from '@/components/ui/month-picker'
import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
} from '@/components/ui/quarter-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  WeekPicker,
  WeekPickerCalendar,
  WeekPickerContent,
  WeekPickerTrigger,
} from '@/components/ui/week-picker'
import {
  YearPicker,
  YearPickerCalendar,
  YearPickerContent,
  YearPickerTrigger,
} from '@/components/ui/year-picker'

const UNITS = [
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
  { value: 'year', label: 'Year' },
]

export function Example() {
  const [unit, setUnit] = React.useState('month')
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 11, 24))
  const picker = { value: date, onValueChange: setDate }

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl aria-label="Unit" options={UNITS} value={unit} onValueChange={setUnit} />
      {unit === 'week' && (
        <WeekPicker {...picker}>
          <WeekPickerTrigger className="w-56" />
          <WeekPickerContent>
            <WeekPickerCalendar />
          </WeekPickerContent>
        </WeekPicker>
      )}
      {unit === 'month' && (
        <MonthPicker {...picker}>
          <MonthPickerTrigger className="w-56" />
          <MonthPickerContent>
            <MonthPickerCalendar />
          </MonthPickerContent>
        </MonthPicker>
      )}
      {unit === 'quarter' && (
        <QuarterPicker {...picker}>
          <QuarterPickerTrigger className="w-56" />
          <QuarterPickerContent>
            <QuarterPickerCalendar />
          </QuarterPickerContent>
        </QuarterPicker>
      )}
      {unit === 'year' && (
        <YearPicker {...picker}>
          <YearPickerTrigger className="w-56" />
          <YearPickerContent>
            <YearPickerCalendar />
          </YearPickerContent>
        </YearPicker>
      )}
    </div>
  )
}
```

## When to Use & Alternatives

- Annual reports and yearly goals
- Fields that take only a year, such as graduation or manufacture

| Alternative | When to Choose It Instead |
| --- | --- |
| [QuarterPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/quarter-picker.md) | Quarters |
| [NumberField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md) | The span of years is so wide that typing is faster |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move to the next cell in that direction |
| `Home / End` | Go to the start or end of the row |
| `PageUp / PageDown` | Go back or forward one page |
| `Enter / Space` | Select |
| `Esc` | Close the popup |

## API Reference

### YearPicker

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

### YearRangePicker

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

### YearPickerTrigger

Also takes the props of [PopoverTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md). Narrowed as `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | Classes of the trigger button |

### YearPickerValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### YearPickerContent

No props.

### YearPickerPresets

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### YearPickerPreset

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### YearPickerClear

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### YearPickerCalendar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth?` | `Date` | — | Date whose page is shown first; the selection or today by default |
| `disabled?` | `Matcher \| Matcher[]` | — | What can't be picked. A cell is off when both its first and last day match |
| `accent?` | `CalendarAccent` | — | Highlight color; the one of the picker by default |
| `surface?` | `CalendarSurface` | `'embedded'` | Appearance: transparent for use inside a popup or card, white card, or light gray |
| `size?` | `CalendarSize` | `'sm'` | Overall size, same steps as Calendar |

### YearPickerHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### YearPickerPrevious

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### YearPickerTitle

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### YearPickerNext

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### YearPickerGrid

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns?` | `number` | — | Cells in a row |
| `children?` | `(date: Date) => React.ReactNode` | — | Renders the cell of a date; a cell with its name by default |

### YearPickerCell

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md). Narrowed as `Omit<React.ComponentProps<typeof Button>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` | — | Date handed over by the grid |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present on the trigger while the popup is open |
| `data-placeholder` | Present on the value while nothing is selected |
| `data-selected` | Present on the selected cell or both ends of a range |
| `data-in-range` | Present on every cell in the range |
| `data-today` | Present on the current year |
| `data-disabled` | Present on cells that can’t be picked |

### CSS Variables

- `--transform-origin`
- `--cal-cell`
- `--cal-accent`
- `--cal-accent-ink`
- `--cal-range-bg`
- `--cal-range-ink`
- `--cal-today-bg`
- `--cal-today-ink`
