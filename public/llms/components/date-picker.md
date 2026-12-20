# DatePicker (日期选择)

> 点击弹出日历的日期与区间选择器，支持快捷预设。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/date-picker
```

- **Registry JSON**: `/r/date-picker.json`
- **Import Path**: `@/components/ui/date-picker`
- **Exports**: `DatePicker`, `DateRangePicker`, `DatePickerTrigger`, `DatePickerValue`, `DatePickerContent`, `DatePickerCalendar`, `DatePickerPresets`, `DatePickerPreset`, `DatePickerClear`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `date-fns`
- **Registry Dependencies**: `@glaze/calendar`, `@glaze/motion`, `@glaze/popover`, `@glaze/style`

## When to Use & Alternatives

- 表单内需要弹出日历选择单个日期或日期区间（range）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Calendar (日历)](/llms/components/calendar.md) | 日历需要直接平铺在页面或卡片内常驻显示 |
| [Select (下拉选择)](/llms/components/select.md) | 只需在固定预设区间里挑（近 7 天 / 近 30 天） |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | 在日期格间移动焦点 |
| `Enter / Space` | 选中日期 |
| `Esc` | 关闭日期弹层 |

## API Reference

### DatePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `Date` | — | 选中日期（受控） |
| `defaultValue?` | `Date` | — | 默认选中日期（非受控） |
| `onValueChange?` | `(date: Date \| undefined) => void` | — | 选中日期变化回调 |
| `open?` | `boolean` | — | 浮层打开状态（受控） |
| `defaultOpen?` | `boolean` | `false` | — |
| `onOpenChange?` | `(open: boolean) => void` | — | — |
| `closeOnSelect?` | `boolean` | `true` | 选中日期后自动收起浮层 |
| `formatStr?` | `string` | `'yyyy/MM/dd'` | 展示格式，默认 yyyy/MM/dd |
| `locale?` | `Locale` | `zhCN` | date-fns 语言包 |
| `accent?` | `CalendarAccent` | `'periwinkle'` | 日历高亮色 |
| `disabled?` | `boolean` | `false` | 禁用选择 |
| `children?` | `React.ReactNode` | — | — |

### DateRangePicker

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `DateRange` | — | 选中日期区间（受控） |
| `defaultValue?` | `DateRange` | — | 默认选中区间（非受控） |
| `onValueChange?` | `(range: DateRange \| undefined) => void` | — | 选中区间变化回调 |
| `open?` | `boolean` | — | 浮层打开状态（受控） |
| `defaultOpen?` | `boolean` | `false` | — |
| `onOpenChange?` | `(open: boolean) => void` | — | — |
| `formatStr?` | `string` | `'yyyy/MM/dd'` | 展示格式，默认 yyyy/MM/dd |
| `locale?` | `Locale` | `zhCN` | date-fns 语言包 |
| `accent?` | `CalendarAccent` | `'periwinkle'` | 日历高亮色 |
| `disabled?` | `boolean` | `false` | 禁用选择 |
| `children?` | `React.ReactNode` | — | — |

### DatePickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `DatePickerSurface` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |
| `size?` | `DatePickerSize` | `'md'` | 高度：sm 36px，md 44px |
| `className?` | `string` | — | — |

### DatePickerValue

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `string` | — | 未选择时的占位文案 |
| `formatStr?` | `string` | — | 覆盖父级格式化串 |

### DatePickerContent

Inherits standard Base UI / HTML element props.

### DatePickerCalendar

Extends: `Omit<CalendarStyleProps, 'surface'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `numberOfMonths?` | `number` | — | 同时显示的月份数 |
| `defaultMonth?` | `Date` | — | 默认展示的月份 |
| `disabled?` | `Matcher \| Matcher[]` | — | 禁用日期规则 |
| `showOutsideDays?` | `boolean` | — | 是否显示上/下月补齐日期 |
| `locale?` | `Locale` | — | 覆盖语言包 |
| `size?` | `CalendarSize` | `'sm'` | 单元格密度 |
| `className?` | `string` | — | — |

