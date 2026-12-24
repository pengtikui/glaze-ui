# MonthPicker

> Picks a month or a range of months.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/month-picker
```

- **Registry JSON**: `/r/month-picker.json`
- **Import Path**: `@/components/ui/month-picker`
- **Exports**: `MonthPicker`, `MonthRangePicker`, `MonthPickerTrigger`, `MonthPickerValue`, `MonthPickerContent`, `MonthPickerPresets`, `MonthPickerPreset`, `MonthPickerClear`, `MonthPickerCalendar`, `MonthPickerHeader`, `MonthPickerPrevious`, `MonthPickerTitle`, `MonthPickerNext`, `MonthPickerGrid`, `MonthPickerCell`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `date-fns`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-grid`, `@glaze/date-picker-root`

## When to Use & Alternatives

- Bills, budgets, and payslips by month
- Dates that stop at the month, such as a start month or best-before date

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](/llms/components/date-picker.md) | One day |
| [QuarterPicker](/llms/components/quarter-picker.md) | Quarters |
| [CreditCardField](/llms/components/credit-card-field.md) | The expiry date of a credit card |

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

### MonthRangePicker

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

### MonthPickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | — |

### MonthPickerValue

Extends: `Omit<React.ComponentProps<'span'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### MonthPickerContent

Inherits standard Base UI / HTML element props.

### MonthPickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### MonthPickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### MonthPickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### MonthPickerCalendar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth?` | `Date` | — | Date whose page is shown first; the selection or today by default |
| `disabled?` | `Matcher \| Matcher[]` | — | What can't be picked. A cell is off when both its first and last day match |
| `accent?` | `CalendarAccent` | — | Highlight color; the one of the picker by default |
| `surface?` | `CalendarSurface` | `'embedded'` | Appearance: transparent for use inside a popup or card, white card, or light gray |
| `size?` | `CalendarSize` | `'sm'` | Overall size, same steps as Calendar |

### MonthPickerHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### MonthPickerPrevious

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### MonthPickerTitle

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### MonthPickerNext

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### MonthPickerGrid

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns?` | `number` | — | Cells in a row |
| `children?` | `(date: Date) => React.ReactNode` | — | Renders the cell of a date; a cell with its name by default |

### MonthPickerCell

Extends: `Omit<React.ComponentProps<typeof Button>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` | — | Date handed over by the grid |

### Data Attributes (Base UI State)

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

## Source Code

```tsx
import { addMonths, endOfMonth, format, startOfMonth, startOfYear } from 'date-fns'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'

const MONTH: DateUnit = {
  slot: 'month-picker',
  start: (date) => startOfMonth(date),
  end: (date) => endOfMonth(date),
  format: (date, locale) =>
    format(date, isChineseLocale(locale) ? 'yyyy 年 M 月' : 'MMM yyyy', { locale }),
  serialize: (date) => format(date, 'yyyy-MM'),
  placeholder: '选择月份',
  rangePlaceholder: '选择起止月份',
  grid: {
    count: 12,
    columns: 3,
    years: 1,
    pageStart: startOfYear,
    add: addMonths,
    label: (date, locale) => format(date, 'LLL', { locale }),
  },
}

export interface MonthPickerProps extends DatePickerRootProps {}

/**
 * Picks a month. Renders no DOM itself: put MonthPickerCalendar in MonthPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function MonthPicker(props: MonthPickerProps) {
  return <DatePickerRoot unit={MONTH} {...props} />
}

export interface MonthRangePickerProps extends DateRangePickerRootProps {}

/** Picks the first and last month of a period with the same parts as MonthPicker. */
export function MonthRangePicker(props: MonthRangePickerProps) {
  return <DateRangePickerRoot unit={MONTH} {...props} />
}

export {
  DatePickerTrigger as MonthPickerTrigger,
  DatePickerValue as MonthPickerValue,
  DatePickerContent as MonthPickerContent,
  DatePickerPresets as MonthPickerPresets,
  DatePickerPreset as MonthPickerPreset,
  DatePickerClear as MonthPickerClear,
} from '@/components/ui/date-picker'

export {
  DateGridCalendar as MonthPickerCalendar,
  DateGridHeader as MonthPickerHeader,
  DateGridPrevious as MonthPickerPrevious,
  DateGridTitle as MonthPickerTitle,
  DateGridNext as MonthPickerNext,
  DateGrid as MonthPickerGrid,
  DateGridCell as MonthPickerCell,
} from '@/lib/date-picker-grid'

export type { DateRange } from '@/components/ui/calendar'
```
