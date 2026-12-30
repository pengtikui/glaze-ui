import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Button } from '@base-ui/react/button'
import { addYears, endOfYear, format, isSameDay, startOfDay, startOfYear } from 'date-fns'
import { dateMatchModifiers } from 'react-day-picker'
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  CALENDAR_NAV_BUTTON,
  CALENDAR_SURFACE_CLASS,
  getCalendarVars,
  type CalendarAccent,
  type CalendarSize,
  type CalendarSurface,
  type Matcher,
} from '@/components/ui/calendar'
import { isChineseLocale, useDatePicker, type DateGridLayout } from '@/lib/date-picker-root'

const YEARS_PER_PAGE = 12

/** Pages of twelve years: YearPicker, and choosing a year in the other pickers. */
export const YEAR_GRID: DateGridLayout = {
  count: YEARS_PER_PAGE,
  columns: 3,
  years: YEARS_PER_PAGE,
  pageStart(date) {
    const first = startOfYear(date)
    first.setFullYear(Math.floor(date.getFullYear() / YEARS_PER_PAGE) * YEARS_PER_PAGE)
    return first
  },
  add: addYears,
  label: (date) => date.getFullYear(),
}

interface DateGridContextValue {
  /** Layout on screen: years while a year is being chosen */
  layout: DateGridLayout
  /** First day of every cell on the page */
  page: Date[]
  /** Cell that Tab lands on; its page is the one on screen */
  active: Date
  setActive: (date: Date) => void
  /** Set before `setActive` to move the focus along */
  movesFocus: React.RefObject<boolean>
  choosingYear: boolean
  setChoosingYear: (choosing: boolean) => void
  isDisabled: (start: Date) => boolean
  title: string
  titleId: string
}

const DateGridContext = React.createContext<DateGridContextValue | null>(null)

function useDateGrid() {
  const context = React.useContext(DateGridContext)
  if (!context) throw new Error('Calendar parts must be used inside their calendar, such as <MonthPickerCalendar>.')
  return context
}

export interface DateGridCalendarProps extends React.ComponentProps<'div'> {
  /** Date whose page is shown first; the selection or today by default */
  defaultMonth?: Date
  /** What can't be picked. A cell is off when both its first and last day match */
  disabled?: Matcher | Matcher[]
  /** Highlight color; the one of the picker by default */
  accent?: CalendarAccent
  /** Appearance: transparent for use inside a popup or card, white card, or light gray */
  surface?: CalendarSurface
  /** Overall size, same steps as Calendar */
  size?: CalendarSize
}

/** Holds the page on screen. Shows the header and the grid when children is omitted. */
export function DateGridCalendar({
  defaultMonth,
  disabled,
  accent,
  surface = 'embedded',
  size = 'sm',
  className,
  style,
  children,
  ...props
}: DateGridCalendarProps) {
  const picker = useDatePicker()
  const { unit, range, locale, weekStartsOn } = picker
  const [active, setActive] = React.useState(() => defaultMonth ?? range?.from ?? new Date())
  const [choosingYear, setChoosingYear] = React.useState(false)
  const movesFocus = React.useRef(false)
  const titleId = React.useId()

  const layout = choosingYear || !unit.grid ? YEAR_GRID : unit.grid
  const first = layout.pageStart(active)
  const page = Array.from({ length: layout.count }, (_, index) => layout.add(first, index))

  const context: DateGridContextValue = {
    layout,
    page,
    active: page.filter((start) => start <= active).at(-1) ?? first,
    setActive,
    movesFocus,
    choosingYear,
    setChoosingYear,
    isDisabled: (start) =>
      disabled !== undefined &&
      dateMatchModifiers(start, disabled) &&
      dateMatchModifiers(startOfDay(unit.end(start, weekStartsOn)), disabled),
    title:
      layout.years > 1
        ? `${first.getFullYear()} – ${page.at(-1)!.getFullYear()}`
        : format(active, isChineseLocale(locale) ? 'yyyy 年' : 'yyyy', { locale }),
    titleId,
  }

  return (
    <DateGridContext.Provider value={context}>
      <div
        data-slot={`${unit.slot}-calendar`}
        className={cn(
          'flex w-fit flex-col gap-3 text-glaze-n900 select-none',
          CALENDAR_SURFACE_CLASS[surface],
          className,
        )}
        style={{ ...getCalendarVars(accent ?? picker.accent, size), ...style }}
        {...props}
      >
        {children ?? (
          <>
            <DateGridHeader />
            <DateGrid />
          </>
        )}
      </div>
    </DateGridContext.Provider>
  )
}