### DatePickerPresets

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DatePickerPreset

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| DateRange` | — | 点击后设置的日期或区间 |
| `closeOnSelect?` | `boolean` | `true` | 选中后关闭浮层 |

### DatePickerClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `DatePickerContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `mode` | `'single' \| 'range'` | Yes |
| `singleValue` | `Date \| undefined` | Yes |
| `rangeValue` | `DateRange \| undefined` | Yes |
| `onSelectSingle` | `(date: Date \| undefined) => void` | Yes |
| `onSelectRange` | `(range: DateRange \| undefined) => void` | Yes |
| `open` | `boolean` | Yes |
| `setOpen` | `(open: boolean) => void` | Yes |
| `formatStr` | `string` | Yes |
| `locale` | `Locale` | Yes |
| `accent` | `CalendarAccent` | Yes |
| `disabled` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 日历浮层处于打开态 |
| `data-placeholder` | 当前尚未选择日期 |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { format, type Locale } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { CalendarBlank, CaretDown, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  Calendar,
  type CalendarAccent,
  type CalendarSize,
  type CalendarStyleProps,
  type DateRange,
  type Matcher,
} from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  type PopoverContentProps,
} from '@/components/ui/popover'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL, PRESS_CLASS } from '@/lib/motion'

export type DatePickerSurface = 'soft' | 'white'
export type DatePickerSize = 'sm' | 'md'

interface DatePickerContextValue {
  mode: 'single' | 'range'
  singleValue: Date | undefined
  rangeValue: DateRange | undefined
  onSelectSingle: (date: Date | undefined) => void
  onSelectRange: (range: DateRange | undefined) => void
  open: boolean
  setOpen: (open: boolean) => void
  formatStr: string
  locale: Locale
  accent: CalendarAccent
  disabled: boolean
}

const DatePickerContext = React.createContext<DatePickerContextValue | null>(null)

function useDatePickerContext() {
  const ctx = React.useContext(DatePickerContext)
  if (!ctx) {
    throw new Error('DatePicker parts must be used inside <DatePicker> or <DateRangePicker>.')
  }
  return ctx
}

export interface DatePickerProps {
  /** 选中日期（受控） */
  value?: Date
  /** 默认选中日期（非受控） */
  defaultValue?: Date
  /** 选中日期变化回调 */
  onValueChange?: (date: Date | undefined) => void
  /** 浮层打开状态（受控） */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** 选中日期后自动收起浮层 */
  closeOnSelect?: boolean
  /** 展示格式，默认 yyyy/MM/dd */
  formatStr?: string
  /** date-fns 语言包 */
  locale?: Locale
  /** 日历高亮色 */
  accent?: CalendarAccent
  /** 禁用选择 */
  disabled?: boolean
  children?: React.ReactNode
}

export function DatePicker({
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  closeOnSelect = true,
  formatStr = 'yyyy/MM/dd',
  locale = zhCN,
  accent = 'periwinkle',
  disabled = false,
  children,
}: DatePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<Date | undefined>(defaultValue)
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [controlledOpen, onOpenChange],
  )

  const onSelectSingle = React.useCallback(
    (next: Date | undefined) => {
      if (controlledValue === undefined) setUncontrolledValue(next)
      onValueChange?.(next)
      if (closeOnSelect && next) setOpen(false)
    },
    [controlledValue, onValueChange, closeOnSelect, setOpen],
  )

  const ctx = React.useMemo<DatePickerContextValue>(
    () => ({
      mode: 'single',
      singleValue: value,
      rangeValue: undefined,
      onSelectSingle,
      onSelectRange: () => {},
      open,
      setOpen,
      formatStr,
      locale,
      accent,
      disabled,
    }),
    [value, onSelectSingle, open, setOpen, formatStr, locale, accent, disabled],
  )

  return (
    <DatePickerContext.Provider value={ctx}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DatePickerContext.Provider>
  )
}

