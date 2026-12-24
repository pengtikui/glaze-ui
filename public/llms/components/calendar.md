# Calendar

> Date calendar supporting single, multiple, and range selection.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/calendar
```

- **Registry JSON**: `/r/calendar.json`
- **Import Path**: `@/components/ui/calendar`
- **Exports**: `getCalendarVars`, `CALENDAR_SURFACE_CLASS`, `CALENDAR_NAV_BUTTON`, `CalendarDayButton`, `Calendar`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `date-fns`, `react-day-picker`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Always-visible month grid for booking pages, schedule panels, or sidebars

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](/llms/components/date-picker.md) | Form input that opens the calendar on demand |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move focus by one day |
| `↑ / ↓` | Move focus by one week |
| `PageUp / PageDown` | Go to the previous or next month |

## API Reference

### getCalendarVars

Inherits standard Base UI / HTML element props.

### CALENDAR_SURFACE_CLASS

Inherits standard Base UI / HTML element props.

### CALENDAR_NAV_BUTTON

Inherits standard Base UI / HTML element props.

### CalendarDayButton

Extends: `DayButtonProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ref?` | `React.Ref<HTMLButtonElement>` | — | — |
| `showTodayDot?` | `boolean` | `true` | Whether to show a dot under today when it isn't selected |

### Calendar

Extends: `DayPickerProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accent?` | `CalendarAccent` | `'ink'` | Highlight color for selected dates and ranges: ink by default, or one of the 9 hues |
| `surface?` | `CalendarSurface` | `'card'` | Appearance: card (white card), soft (light gray background), embedded (transparent, no padding, for use inside Popover / Tile) |
| `size?` | `CalendarSize` | `'md'` | Day cell density: sm (32px) | md (36px) | lg (42px) |
| `showTodayDot?` | `boolean` | `true` | Whether to show a dot under today's number (only when today isn't selected) |

### Data Attributes (Base UI State)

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

## Source Code

```tsx
import * as React from 'react'
import { format, type Locale } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import {
  DayPicker,
  type DateRange,
  type DayButtonProps,
  type ClassNames,
  type DayPickerProps,
  type Matcher,
} from 'react-day-picker'
import { CaretDown, CaretLeft, CaretRight, CaretUp } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useMergedRefs } from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type CalendarAccent = 'ink' | Hue
export type CalendarSurface = 'card' | 'soft' | 'embedded'
export type CalendarSize = 'sm' | 'md' | 'lg'

export interface CalendarStyleProps {
  /** Highlight color for selected dates and ranges: ink by default, or one of the 9 hues */
  accent?: CalendarAccent
  /** Appearance: card (white card), soft (light gray background), embedded (transparent, no padding, for use inside Popover / Tile) */
  surface?: CalendarSurface
  /** Day cell density: sm (32px) | md (36px) | lg (42px) */
  size?: CalendarSize
  /** Whether to show a dot under today's number (only when today isn't selected) */
  showTodayDot?: boolean
}

export type CalendarProps = DayPickerProps & CalendarStyleProps

const CELL_SIZE_MAP: Record<CalendarSize, string> = {
  sm: '32px',
  md: '36px',
  lg: '42px',
}

function resolveCalendarPalette(accent: CalendarAccent) {
  if (accent === 'ink') {
    return {
      accent: 'var(--glaze-inverse)',
      accentInk: 'var(--glaze-on-inverse)',
      rangeBg: HUE_PALETTES.accent[100],
      rangeInk: HUE_PALETTES.accent[900],
      todayBg: HUE_PALETTES.accent[50],
      todayInk: HUE_PALETTES.accent[700],
      todayDot: HUE_PALETTES.accent[500],
    }
  }
  const palette = HUE_PALETTES[accent]
  return {
    accent: palette[700],
    accentInk: 'var(--glaze-on-inverse)',
    rangeBg: palette[100],
    rangeInk: palette[900],
    todayBg: palette[50],
    todayInk: palette[700],
    todayDot: palette[500],
  }
}