/** Row above the grid. Holds the title between the two arrows when children is omitted. */
export function DateGridHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { unit } = useDatePicker()
  return (
    <div
      data-slot={`${unit.slot}-header`}
      className={cn('flex h-9 items-center justify-between', className)}
      {...props}
    >
      {children ?? (
        <>
          <DateGridPrevious />
          {unit.grid === YEAR_GRID ? <DateGridPageTitle /> : <DateGridTitle />}
          <DateGridNext />
        </>
      )}
    </div>
  )
}

/** Goes back a page. */
export function DateGridPrevious({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { unit } = useDatePicker()
  const { layout, active, setActive } = useDateGrid()
  return (
    <Button
      data-slot={`${unit.slot}-previous`}
      aria-label={layout.years > 1 ? '往前翻年份' : '上一年'}
      className={cn(CALENDAR_NAV_BUTTON, className)}
      onClick={(event) => {
        onClick?.(event)
        setActive(addYears(active, -layout.years))
      }}
      {...props}
    >
      {children ?? <CaretLeftIcon className="rtl:-scale-x-100" size={15} weight="bold" aria-hidden />}
    </Button>
  )
}

/** Goes forward a page. */
export function DateGridNext({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { unit } = useDatePicker()
  const { layout, active, setActive } = useDateGrid()
  return (
    <Button
      data-slot={`${unit.slot}-next`}
      aria-label={layout.years > 1 ? '往后翻年份' : '下一年'}
      className={cn(CALENDAR_NAV_BUTTON, className)}
      onClick={(event) => {
        onClick?.(event)
        setActive(addYears(active, layout.years))
      }}
      {...props}
    >
      {children ?? <CaretRightIcon className="rtl:-scale-x-100" size={15} weight="bold" aria-hidden />}
    </Button>
  )
}

const TITLE = 'font-glaze-display text-base font-semibold text-glaze-n900'

/** Years on the page as plain text, for cells that are years themselves. */
export function DateGridPageTitle({ className, children, ...props }: React.ComponentProps<'span'>) {
  const { unit } = useDatePicker()
  const { title, titleId } = useDateGrid()
  return (
    <span
      id={titleId}
      data-slot={`${unit.slot}-title`}
      aria-live="polite"
      className={cn(TITLE, className)}
      {...props}
    >
      {children ?? <bdi>{title}</bdi>}
    </span>
  )
}

/** Year on screen. Click it to choose another one from a list. */
export function DateGridTitle({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { unit } = useDatePicker()
  const { title, titleId, choosingYear, setChoosingYear } = useDateGrid()

  return (
    <Button
      id={titleId}
      data-slot={`${unit.slot}-title`}
      aria-expanded={choosingYear}
      className={cn(
        TITLE,
        'glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 transition-colors duration-150 glaze-focus hover:bg-glaze-n50',
        className,
      )}
      onClick={(event) => {
        onClick?.(event)
        setChoosingYear(!choosingYear)
      }}
      {...props}
    >
      {children ?? (
        <>
          <bdi>{title}</bdi>
          <CaretDownIcon
            size={13}
            weight="bold"
            aria-hidden
            className={cn(
              'text-glaze-n500 transition-transform duration-150 motion-reduce:transition-none',
              choosingYear && 'rotate-180',
            )}
          />
        </>
      )}
    </Button>
  )
}

export interface DateGridProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Cells in a row */
  columns?: number
  /** Renders the cell of a date; a cell with its name by default */
  children?: (date: Date) => React.ReactNode
}

/** Cells of the page on screen. Arrow keys, Home, End, Page Up and Page Down move between them. */
export function DateGrid({ columns: columnsProp, className, onKeyDown, children, ...props }: DateGridProps) {
  const { unit, mode } = useDatePicker()
  const { layout, page, active, setActive, movesFocus, choosingYear, titleId } = useDateGrid()
  const gridRef = React.useRef<HTMLDivElement>(null)
  const columns = choosingYear ? layout.columns : (columnsProp ?? layout.columns)

  React.useEffect(() => {
    if (!movesFocus.current) return
    movesFocus.current = false
    gridRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()
  })

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    const column = page.indexOf(active) % columns
    const forward = event.currentTarget.matches(':dir(rtl)') ? -1 : 1
    const steps: Record<string, number> = {
      ArrowLeft: -forward,
      ArrowRight: forward,
      ArrowUp: -columns,
      ArrowDown: columns,
      Home: -column,
      End: columns - 1 - column,
      PageUp: -page.length,
      PageDown: page.length,
    }
    if (event.defaultPrevented || !(event.key in steps)) return
    event.preventDefault()
    movesFocus.current = true
    setActive(layout.add(active, steps[event.key]))
  }

  return (
    <div
      ref={gridRef}
      data-slot={`${unit.slot}-grid`}
      role="grid"
      aria-labelledby={titleId}
      aria-multiselectable={mode === 'range' || undefined}
      onKeyDown={handleKeyDown}
      className={cn('flex min-w-[calc(var(--cal-cell)*7)] flex-col gap-1', className)}
      {...props}
    >
      {Array.from({ length: Math.ceil(page.length / columns) }, (_, row) => (
        <div
          key={row}
          role="row"
          className="grid"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {page.slice(row * columns, (row + 1) * columns).map((date) => (
            <React.Fragment key={+date}>
              {children && !choosingYear ? children(date) : <DateGridCell value={date} />}
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  )
}

export interface DateGridCellProps extends Omit<React.ComponentProps<typeof Button>, 'value'> {
  /** Date handed over by the grid */
  value: Date
}

/** One month, quarter or year. Has `data-selected`, `data-in-range` and `data-today`. */
export function DateGridCell({ value, className, children, ...props }: DateGridCellProps) {
  const { unit, range, pick, locale, weekStartsOn } = useDatePicker()
  const { layout, active, setActive, movesFocus, choosingYear, setChoosingYear, isDisabled } =
    useDateGrid()

  const end = choosingYear ? endOfYear(value) : unit.end(value, weekStartsOn)
  const inRange = !choosingYear && !!range && value >= range.from && end <= range.to
  const isStart = inRange && isSameDay(value, range.from)
  const isEnd = inRange && isSameDay(end, range.to)
  const now = new Date()
  const isToday = value <= now && now <= end
  const disabled = !choosingYear && isDisabled(value)

  return (
    <div
      role="gridcell"
      aria-selected={inRange}
      className={cn(
        layout.tall ? 'first:rounded-s-inner last:rounded-e-inner' : 'first:rounded-s-full last:rounded-e-full',
        inRange && !(isStart && isEnd) && 'bg-(--cal-range-bg)',
        isStart && (layout.tall ? 'rounded-s-inner' : 'rounded-s-full'),
        isEnd && (layout.tall ? 'rounded-e-inner' : 'rounded-e-full'),
      )}
    >
      <Button
        data-slot={`${unit.slot}-cell`}
        data-selected={isStart || isEnd ? '' : undefined}
        data-in-range={inRange ? '' : undefined}
        data-today={isToday ? '' : undefined}
        tabIndex={isSameDay(value, active) ? 0 : -1}
        disabled={disabled}
        focusableWhenDisabled
        className={cn(
          'flex min-h-10 w-full cursor-pointer flex-col items-center justify-center text-sm font-medium tabular-nums transition-colors duration-150 outline-none glaze-focus',
          // A pill around two lines is rounder than the popup that holds it
          layout.tall ? 'rounded-inner' : 'rounded-full',
          'data-disabled:cursor-default data-disabled:opacity-40',
          isStart || isEnd
            ? 'bg-(--cal-accent) text-(--cal-accent-ink)'
            : inRange
              ? 'text-(--cal-range-ink) hover:bg-glaze-n900/4'
              : isToday
                ? 'bg-(--cal-today-bg) text-(--cal-today-ink)'
                : 'text-glaze-n900 hover:bg-glaze-n50',
          className,
        )}
        {...mergeProps<typeof Button>(
          {
            onClick(event) {
              setActive(value)
              if (choosingYear) {
                movesFocus.current = true
                setChoosingYear(false)
              } else {
                pick(value, event)
              }
            },
          },
          props,
        )}
      >
        {children ?? layout.label(value, locale)}
      </Button>
    </div>
  )
}