export interface DateRangePickerProps {
  /** 选中日期区间（受控） */
  value?: DateRange
  /** 默认选中区间（非受控） */
  defaultValue?: DateRange
  /** 选中区间变化回调 */
  onValueChange?: (range: DateRange | undefined) => void
  /** 浮层打开状态（受控） */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** 展示格式，默认 yyyy/MM/dd */
  formatStr?: string
  /** date-fns 语言包 */
  locale?: Locale
  /** 日历高亮色 */
  accent?: CalendarAccent
  /** 禁用选择 */
  disabled?: boolean
  children?: React.ReactNode
}

export function DateRangePicker({
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  formatStr = 'yyyy/MM/dd',
  locale = zhCN,
  accent = 'periwinkle',
  disabled = false,
  children,
}: DateRangePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<DateRange | undefined>(defaultValue)
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

  const value = controlledValue !== undefined ? controlledValue : uncontrolledValue
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [controlledOpen, onOpenChange],
  )

  const onSelectRange = React.useCallback(
    (next: DateRange | undefined) => {
      if (controlledValue === undefined) setUncontrolledValue(next)
      onValueChange?.(next)
    },
    [controlledValue, onValueChange],
  )

  const ctx = React.useMemo<DatePickerContextValue>(
    () => ({
      mode: 'range',
      singleValue: undefined,
      rangeValue: value,
      onSelectSingle: () => {},
      onSelectRange,
      open,
      setOpen,
      formatStr,
      locale,
      accent,
      disabled,
    }),
    [value, onSelectRange, open, setOpen, formatStr, locale, accent, disabled],
  )

  return (
    <DatePickerContext.Provider value={ctx}>
      <Popover open={open} onOpenChange={setOpen}>
        {children}
      </Popover>
    </DatePickerContext.Provider>
  )
}

export interface DatePickerTriggerProps
  extends Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'> {
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: DatePickerSurface
  /** 高度：sm 36px，md 44px */
  size?: DatePickerSize
  className?: string
}

const TRIGGER_SIZE: Record<DatePickerSize, string> = {
  sm: 'h-9 px-3.5 text-[14px]',
  md: 'h-11 px-4 text-[14px]',
}

