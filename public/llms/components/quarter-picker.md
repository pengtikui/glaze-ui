# QuarterPicker

> Picks a quarter or a range of quarters.

- Install: `npx shadcn@latest add @glaze/quarter-picker`
- Import from: `@/components/ui/quarter-picker`
- Exports: `QuarterPicker`, `QuarterRangePicker`, `QuarterPickerTrigger`, `QuarterPickerValue`, `QuarterPickerContent`, `QuarterPickerPresets`, `QuarterPickerPreset`, `QuarterPickerClear`, `QuarterPickerCalendar`, `QuarterPickerHeader`, `QuarterPickerPrevious`, `QuarterPickerTitle`, `QuarterPickerNext`, `QuarterPickerGrid`, `QuarterPickerCell`
- Built on: `@base-ui/react/popover` ([Base UI docs](https://base-ui.com/react/components/popover.md))
- npm dependencies: `date-fns`
- Registry dependencies: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-grid`, `@glaze/date-picker-root`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quarter-picker.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quarter-picker-demo.json

## Usage

```tsx
import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
} from '@/components/ui/quarter-picker'

export function Example() {
  return (
    <QuarterPicker defaultValue={new Date(2026, 9, 1)}>
      <QuarterPickerTrigger className="w-52" />
      <QuarterPickerContent>
        <QuarterPickerCalendar />
      </QuarterPickerContent>
    </QuarterPicker>
  )
}
```

## Examples

### A range of quarters

Click twice in QuarterRangePicker for the start and end.

```tsx
import * as React from 'react'
import { type DateRange, QuarterPickerCalendar, QuarterRangePicker } from '@/components/ui/quarter-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 3, 1),
    to: new Date(2026, 8, 30),
  })

  return (
    <QuarterRangePicker value={range} onValueChange={setRange} accent="aqua">
      <QuarterPickerCalendar surface="card" size="md" />
    </QuarterRangePicker>
  )
}
```

## When to Use & Alternatives

- Financial reports and OKRs by quarter

| Alternative | When to Choose It Instead |
| --- | --- |
| [MonthPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/month-picker.md) | Whole months |
| [YearPicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/year-picker.md) | Years |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move to the next cell in that direction |
| `Home / End` | Go to the start or end of the row |
| `PageUp / PageDown` | Go back or forward one page |
| `Enter / Space` | Select |
| `Esc` | Close the popup |

## API Reference

### QuarterPicker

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

### QuarterRangePicker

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

### QuarterPickerTrigger

Also takes the props of [PopoverTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md). Narrowed as `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | Classes of the trigger button |

### QuarterPickerValue

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### QuarterPickerContent

No props.

### QuarterPickerPresets

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### QuarterPickerPreset

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### QuarterPickerClear

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### QuarterPickerCalendar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth?` | `Date` | — | Date whose page is shown first; the selection or today by default |
| `disabled?` | `Matcher \| Matcher[]` | — | What can't be picked. A cell is off when both its first and last day match |
| `accent?` | `CalendarAccent` | — | Highlight color; the one of the picker by default |
| `surface?` | `CalendarSurface` | `'embedded'` | Appearance: transparent for use inside a popup or card, white card, or light gray |
| `size?` | `CalendarSize` | `'sm'` | Overall size, same steps as Calendar |

### QuarterPickerHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### QuarterPickerPrevious

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### QuarterPickerTitle

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### QuarterPickerNext

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md).

### QuarterPickerGrid

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns?` | `number` | — | Cells in a row |
| `children?` | `(date: Date) => React.ReactNode` | — | Renders the cell of a date; a cell with its name by default |

### QuarterPickerCell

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
| `data-today` | Present on the current quarter |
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
