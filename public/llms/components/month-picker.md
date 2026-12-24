# MonthPicker

> Picks a month or a range of months.

- Install: `npx shadcn@latest add @glaze/month-picker`
- Import from: `@/components/ui/month-picker`
- Exports: `MonthPicker`, `MonthRangePicker`, `MonthPickerTrigger`, `MonthPickerValue`, `MonthPickerContent`, `MonthPickerPresets`, `MonthPickerPreset`, `MonthPickerClear`, `MonthPickerCalendar`, `MonthPickerHeader`, `MonthPickerPrevious`, `MonthPickerTitle`, `MonthPickerNext`, `MonthPickerGrid`, `MonthPickerCell`
- Built on: `@base-ui/react/popover` ([Base UI docs](https://base-ui.com/react/components/popover.md))
- npm dependencies: `date-fns`
- Registry dependencies: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-grid`, `@glaze/date-picker-root`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/month-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/month-picker-demo.json

## Usage

```tsx
import {
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerContent,
  MonthPickerTrigger,
} from '@/components/ui/month-picker'

export function Example() {
  return (
    <MonthPicker defaultValue={new Date(2026, 11, 1)}>
      <MonthPickerTrigger className="w-48" />
      <MonthPickerContent>
        <MonthPickerCalendar />
      </MonthPickerContent>
    </MonthPicker>
  )
}
```

## Examples

### On the page

Leave out MonthPickerContent and the calendar stays visible.

```tsx
import * as React from 'react'
import { MonthPicker, MonthPickerCalendar } from '@/components/ui/month-picker'

export function Example() {
  const [month, setMonth] = React.useState<Date | null>(new Date(2026, 11, 1))

  return (
    <MonthPicker value={month} onValueChange={setMonth}>
      <MonthPickerCalendar surface="card" size="md" />
    </MonthPicker>
  )
}
```

### A range of months

Use MonthRangePicker as the root; the other parts stay the same.

```tsx
import * as React from 'react'
import {
  type DateRange,
  MonthPickerCalendar,
  MonthPickerClear,
  MonthPickerContent,
  MonthPickerPreset,
  MonthPickerPresets,
  MonthPickerTrigger,
  MonthPickerValue,
  MonthRangePicker,
} from '@/components/ui/month-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 6, 1),
    to: new Date(2026, 11, 31),
  })

  return (
    <MonthRangePicker value={range} onValueChange={setRange}>
      <MonthPickerTrigger className="w-72">
        <MonthPickerValue placeholder="Pick a period" />
      </MonthPickerTrigger>
      <MonthPickerContent>
        <MonthPickerCalendar />
        <MonthPickerPresets>
          <MonthPickerPreset value={{ from: new Date(2026, 9, 1), to: new Date(2026, 11, 31) }}>
            Last 3 months
          </MonthPickerPreset>
          <MonthPickerPreset value={{ from: new Date(2026, 0, 1), to: new Date(2026, 11, 31) }}>
            This year
          </MonthPickerPreset>
          <MonthPickerClear className="ml-auto" />
        </MonthPickerPresets>
      </MonthPickerContent>
    </MonthRangePicker>
  )
}
```

### Your own layout and cells

Put your own parts in MonthPickerCalendar; MonthPickerGrid takes a function that returns the cell of each month.

```tsx
import {
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerCell,
  MonthPickerGrid,
  MonthPickerHeader,
  MonthPickerNext,
  MonthPickerPrevious,
  MonthPickerTitle,
} from '@/components/ui/month-picker'

const BILLS = [286, 241, 263, 198, 204, 231, 342, 358, 276, 219, 247, 305]

export function Example() {
  return (
    <MonthPicker defaultValue={new Date(2026, 11, 1)}>
      <MonthPickerCalendar surface="card" className="w-full max-w-md">
        <MonthPickerHeader>
          <span className="text-base font-semibold">Electricity bills</span>
          <div className="flex items-center">
            <MonthPickerPrevious />
            <MonthPickerTitle />
            <MonthPickerNext />
          </div>
        </MonthPickerHeader>
        <MonthPickerGrid columns={4}>
          {(month) => (
            <MonthPickerCell value={month} className="h-14 gap-0.5">
              {month.toLocaleString('en', { month: 'short' })}
              <span className="text-xs font-normal opacity-70">€{BILLS[month.getMonth()]}</span>
            </MonthPickerCell>
          )}
        </MonthPickerGrid>
      </MonthPickerCalendar>
    </MonthPicker>
  )
}
```

## When to Use & Alternatives

- Bills, budgets, and payslips by month
- Dates that stop at the month, such as a start month or best-before date

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md) | One day |
| [QuarterPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/quarter-picker.md) | Quarters |
| [CreditCardField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/credit-card-field.md) | The expiry date of a credit card |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move to the next cell in that direction |
| `Home / End` | Go to the start or end of the row |
| `PageUp / PageDown` | Go back or forward one page |
| `Enter / Space` | Select |
| `Esc` | Close the popup |

## API Reference

### MonthPicker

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

### MonthRangePicker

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

### MonthPickerTrigger

Also takes the props of [PopoverTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md). Narrowed as `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | Classes of the trigger button |

### MonthPickerValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### MonthPickerContent

No props.

### MonthPickerPresets

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### MonthPickerPreset

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### MonthPickerClear

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### MonthPickerCalendar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth?` | `Date` | — | Date whose page is shown first; the selection or today by default |
| `disabled?` | `Matcher \| Matcher[]` | — | What can't be picked. A cell is off when both its first and last day match |
| `accent?` | `CalendarAccent` | — | Highlight color; the one of the picker by default |
| `surface?` | `CalendarSurface` | `'embedded'` | Appearance: transparent for use inside a popup or card, white card, or light gray |
| `size?` | `CalendarSize` | `'sm'` | Overall size, same steps as Calendar |

### MonthPickerHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### MonthPickerPrevious

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### MonthPickerTitle

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### MonthPickerNext

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### MonthPickerGrid

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns?` | `number` | — | Cells in a row |
| `children?` | `(date: Date) => React.ReactNode` | — | Renders the cell of a date; a cell with its name by default |

### MonthPickerCell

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
| `data-today` | Present on the current month |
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