/** CSS variables with the cell size and colors, shared by the calendars. */
export function getCalendarVars(accent: CalendarAccent, size: CalendarSize) {
  const colors = resolveCalendarPalette(accent)
  return {
    '--cal-cell': CELL_SIZE_MAP[size],
    '--cal-accent': colors.accent,
    '--cal-accent-ink': colors.accentInk,
    '--cal-range-bg': colors.rangeBg,
    '--cal-range-ink': colors.rangeInk,
    '--cal-today-bg': colors.todayBg,
    '--cal-today-ink': colors.todayInk,
    '--cal-today-dot': colors.todayDot,
  } as React.CSSProperties
}

/** Background and padding around the grid, shared by the calendars. */
export const CALENDAR_SURFACE_CLASS: Record<CalendarSurface, string> = {
  card: 'rounded-tile bg-glaze-n0 p-5',
  soft: 'rounded-inner bg-glaze-n25 p-4',
  embedded: 'bg-transparent p-1',
}

/** Round previous / next buttons, shared by the calendars. */
export const CALENDAR_NAV_BUTTON = cn(
  'pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-glaze-n25 text-glaze-n900',
  'hover:bg-glaze-n150 glaze-focus',
  'disabled:pointer-events-none disabled:opacity-35 aria-disabled:pointer-events-none aria-disabled:opacity-35',
  PRESS_CLASS,
)

export interface CalendarDayButtonProps extends DayButtonProps {
  ref?: React.Ref<HTMLButtonElement>
  /** Whether to show a dot under today when it isn't selected */
  showTodayDot?: boolean
}

/**
 * Calendar day button with the standard data-* state attributes, for customizing cell content.
 */
export function CalendarDayButton({
  className,
  day,
  modifiers,
  children,
  showTodayDot = true,
  ref: refProp,
  ...props
}: CalendarDayButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null)
  const mergedRef = useMergedRefs(ref, refProp)

  React.useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus({ preventScroll: true })
    }
  }, [modifiers.focused])

  const isSelectedSingle = Boolean(
    modifiers.selected &&
      !modifiers.range_start &&
      !modifiers.range_end &&
      !modifiers.range_middle,
  )
  const isRangeStart = Boolean(modifiers.range_start)
  const isRangeEnd = Boolean(modifiers.range_end)
  const isRangeMiddle = Boolean(modifiers.range_middle)
  const isToday = Boolean(modifiers.today)
  const isSelected = isSelectedSingle || isRangeStart || isRangeEnd

  return (
    <button
      ref={mergedRef}
      type="button"
      data-slot="calendar-day-button"
      data-day={format(day.date, 'yyyy-MM-dd')}
      data-selected-single={isSelectedSingle || undefined}
      data-range-start={isRangeStart || undefined}
      data-range-end={isRangeEnd || undefined}
      data-range-middle={isRangeMiddle || undefined}
      data-today={isToday || undefined}
      data-outside={modifiers.outside || undefined}
      data-disabled={modifiers.disabled || undefined}
      className={cn(
        'relative inline-flex h-[var(--cal-cell)] w-[var(--cal-cell)] cursor-pointer flex-col items-center justify-center rounded-full border-0 bg-transparent p-0 font-sans text-sm leading-none font-medium tabular-nums text-glaze-n900 select-none outline-none',
        'transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'hover:bg-glaze-n50 active:scale-[0.97] glaze-focus',
        'data-[outside=true]:text-glaze-n500/65 data-[outside=true]:hover:bg-glaze-n25',
        'data-[today=true]:bg-[var(--cal-today-bg)] data-[today=true]:font-bold data-[today=true]:text-[var(--cal-today-ink)]',
        'data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-transparent data-[range-middle=true]:font-semibold data-[range-middle=true]:text-[var(--cal-range-ink)] data-[range-middle=true]:hover:bg-glaze-n900/4 dark:data-[range-middle=true]:hover:bg-glaze-n900/6',
        'data-[selected-single=true]:bg-[var(--cal-accent)] data-[selected-single=true]:font-bold data-[selected-single=true]:text-[var(--cal-accent-ink)] data-[selected-single=true]:hover:bg-[var(--cal-accent)]',
        'data-[range-start=true]:bg-[var(--cal-accent)] data-[range-start=true]:font-bold data-[range-start=true]:text-[var(--cal-accent-ink)] data-[range-start=true]:hover:bg-[var(--cal-accent)]',
        'data-[range-end=true]:bg-[var(--cal-accent)] data-[range-end=true]:font-bold data-[range-end=true]:text-[var(--cal-accent-ink)] data-[range-end=true]:hover:bg-[var(--cal-accent)]',
        'disabled:pointer-events-none disabled:cursor-default disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {showTodayDot && isToday && !isSelected && (
        <span
          data-slot="calendar-today-dot"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 h-1 w-1 rounded-full"
          style={{ backgroundColor: 'var(--cal-today-dot)' }}
        />
      )}
    </button>
  )
}

