# QuarterPicker

> Picks a quarter or a range of quarters.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/quarter-picker
```

- **Registry JSON**: `/r/quarter-picker.json`
- **Import Path**: `@/components/ui/quarter-picker`
- **Exports**: `QuarterPicker`, `QuarterRangePicker`, `QuarterPickerTrigger`, `QuarterPickerValue`, `QuarterPickerContent`, `QuarterPickerPresets`, `QuarterPickerPreset`, `QuarterPickerClear`, `QuarterPickerCalendar`, `QuarterPickerHeader`, `QuarterPickerPrevious`, `QuarterPickerTitle`, `QuarterPickerNext`, `QuarterPickerGrid`, `QuarterPickerCell`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `date-fns`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/date-picker`, `@glaze/date-picker-grid`, `@glaze/date-picker-root`

## When to Use & Alternatives

- Financial reports and OKRs by quarter

| Alternative | When to Choose It Instead |
| --- | --- |
| [MonthPicker](/llms/components/month-picker.md) | Whole months |
| [YearPicker](/llms/components/year-picker.md) | Years |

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

### QuarterRangePicker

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

### QuarterPickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `DatePickerSize` | `'md'` | Height: sm 36px, md 40px |
| `className?` | `string` | — | — |

### QuarterPickerValue

Extends: `Omit<React.ComponentProps<'span'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `React.ReactNode` | — | Text shown while nothing is selected |
| `children?` | `React.ReactNode \| ((value: any) => React.ReactNode)` | — | Replaces the text. A function gets the date or range, `null` when empty |

### QuarterPickerContent

Inherits standard Base UI / HTML element props.

### QuarterPickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### QuarterPickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | Date to select, or a range inside a range picker |
| `closeOnClick?` | `boolean` | `true` | Closes the popup on click |

### QuarterPickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### QuarterPickerCalendar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultMonth?` | `Date` | — | Date whose page is shown first; the selection or today by default |
| `disabled?` | `Matcher \| Matcher[]` | — | What can't be picked. A cell is off when both its first and last day match |
| `accent?` | `CalendarAccent` | — | Highlight color; the one of the picker by default |
| `surface?` | `CalendarSurface` | `'embedded'` | Appearance: transparent for use inside a popup or card, white card, or light gray |
| `size?` | `CalendarSize` | `'sm'` | Overall size, same steps as Calendar |

### QuarterPickerHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### QuarterPickerPrevious

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### QuarterPickerTitle

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### QuarterPickerNext

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### QuarterPickerGrid

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns?` | `number` | — | Cells in a row |
| `children?` | `(date: Date) => React.ReactNode` | — | Renders the cell of a date; a cell with its name by default |

### QuarterPickerCell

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

## Source Code

```tsx
import { addQuarters, endOfQuarter, format, startOfQuarter, startOfYear } from 'date-fns'
import {
  DatePickerRoot,
  DateRangePickerRoot,
  isChineseLocale,
  type DatePickerRootProps,
  type DateRangePickerRootProps,
  type DateUnit,
} from '@/lib/date-picker-root'

const QUARTER: DateUnit = {
  slot: 'quarter-picker',
  start: (date) => startOfQuarter(date),
  end: (date) => endOfQuarter(date),
  format: (date, locale) =>
    format(date, isChineseLocale(locale) ? 'yyyy 年QQQQ' : 'QQQ yyyy', { locale }),
  serialize: (date) => format(date, 'yyyy-QQQ'),
  placeholder: '选择季度',
  rangePlaceholder: '选择起止季度',
  grid: {
    count: 4,
    columns: 2,
    years: 1,
    pageStart: startOfYear,
    add: addQuarters,
    label(date, locale) {
      const chinese = isChineseLocale(locale)
      const last = endOfQuarter(date)
      return (
        <span className="flex flex-col items-center gap-0.5 py-2">
          {format(date, chinese ? 'QQQQ' : 'QQQ', { locale })}
          <span className="text-xs font-normal opacity-70">
            {chinese
              ? `${date.getMonth() + 1} – ${last.getMonth() + 1} 月`
              : `${format(date, 'LLL', { locale })} – ${format(last, 'LLL', { locale })}`}
          </span>
        </span>
      )
    },
  },
}

export interface QuarterPickerProps extends DatePickerRootProps {}

/**
 * Picks a quarter. Renders no DOM itself: put QuarterPickerCalendar in QuarterPickerContent to open it from a trigger,
 * or straight inside to keep it on the page.
 */
export function QuarterPicker(props: QuarterPickerProps) {
  return <DatePickerRoot unit={QUARTER} {...props} />
}

export interface QuarterRangePickerProps extends DateRangePickerRootProps {}

/** Picks the first and last quarter of a period with the same parts as QuarterPicker. */
export function QuarterRangePicker(props: QuarterRangePickerProps) {
  return <DateRangePickerRoot unit={QUARTER} {...props} />
}

export {
  DatePickerTrigger as QuarterPickerTrigger,
  DatePickerValue as QuarterPickerValue,
  DatePickerContent as QuarterPickerContent,
  DatePickerPresets as QuarterPickerPresets,
  DatePickerPreset as QuarterPickerPreset,
  DatePickerClear as QuarterPickerClear,
} from '@/components/ui/date-picker'

export {
  DateGridCalendar as QuarterPickerCalendar,
  DateGridHeader as QuarterPickerHeader,
  DateGridPrevious as QuarterPickerPrevious,
  DateGridTitle as QuarterPickerTitle,
  DateGridNext as QuarterPickerNext,
  DateGrid as QuarterPickerGrid,
  DateGridCell as QuarterPickerCell,
} from '@/lib/date-picker-grid'

export type { DateRange } from '@/components/ui/calendar'
```
