# Calendar

> Date calendar supporting single, multiple, and range selection.

- Install: `npx shadcn@latest add @glaze/calendar`
- Import from: `@/components/ui/calendar`
- Exports: `getCalendarVars`, `CALENDAR_SURFACE_CLASS`, `CALENDAR_NAV_BUTTON`, `CalendarDayButton`, `Calendar`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `date-fns`, `react-day-picker`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/calendar.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/calendar-demo.json

## Usage

```tsx
import * as React from 'react'
import { format, startOfToday } from 'date-fns'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'

export function CalendarExample() {
  const today = startOfToday()
  const [date, setDate] = React.useState<Date | undefined>(today)
  const [month, setMonth] = React.useState<Date>(today)

  return (
    <Calendar
      labels={{ labelNav: () => 'Single date · Month navigation' }}
      mode="single"
      selected={date}
      onSelect={setDate}
      month={month}
      onMonthChange={setMonth}
      footer={
        <div className="flex items-center justify-between gap-3">
          <span dir="auto">{date ? format(date, 'EEEE, MMM d, yyyy') : 'None'}</span>
          <Button size="sm" variant="secondary" onClick={() => { setDate(today); setMonth(today) }}>
            Today
          </Button>
        </div>
      }
    />
  )
}
```

## Examples

### Date range

```tsx
import * as React from 'react'
import { addDays, differenceInCalendarDays, format, startOfToday } from 'date-fns'
import { Calendar, type DateRange } from '@/components/ui/calendar'

export function DateRangeExample() {
  const today = startOfToday()
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: addDays(today, 2),
    to: addDays(today, 11),
  })

  const days =
    range?.from && range?.to ? differenceInCalendarDays(range.to, range.from) + 1 : 0

  return (
    <Calendar
      labels={{ labelNav: () => 'Date range · Month navigation' }}
      mode="range"
      numberOfMonths={2}
      accent="accent"
      selected={range}
      onSelect={setRange}
      footer={
        range?.from && range?.to
          ? `${format(range.from, 'yyyy/MM/dd')} → ${format(range.to, 'yyyy/MM/dd')} (${days} days)`
          : 'Select dates'
      }
    />
  )
}
```

### Presets

Control month so choosing a preset jumps to the start of the range.

```tsx
import * as React from 'react'
import { endOfMonth, startOfMonth, startOfToday, subDays } from 'date-fns'
import { Calendar, type DateRange } from '@/components/ui/calendar'

export function PresetsCalendarExample() {
  const today = startOfToday()
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: subDays(today, 6),
    to: today,
  })
  const [month, setMonth] = React.useState(today)

  const applyPreset = (from: Date, to: Date) => {
    setRange({ from, to })
    setMonth(from)
  }

  return (
    <div className="flex rounded-tile bg-glaze-n0 p-4 gap-4">
      <div className="flex flex-col gap-1.5">
        <button onClick={() => applyPreset(subDays(today, 6), today)}>Last 7 days</button>
        <button onClick={() => applyPreset(subDays(today, 29), today)}>Last 30 days</button>
        <button onClick={() => applyPreset(startOfMonth(today), endOfMonth(today))}>This month</button>
      </div>
      <Calendar
        labels={{ labelNav: () => 'Range presets · Month navigation' }}
        surface="embedded"
        accent="accent"
        mode="range"
        numberOfMonths={2}
        month={month}
        onMonthChange={setMonth}
        selected={range}
        onSelect={setRange}
      />
    </div>
  )
}
```

### Multiple dates

```tsx
import * as React from 'react'
import { addDays, format, startOfToday } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'

export function MultipleDatesExample() {
  const today = startOfToday()
  const [dates, setDates] = React.useState<Date[] | undefined>([
    today,
    addDays(today, 2),
    addDays(today, 5),
  ])

  return (
    <Calendar
      labels={{ labelNav: () => 'Multiple dates · Month navigation' }}
      mode="multiple"
      max={5}
      accent="accent"
      selected={dates}
      onSelect={setDates}
      footer={`${dates?.length ?? 0} / 5 selected: ${(dates ?? []).map((d) => format(d, 'MM/dd')).join(', ')}`}
    />
  )
}
```

### Month and year dropdowns