/**
 * Calendar based on react-day-picker v10 and date-fns v4; Chinese locale and Monday as first day of week by default.
 * `className` goes on the outer element; `classNames` merges with default styles by part name, `components` replaces parts.
 */
export function Calendar({
  accent = 'ink',
  surface = 'card',
  size = 'md',
  showTodayDot = true,
  showOutsideDays = true,
  captionLayout = 'label',
  locale = zhCN,
  weekStartsOn = 1,
  className,
  classNames,
  components,
  formatters,
  labels,
  style,
  navLayout,
  ...props
}: CalendarProps) {
  const isChinese = !locale?.code || locale.code.toLowerCase().startsWith('zh')
  const isDropdownCaption = captionLayout !== 'label'
  const dateFnsLocale = (locale && 'localize' in locale && locale.localize ? locale : zhCN) as Locale

  const mergedFormatters = React.useMemo(
    () => ({
      formatCaption: (month: Date) =>
        isChinese
          ? format(month, 'yyyy 年 M 月', { locale: dateFnsLocale })
          : format(month, 'MMMM yyyy', { locale: dateFnsLocale }),
      formatMonthDropdown: (month: Date) =>
        isChinese
          ? format(month, 'M 月', { locale: dateFnsLocale })
          : format(month, 'MMM', { locale: dateFnsLocale }),
      formatYearDropdown: (year: Date) =>
        isChinese
          ? format(year, 'yyyy 年', { locale: dateFnsLocale })
          : format(year, 'yyyy', { locale: dateFnsLocale }),
      formatWeekdayName: (weekday: Date) =>
        isChinese
          ? format(weekday, 'cccccc', { locale: dateFnsLocale })
          : format(weekday, 'EEEEEE', { locale: dateFnsLocale }),
      ...formatters,
    }),
    [dateFnsLocale, formatters, isChinese],
  )

  const mergedLabels = React.useMemo(
    () =>
      isChinese
        ? {
            labelPrevious: () => '上个月',
            labelNext: () => '下个月',
            labelMonthDropdown: () => '选择月份',
            labelYearDropdown: () => '选择年份',
            ...labels,
          }
        : labels,
    [isChinese, labels],
  )

  const cssVars = { ...getCalendarVars(accent, size), ...style }

  const defaultClassNames: Partial<ClassNames> = {
    root: 'relative',
    months: 'relative flex flex-col gap-5 sm:flex-row sm:gap-6',
    month: cn('flex flex-col gap-3', navLayout && 'relative'),
    nav: 'pointer-events-none absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-between',
    button_previous: cn(
      CALENDAR_NAV_BUTTON,
      navLayout === 'around' && 'absolute top-0.5 left-0 z-10',
    ),
    button_next: cn(
      CALENDAR_NAV_BUTTON,
      navLayout === 'around' && 'absolute top-0.5 right-0 z-10',
    ),
    month_caption: 'flex h-9 items-center justify-center px-10',
    caption_label: cn(
      'inline-flex items-center gap-1 select-none',
      isDropdownCaption
        ? 'h-8 rounded-full bg-glaze-n25 px-3 text-sm font-semibold text-glaze-n900 transition-colors group-hover/dropdown:bg-glaze-n150'
        : 'font-glaze-display text-base font-semibold text-glaze-n900',
    ),
    dropdowns: 'inline-flex items-center gap-1.5',
    dropdown_root:
      'group/dropdown relative inline-flex items-center rounded-full focus-within:ring-2 focus-within:ring-glaze-accent-500 focus-within:ring-offset-1',
    dropdown: 'absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0',
    months_dropdown: '',
    years_dropdown: '',
    month_grid: 'w-full border-collapse',
    weekdays: 'flex',
    weekday:
      'flex h-8 w-[var(--cal-cell)] items-center justify-center text-xs font-medium text-glaze-n600 select-none',
    weeks: 'mt-1 flex flex-col gap-1',
    week: 'flex w-full items-center',
    week_number_header:
      'flex h-8 w-[var(--cal-cell)] items-center justify-center text-xs font-medium text-glaze-n600 select-none',
    week_number:
      'flex h-[var(--cal-cell)] w-[var(--cal-cell)] items-center justify-center font-glaze-mono text-xs font-medium text-glaze-n600 select-none',
    day: 'relative flex h-[var(--cal-cell)] w-[var(--cal-cell)] items-center justify-center p-0 text-center',
    day_button: '',
    selected: '',
    today: '',
    outside: '',
    disabled: 'pointer-events-none opacity-35',
    hidden: 'invisible',
    range_start: 'glaze-cal-range-start rounded-l-full bg-[var(--cal-range-bg)]',
    range_middle: 'bg-[var(--cal-range-bg)]',
    range_end:
      'glaze-cal-range-end rounded-r-full bg-[var(--cal-range-bg)] [&.glaze-cal-range-start]:bg-transparent',
    footer: 'mt-3 border-t border-glaze-n150 pt-3 text-xs text-glaze-n700',
  }
  const mergedClassNames: Partial<ClassNames> = { ...defaultClassNames }
  if (classNames) {
    for (const key of Object.keys(classNames) as (keyof ClassNames)[]) {
      mergedClassNames[key] = cn(defaultClassNames[key], classNames[key])
    }
  }

  return (
    <DayPicker
      data-slot="calendar"
      data-accent={accent}
      data-surface={surface}
      data-size={size}
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      navLayout={navLayout}
      locale={locale}
      weekStartsOn={weekStartsOn}
      formatters={mergedFormatters}
      labels={mergedLabels}
      style={cssVars}
      className={cn(
        'w-fit text-glaze-n900 select-none',
        CALENDAR_SURFACE_CLASS[surface],
        className,
      )}
      classNames={mergedClassNames}
      components={{
        Chevron: ({ orientation, className: iconClassName }) => {
          if (orientation === 'left') {
            return <CaretLeft size={15} weight="bold" className={iconClassName} />
          }
          if (orientation === 'right') {
            return <CaretRight size={15} weight="bold" className={iconClassName} />
          }
          if (orientation === 'up') {
            return <CaretUp size={14} weight="bold" className={iconClassName} />
          }
          return (
            <CaretDown
              size={14}
              weight="bold"
              className={cn('text-glaze-n700', iconClassName)}
            />
          )
        },
        DayButton: (dayButtonProps) => (
          <CalendarDayButton showTodayDot={showTodayDot} {...dayButtonProps} />
        ),
        ...components,
      }}
      {...props}
    />
  )
}

export type { DateRange, DayButtonProps, Matcher }
```
