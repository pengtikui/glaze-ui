# YearPicker

> Picks a year or a range of years.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/year-picker
```

- **Registry JSON**: `/r/year-picker.json`
- **Import Path**: `@/components/ui/year-picker`
- **Exports**: `YearPicker`, `YearRangePicker`, `YearPickerTrigger`, `YearPickerValue`, `YearPickerContent`, `YearPickerPresets`, `YearPickerPreset`, `YearPickerClear`, `YearPickerCalendar`, `YearPickerHeader`, `YearPickerPrevious`, `YearPickerTitle`, `YearPickerNext`, `YearPickerGrid`, `YearPickerCell`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `date-fns`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-grid`, `@glaze/date-picker-root`

## When to Use & Alternatives

- Annual reports and yearly goals
- Fields that take only a year, such as graduation or manufacture

| Alternative | When to Choose It Instead |
| --- | --- |
| [QuarterPicker](/llms/components/quarter-picker.md) | Quarters |
| [NumberField](/llms/components/number-field.md) | The span of years is so wide that typing is faster |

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

### YearRangePicker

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

### YearPickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | — |

### YearPickerValue

Extends: `Omit<React.ComponentProps<'span'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### YearPickerContent

Inherits standard Base UI / HTML element props.

### YearPickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### YearPickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### YearPickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### YearPickerCalendar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth?` | `Date` | — | Date whose page is shown first; the selection or today by default |
| `disabled?` | `Matcher \| Matcher[]` | — | What can't be picked. A cell is off when both its first and last day match |
| `accent?` | `CalendarAccent` | — | Highlight color; the one of the picker by default |
| `surface?` | `CalendarSurface` | `'embedded'` | Appearance: transparent for use inside a popup or card, white card, or light gray |
| `size?` | `CalendarSize` | `'sm'` | Overall size, same steps as Calendar |

### YearPickerHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### YearPickerPrevious

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### YearPickerTitle

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### YearPickerNext

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### YearPickerGrid

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns?` | `number` | — | Cells in a row |
| `children?` | `(date: Date) => React.ReactNode` | — | Renders the cell of a date; a cell with its name by default |

### YearPickerCell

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

## Source Code

```tsx
import { endOfYear, format, startOfYear } from 'date-fns'
import { YEAR_GRID } from '@/lib/date-picker-grid'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'

const YEAR: DateUnit = {
  slot: 'year-picker',
  start: (date) => startOfYear(date),
  end: (date) => endOfYear(date),
  format: (date, locale) => format(date, isChineseLocale(locale) ? 'yyyy 年' : 'yyyy', { locale }),
  serialize: (date) => format(date, 'yyyy'),
  placeholder: '选择年份',
  rangePlaceholder: '选择起止年份',
  grid: YEAR_GRID,
}

export interface YearPickerProps extends DatePickerRootProps {}

/**
 * Picks a year. Renders no DOM itself: put YearPickerCalendar in YearPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function YearPicker(props: YearPickerProps) {
  return <DatePickerRoot unit={YEAR} {...props} />
}

export interface YearRangePickerProps extends DateRangePickerRootProps {}

/** Picks the first and last year of a period with the same parts as YearPicker. */
export function YearRangePicker(props: YearRangePickerProps) {
  return <DateRangePickerRoot unit={YEAR} {...props} />
}

export {
  DatePickerTrigger as YearPickerTrigger,
  DatePickerValue as YearPickerValue,
  DatePickerContent as YearPickerContent,
  DatePickerPresets as YearPickerPresets,
  DatePickerPreset as YearPickerPreset,
  DatePickerClear as YearPickerClear,
} from '@/components/ui/date-picker'

export {
  DateGridCalendar as YearPickerCalendar,
  DateGridHeader as YearPickerHeader,
  DateGridPrevious as YearPickerPrevious,
  DateGridPageTitle as YearPickerTitle,
  DateGridNext as YearPickerNext,
  DateGrid as YearPickerGrid,
  DateGridCell as YearPickerCell,
} from '@/lib/date-picker-grid'

export type { DateRange } from '@/components/ui/calendar'
```