captionLayout="dropdown" turns on dropdowns; startMonth and endMonth limit the range.

```tsx
import * as React from 'react'
import { Calendar } from '@/components/ui/calendar'

export function DropdownCaptionExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(1998, 7, 18))

  return (
    <Calendar
      labels={{ labelNav: () => 'Month and year · Month navigation' }}
      mode="single"
      captionLayout="dropdown"
      accent="accent"
      selected={date}
      onSelect={setDate}
      defaultMonth={date}
      startMonth={new Date(1980, 0)}
      endMonth={new Date(2035, 11)}
    />
  )
}
```

### Date picker

Set surface="embedded" on Calendar and place it in a Popover.

```tsx
import * as React from 'react'
import { format } from 'date-fns'

import { CalendarBlankIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function DatePickerExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="secondary">
            <CalendarBlankIcon size={16} />
            <span dir="auto">{date ? format(date, 'MMM d, yyyy') : 'Pick a date'}</span>
          </Button>
        }
      />
      <PopoverContent align="start" className="w-auto p-3.5">
        <Calendar
          labels={{ labelNav: () => 'Date picker · Month navigation' }}
          surface="embedded"
          size="sm"
          mode="single"
          selected={date}
          onSelect={setDate}
        />
      </PopoverContent>
    </Popover>
  )
}
```

### Disabled dates

disabled accepts dates, ranges, or weekdays; min and max limit the range length.

```tsx
import * as React from 'react'
import { addDays, startOfToday } from 'date-fns'
import { Calendar, type DateRange } from '@/components/ui/calendar'

export function DisabledDatesExample() {
  const today = startOfToday()
  const [range, setRange] = React.useState<DateRange | undefined>()

  return (
    <Calendar
      labels={{ labelNav: () => 'Available dates · Month navigation' }}
      mode="range"
      accent="accent"
      min={2}
      max={7}
      excludeDisabled
      disabled={[
        { before: today },
        { dayOfWeek: [0, 6] },
        addDays(today, 4),
      ]}
      selected={range}
      onSelect={setRange}
    />
  )
}
```

### Colors and sizes

```tsx
import { Calendar } from '@/components/ui/calendar'

export function AccentAndSizeExample() {
  return (
    <Calendar
      labels={{ labelNav: () => 'Calendar theme · Month navigation' }}
      mode="range"
      accent="sky"
      size="lg"
      surface="soft"
    />
  )
}
```

### Week numbers and locales

```tsx
import * as React from 'react'
import { enUS } from 'date-fns/locale'
import { Calendar } from '@/components/ui/calendar'

export function LocaleWeekExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      labels={{ labelNav: () => 'Week numbers and language · Month navigation' }}
      mode="single"
      accent="accent"
      locale={enUS}
      showWeekNumber
      ISOWeek
      selected={date}
      onSelect={setDate}
    />
  )
}
```

### Custom day cells

```tsx
import { Calendar, CalendarDayButton } from '@/components/ui/calendar'

export function PriceCalendarExample() {
  return (
    <Calendar
      labels={{ labelNav: () => 'Daily prices · Month navigation' }}
      mode="range"
      size="lg"
      accent="accent"
      showTodayDot={false}
      components={{
        DayButton: ({ day, modifiers, children, ...props }) => (
          <CalendarDayButton
            day={day}
            modifiers={modifiers}
            showTodayDot={false}
            className="gap-0.5 rounded-inner"
            {...props}
            aria-label={modifiers.outside ? props['aria-label'] : day.date.getDate() + '¥580 · ' + props['aria-label']}
          >
            <span>{children}</span>
            {!modifiers.outside && (
              <span className="font-glaze-mono text-2xs font-medium">¥580</span>
            )}
          </CalendarDayButton>
        ),
      }}
    />
  )
}
```

### Form integration

Call field.handleChange and field.handleBlur after selection to trigger validation.