export function DatePickerTrigger({
  surface = 'soft',
  size = 'md',
  render,
  className,
  children,
  ...props
}: DatePickerTriggerProps) {
  const { disabled } = useDatePickerContext()

  if (render) {
    return (
      <PopoverTrigger
        data-slot="date-picker-trigger"
        disabled={disabled}
        render={render}
        className={className}
        {...props}
      />
    )
  }

  return (
    <PopoverTrigger
      data-slot="date-picker-trigger"
      disabled={disabled}
      className={cn(
        'inline-flex cursor-pointer items-center justify-between gap-2.5 text-left font-medium text-glaze-n900 select-none',
        TRIGGER_SIZE[size],
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'disabled:pointer-events-none disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 items-center gap-2">
        <CalendarBlank size={15} weight="bold" className="shrink-0 text-glaze-n500" />
        {children ?? <DatePickerValue />}
      </span>
      <CaretDown size={14} weight="bold" className="shrink-0 text-glaze-n500" />
    </PopoverTrigger>
  )
}

export interface DatePickerValueProps extends React.ComponentProps<'span'> {
  /** 未选择时的占位文案 */
  placeholder?: string
  /** 覆盖父级格式化串 */
  formatStr?: string
}

export function DatePickerValue({
  placeholder,
  formatStr: formatOverride,
  className,
  ...props
}: DatePickerValueProps) {
  const { mode, singleValue, rangeValue, formatStr, locale } = useDatePickerContext()
  const fmt = formatOverride ?? formatStr

  let text: string | null = null
  if (mode === 'single') {
    text = singleValue ? format(singleValue, fmt, { locale }) : null
  } else if (rangeValue?.from) {
    const start = format(rangeValue.from, fmt, { locale })
    text = rangeValue.to ? `${start} – ${format(rangeValue.to, fmt, { locale })}` : start
  }

  const fallback = placeholder ?? (mode === 'range' ? '选择日期区间' : '选择日期')

  return (
    <span
      data-slot="date-picker-value"
      data-placeholder={text ? undefined : ''}
      className={cn('truncate tabular-nums', !text && 'text-glaze-n500', className)}
      {...props}
    >
      {text ?? fallback}
    </span>
  )
}

export function DatePickerContent({
  align = 'start',
  className,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverContent
      data-slot="date-picker-content"
      align={align}
      className={cn('w-auto gap-3 p-3', className)}
      {...props}
    />
  )
}

export interface DatePickerCalendarProps extends Omit<CalendarStyleProps, 'surface'> {
  /** 同时显示的月份数 */
  numberOfMonths?: number
  /** 默认展示的月份 */
  defaultMonth?: Date
  /** 禁用日期规则 */
  disabled?: Matcher | Matcher[]
  /** 是否显示上/下月补齐日期 */
  showOutsideDays?: boolean
  /** 覆盖语言包 */
  locale?: Locale
  /** 单元格密度 */
  size?: CalendarSize
  className?: string
}

export function DatePickerCalendar({
  size = 'sm',
  accent: accentProp,
  locale: localeProp,
  defaultMonth,
  ...props
}: DatePickerCalendarProps) {
  const {
    mode,
    singleValue,
    rangeValue,
    onSelectSingle,
    onSelectRange,
    accent,
    locale,
  } = useDatePickerContext()

  if (mode === 'range') {
    return (
      <Calendar
        mode="range"
        surface="embedded"
        size={size}
        accent={accentProp ?? accent}
        locale={localeProp ?? locale}
        selected={rangeValue}
        onSelect={onSelectRange}
        defaultMonth={defaultMonth ?? rangeValue?.from}
        {...props}
      />
    )
  }

  return (
    <Calendar
      mode="single"
      surface="embedded"
      size={size}
      accent={accentProp ?? accent}
      locale={localeProp ?? locale}
      selected={singleValue}
      onSelect={onSelectSingle}
      defaultMonth={defaultMonth ?? singleValue}
      {...props}
    />
  )
}

export function DatePickerPresets({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="date-picker-presets"
      className={cn('flex flex-wrap items-center gap-1.5 border-t border-glaze-n150 pt-2.5', className)}
      {...props}
    />
  )
}

export interface DatePickerPresetProps extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** 点击后设置的日期或区间 */
  value: Date | DateRange
  /** 选中后关闭浮层 */
  closeOnSelect?: boolean
}

export function DatePickerPreset({
  value,
  closeOnSelect = true,
  className,
  onClick,
  ...props
}: DatePickerPresetProps) {
  const { mode, onSelectSingle, onSelectRange, setOpen } = useDatePickerContext()

  return (
    <button
      type="button"
      data-slot="date-picker-preset"
      onClick={(e) => {
        if (mode === 'single' && value instanceof Date) {
          onSelectSingle(value)
        } else if (mode === 'range' && !(value instanceof Date)) {
          onSelectRange(value)
          if (closeOnSelect) setOpen(false)
        }
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center rounded-full bg-glaze-n50 px-3 text-[12px] font-semibold text-glaze-n700 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        PRESS_CLASS,
        className,
      )}
      {...props}
    />
  )
}

export function DatePickerClear({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { mode, singleValue, rangeValue, onSelectSingle, onSelectRange } = useDatePickerContext()
  const hasValue = mode === 'single' ? Boolean(singleValue) : Boolean(rangeValue?.from)
  if (!hasValue) return null

  return (
    <button
      type="button"
      data-slot="date-picker-clear"
      aria-label="清除日期"
      onClick={(e) => {
        e.stopPropagation()
        if (mode === 'single') onSelectSingle(undefined)
        else onSelectRange(undefined)
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold text-glaze-n600 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        PRESS_CLASS,
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <X size={13} weight="bold" />
          <span>清除</span>
        </>
      )}
    </button>
  )
}

export type { DateRange }
```