```tsx
import { differenceInCalendarDays, format, startOfToday } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Calendar, type DateRange } from '@/components/ui/calendar'
import { Form, FormItem, FormLabel, FormMessage, FormSubmit, useForm } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function TripFormExample() {
  const form = useForm({
    defaultValues: { tripRange: undefined as DateRange | undefined },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="tripRange"
        validators={{
          onChange: ({ value }) => {
            if (!value?.from || !value?.to) return 'Select departure and return dates'
            if (differenceInCalendarDays(value.to, value.from) > 14) return 'Trips can’t exceed 15 days'
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>Travel dates</FormLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button type="button" variant="secondary">
                    {field.state.value?.from && field.state.value?.to
                      ? `${format(field.state.value.from, 'yyyy/MM/dd')} → ${format(field.state.value.to, 'yyyy/MM/dd')}`
                      : 'Select travel dates'}
                  </Button>
                }
              />
              <PopoverContent align="start" className="w-auto p-3.5">
                <Calendar
                  labels={{ labelNav: () => 'Travel dates · Month navigation' }}
                  surface="embedded"
                  size="sm"
                  mode="range"
                  disabled={{ before: startOfToday() }}
                  selected={field.state.value}
                  onSelect={(next) => {
                    field.handleChange(next)
                    field.handleBlur()
                  }}
                />
              </PopoverContent>
            </Popover>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>Submit</FormSubmit>
    </Form>
  )
}
```

### Navigation layout and display options

navLayout="around" places the nav buttons beside the caption; showOutsideDays={false} hides adjacent-month days, and weekStartsOn={0} starts weeks on Sunday.

```tsx
import { Calendar } from '@/components/ui/calendar'

export function NavOptionsExample() {
  return (
    <Calendar
      labels={{ labelNav: () => 'Navigation layout · Month navigation' }}
      mode="single"
      accent="accent"
      navLayout="around"
      showOutsideDays={false}
      weekStartsOn={0}
    />
  )
}
```

## When to Use & Alternatives

- Always-visible month grid for booking pages, schedule panels, or sidebars

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md) | Form input that opens the calendar on demand |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus by one day |
| `↑ / ↓` | Move focus by one week |
| `PageUp / PageDown` | Go to the previous or next month |

## API Reference

### getCalendarVars

No props.

### CALENDAR_SURFACE_CLASS

No props.

### CALENDAR_NAV_BUTTON

No props.

### CalendarDayButton

Also takes the props of [React DayPicker DayButtonProps](https://daypicker.dev/api/interfaces/PropsBase).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ref?` | `React.Ref<HTMLButtonElement>` | — | Ref to the day button element |
| `showTodayDot?` | `boolean` | `true` | Whether to show a dot under today when it isn't selected |

### Calendar

Also takes the props of [React DayPicker DayPickerProps](https://daypicker.dev/api/interfaces/PropsBase).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accent?` | `CalendarAccent` | `'ink'` | Highlight color for selected dates and ranges: ink by default, or one of the 9 hues |
| `surface?` | `CalendarSurface` | `'card'` | Appearance: card (white card), soft (light gray background), embedded (transparent, no padding, for use inside Popover / Tile) |
| `size?` | `CalendarSize` | `'md'` | Day cell density: sm (32px) | md (36px) | lg (42px) |
| `showTodayDot?` | `boolean` | `true` | Whether to show a dot under today's number (only when today isn't selected) |

### Types

- `CalendarAccent` = `'ink' \| Hue`
- `CalendarSurface` = `'card' \| 'soft' \| 'embedded'`
- `CalendarSize` = `'sm' \| 'md' \| 'lg'`
- `CalendarProps` = `DayPickerProps & CalendarStyleProps`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-accent` | Accent color theme (accent | ink | sky | mint | peach | lilac | rose | lemon | aqua | periwinkle | coral) |
| `data-surface` | Outer surface style (card | soft | embedded) |
| `data-size` | Day cell size density (sm | md | lg) |
| `data-selected-single` | Present on selected day buttons in single or multiple mode |
| `data-range-start` | Present on the start date button of a selected range |
| `data-range-middle` | Present on intermediate date buttons within a selected range |
| `data-range-end` | Present on the end date button of a selected range |
| `data-today` | Present on today’s date button |
| `data-outside` | Present on leading or trailing days outside the current month |
| `data-disabled` | Present on unselectable disabled dates |

### CSS Variables

- `--cal-cell`
- `--cal-accent`
- `--cal-accent-ink`
- `--cal-range-bg`
- `--cal-range-ink`
- `--cal-today-bg`
- `--cal-today-ink`
- `--cal-today-dot`
