# TimeField

> Time of day typed one part at a time: hour, minute, and optional seconds.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/time-field
```

- **Registry JSON**: `/r/time-field.json`
- **Import Path**: `@/components/ui/time-field`
- **Exports**: `TimeField`, `TimeFieldSegments`, `TimeFieldSeparator`, `TimeFieldSegment`, `TimeFieldClear`
- **Base UI Primitive**: `@base-ui/react/input` ([Base UI Docs](https://base-ui.com/react/components/input))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/input`, `@glaze/style`

## When to Use & Alternatives

- Opening hours, reminders, shifts, and other times of day typed on the keyboard
- The value is a 24-hour HH:mm string, and null until every part is filled

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](/llms/components/date-picker.md) | Picking a date or a date range |
| [Select](/llms/components/select.md) | Choosing from fixed time slots |
| [NumberField](/llms/components/number-field.md) | Entering a duration instead of a time of day |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `0–9` | Fill the current part, then move to the next one |
| `← / →` | Move to the previous or next part |
| `↑ / ↓` | Raise or lower the current part by one |
| `PageUp / PageDown` | Change the hour by 2, or minutes and seconds by 15 |
| `Home / End` | Set the lowest or highest value of the part |
| `A / P` | Set AM or PM while that part has focus |
| `Backspace` | Clear the current part, or move back when it is already empty |

## API Reference

### TimeField

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string \| null` | — | Time as `HH:mm`, or `HH:mm:ss` with seconds; `null` while empty or incomplete |
| `defaultValue?` | `string \| null` | `null` | Initial time when uncontrolled |
| `onValueChange?` | `(value: string \| null, eventDetails: TimeFieldChangeEventDetails) => void` | — | Called with the new time, or `null` once a part is missing |
| `min?` | `string` | — | Earliest time. With `min` later than `max`, the range runs past midnight |
| `max?` | `string` | — | Latest time |
| `granularity?` | `'minute' \| 'second'` | `'minute'` | Smallest part to enter |
| `hourCycle?` | `12 \| 24` | `24` | 12-hour clock with AM / PM, or 24-hour clock; the value is always 24-hour |
| `locale?` | `string` | `'zh-CN'` | Decides the order of the parts and the AM / PM text |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | `false` | — |
| `readOnly?` | `boolean` | `false` | — |
| `required?` | `boolean` | `false` | — |
| `surface?` | `InputSurface` | — | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | — | Height: sm 32px, md 40px |

### TimeFieldSegments

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TimeFieldSeparator

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### TimeFieldSegment

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `part` | `TimeFieldPart` | — | Which part of the time to edit |

### TimeFieldClear

Extends: `React.ComponentProps<typeof InputGroupButton>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `TimeParts`

| Property | Type | Required |
| --- | --- | --- |
| `hour` | `number \| null` | Yes |
| `minute` | `number \| null` | Yes |
| `second` | `number \| null` | Yes |
| `period` | `Period \| null` | Yes |

#### `TimeFieldContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `parts` | `TimeParts` | Yes |
| `granularity` | `'minute' \| 'second'` | Yes |
| `hourCycle` | `12 \| 24` | Yes |
| `locale` | `string` | Yes |
| `disabled` | `boolean` | Yes |
| `readOnly` | `boolean` | Yes |
| `required` | `boolean` | Yes |
| `invalid` | `boolean` | Yes |
| `isEmpty` | `boolean` | Yes |
| `setParts` | `(next: TimeParts) => void` | Yes |
| `moveFocus` | `(from: HTMLElement, step: 1 \| -1) => void` | Yes |
| `focusFirst` | `() => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-focused` | Present while any part has focus |
| `data-filled` | Present when the time is complete |
| `data-invalid` | Present when out of range, incomplete, or invalid in a Field |
| `data-disabled` | Present when disabled |
| `data-readonly` | Present when read-only |
| `data-placeholder` | Present on parts that are still empty |

## Source Code

```tsx
import * as React from 'react'
import { Input as BaseInput } from '@base-ui/react/input'
import { X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { InputGroup, InputGroupButton, type InputSize, type InputSurface } from '@/components/ui/input'

export type TimeFieldPart = 'hour' | 'minute' | 'second' | 'period'
export type TimeFieldChangeEventDetails = BaseInput.ChangeEventDetails

export interface TimeFieldProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** Time as `HH:mm`, or `HH:mm:ss` with seconds; `null` while empty or incomplete */
  value?: string | null
  /** Initial time when uncontrolled */
  defaultValue?: string | null
  /** Called with the new time, or `null` once a part is missing */
  onValueChange?: (value: string | null, eventDetails: TimeFieldChangeEventDetails) => void
  /** Earliest time. With `min` later than `max`, the range runs past midnight */
  min?: string
  /** Latest time */
  max?: string
  /** Smallest part to enter */
  granularity?: 'minute' | 'second'
  /** 12-hour clock with AM / PM, or 24-hour clock; the value is always 24-hour */
  hourCycle?: 12 | 24
  /** Decides the order of the parts and the AM / PM text */
  locale?: string
  /** Identifies the field when a form is submitted */
  name?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
  /** Height: sm 32px, md 40px */
  size?: InputSize
}

type Period = 'am' | 'pm'

interface TimeParts {
  /** 0–23. Stays below 12 until `period` is known */
  hour: number | null
  minute: number | null
  second: number | null
  period: Period | null
}

interface TimeFieldContextValue {
  parts: TimeParts
  granularity: 'minute' | 'second'
  hourCycle: 12 | 24
  locale: string
  disabled: boolean
  readOnly: boolean
  required: boolean
  invalid: boolean
  isEmpty: boolean
  setParts: (next: TimeParts) => void
  /** Moves focus to the segment before (-1) or after (1) */
  moveFocus: (from: HTMLElement, step: 1 | -1) => void
  focusFirst: () => void
}

const TimeFieldContext = React.createContext<TimeFieldContextValue | null>(null)

function useTimeFieldContext() {
  const context = React.useContext(TimeFieldContext)
  if (!context) throw new Error('TimeField parts must be used inside <TimeField>.')
  return context
}

const EMPTY_PARTS: TimeParts = { hour: null, minute: null, second: null, period: null }
const TIME_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?/

const pad = (value: number) => String(value).padStart(2, '0')

function parseTime(value: string | null | undefined): TimeParts {
  const match = value ? TIME_PATTERN.exec(value) : null
  if (!match) return EMPTY_PARTS
  const hour = Number(match[1])
  return {
    hour,
    minute: Number(match[2]),
    second: Number(match[3] ?? 0),
    period: hour < 12 ? 'am' : 'pm',
  }
}

/** Reads pasted or dictated text such as `9:30`, `0930`, `09:30:15`, `3:30 PM` or `下午3:30`. */
function parsePastedTime(text: string): TimeParts | null {
  const normalized = text.normalize('NFKC').trim()
  const match =
    /(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(normalized) ?? /^(\d{1,2})(\d{2})$/.exec(normalized)
  if (!match) return null
  let hour = Number(match[1])
  if (/pm|p\.m\.|下午|晚上/i.test(normalized) && hour < 12) hour += 12
  else if (/am|a\.m\.|上午|凌晨/i.test(normalized) && hour === 12) hour = 0
  const parts = parseTime(`${hour}:${match[2]}:${match[3] ?? '00'}`)
  return parts.hour === null ? null : parts
}

/** Null while a part is missing. */
function formatTime(parts: TimeParts, granularity: 'minute' | 'second', hourCycle: 12 | 24) {
  const { hour, minute, second, period } = parts
  if (hour === null || minute === null) return null
  if (hourCycle === 12 && period === null) return null
  if (granularity === 'minute') return `${pad(hour)}:${pad(minute)}`
  return second === null ? null : `${pad(hour)}:${pad(minute)}:${pad(second)}`
}

function isOutOfRange(value: string | null, min?: string, max?: string) {
  if (!value) return false
  const seconds = (time: string) => {
    const { hour, minute, second } = parseTime(time)
    return (hour ?? 0) * 3600 + (minute ?? 0) * 60 + (second ?? 0)
  }
  const time = seconds(value)
  const early = min != null && time < seconds(min)
  const late = max != null && time > seconds(max)
  const pastMidnight = min != null && max != null && seconds(min) > seconds(max)
  return pastMidnight ? early && late : early || late
}

/** Order, separators and AM / PM text for a locale. */
function getLayout(locale: string, granularity: 'minute' | 'second', hourCycle: 12 | 24) {
  const formatter = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: granularity === 'second' ? '2-digit' : undefined,
    hourCycle: hourCycle === 12 ? 'h12' : 'h23',
  })
  return formatter.formatToParts(new Date(2000, 0, 1, 9, 30)).map(({ type, value }) => ({
    part: type === 'dayPeriod' ? ('period' as const) : (type as TimeFieldPart | 'literal'),
    // Engines disagree on the kind of space here, which would break hydration
    text: value.replace(/\s/g, ' '),
  }))
}

function getPeriodText(locale: string, period: Period) {
  const formatter = new Intl.DateTimeFormat(locale, { hour: 'numeric', hourCycle: 'h12' })
  return (
    formatter
      .formatToParts(new Date(2000, 0, 1, period === 'am' ? 9 : 15))
      .find(({ type }) => type === 'dayPeriod')?.value ?? period.toUpperCase()
  )
}

/** Sets the value the way typing does, so React and Field see a change event. */
function changeInputValue(input: HTMLInputElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, value)
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

/**
 * Time of day, typed one part at a time. Inside a Field it is labelled and validated like any input.
 * Add an icon or TimeFieldClear by passing children next to TimeFieldSegments.
 */
export function TimeField({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  min,
  max,
  granularity = 'minute',
  hourCycle = 24,
  locale = 'zh-CN',
  id,
  name,
  disabled = false,
  readOnly = false,
  required = false,
  autoFocus,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: TimeFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const value = valueProp !== undefined ? valueProp : uncontrolledValue
  const time = formatTime(parseTime(value), granularity, hourCycle)

  const [parts, setParts] = React.useState(() => parseTime(value))
  const [lastTime, setLastTime] = React.useState(time)
  const partsTime = formatTime(parts, granularity, hourCycle)

  // The parts can hold a half-entered time, which `value` can't. Follow `value` when it changes
  // from outside, or when the parent did not accept a complete time.
  if (time !== lastTime || (partsTime !== null && partsTime !== time)) {
    setLastTime(time)
    if (partsTime !== time) setParts(parseTime(value))
  }

  function changeParts(next: TimeParts) {
    setParts(next)
    const nextTime = formatTime(next, granularity, hourCycle) ?? ''
    if (inputRef.current && nextTime !== inputRef.current.value) {
      changeInputValue(inputRef.current, nextTime)
    }
  }

  return (
    // The native time input carries the value for forms and Field; the segments are what people use.
    <BaseInput
      ref={inputRef}
      id={id}
      name={name}
      type="time"
      step={granularity === 'second' ? 1 : 60}
      min={min}
      max={max}
      value={time ?? ''}
      onValueChange={(next, eventDetails) => {
        const nextValue = next || null
        onValueChange?.(nextValue, eventDetails)
        if (!eventDetails.isCanceled) setUncontrolledValue(nextValue)
      }}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      autoFocus={autoFocus}
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
      render={(inputProps, state) => (
        <TimeFieldShell
          {...props}
          inputProps={inputProps}
          inputRef={inputRef}
          fieldInvalid={state.valid === false}
          outOfRange={isOutOfRange(time, min, max)}
          parts={parts}
          setParts={changeParts}
          granularity={granularity}
          hourCycle={hourCycle}
          locale={locale}
          disabled={state.disabled}
          readOnly={readOnly}
          required={required}
        />
      )}
    />
  )
}

interface TimeFieldShellProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'>,
    Omit<TimeFieldContextValue, 'invalid' | 'isEmpty' | 'moveFocus' | 'focusFirst'> {
  inputProps: React.ComponentProps<'input'>
  inputRef: React.RefObject<HTMLInputElement | null>
  fieldInvalid: boolean
  outOfRange: boolean
  surface?: InputSurface
  size?: InputSize
}

const SEGMENT_SELECTOR = '[data-slot=time-field-segment]'

function TimeFieldShell({
  inputProps,
  inputRef,
  fieldInvalid,
  outOfRange,
  parts,
  setParts,
  granularity,
  hourCycle,
  locale,
  disabled,
  readOnly,
  required,
  ref,
  className,
  children,
  onFocus,
  onBlur,
  onKeyDown,
  onMouseDown,
  onPaste,
  ...props
}: TimeFieldShellProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const generatedLabelId = React.useId()
  const [focused, setFocused] = React.useState(false)
  const [nativeLabelId, setNativeLabelId] = React.useState<string>()

  const isFilled = formatTime(parts, granularity, hourCycle) !== null
  // Only the parts on screen count: `second` and `period` are also kept while not shown
  const isEmpty =
    parts.hour === null &&
    parts.minute === null &&
    (granularity === 'minute' || parts.second === null) &&
    (hourCycle === 24 || parts.period === null)
  const isIncomplete = !isFilled && !isEmpty
  const invalid =
    fieldInvalid ||
    outOfRange ||
    (isIncomplete && !focused) ||
    inputProps['aria-invalid'] === true ||
    inputProps['aria-invalid'] === 'true'

  // Without a value the browser has nothing to check, so a half-entered time would submit as empty.
  React.useEffect(() => {
    inputRef.current?.setCustomValidity(isIncomplete ? '请填写完整时间' : '')
  }, [inputRef, isIncomplete])

  // A plain <label htmlFor> names only the hidden input; point the group at the same label.
  React.useEffect(() => {
    const label = inputRef.current?.labels?.[0]
    if (label && !label.id) label.id = generatedLabelId
    setNativeLabelId(label?.id)
  }, [inputRef, inputProps.id, generatedLabelId])

  const getSegments = () =>
    Array.from(rootRef.current?.querySelectorAll<HTMLElement>(SEGMENT_SELECTOR) ?? [])

  const context: TimeFieldContextValue = {
    parts,
    setParts,
    granularity,
    hourCycle,
    locale,
    disabled,
    readOnly,
    required,
    invalid,
    isEmpty,
    moveFocus(from, step) {
      const segments = getSegments()
      segments[segments.indexOf(from) + step]?.focus()
    },
    focusFirst() {
      getSegments()[0]?.focus()
    },
  }

  /** The hidden input passes focus on, so coming from it counts as coming from outside */
  const staysInside = (event: React.FocusEvent<HTMLDivElement>) =>
    event.relatedTarget !== inputRef.current && event.currentTarget.contains(event.relatedTarget)

  /** Field reads focus, blur and Enter from its input, so report the group's events as the input's. */
  function asInputEvent<Event extends React.SyntheticEvent>(event: Event) {
    return Object.create(event, {
      currentTarget: { value: inputRef.current },
    }) as Event & { currentTarget: HTMLInputElement; target: HTMLInputElement }
  }

  const labelledBy =
    props['aria-labelledby'] ??
    (props['aria-label'] ? undefined : (inputProps['aria-labelledby'] ?? nativeLabelId))

  return (
    <TimeFieldContext.Provider value={context}>
      <InputGroup
        data-slot="time-field"
        aria-describedby={inputProps['aria-describedby']}
        {...props}
        data-disabled={disabled ? '' : undefined}
        data-readonly={readOnly ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-filled={isFilled ? '' : undefined}
        data-focused={focused ? '' : undefined}
        aria-labelledby={labelledBy}
        ref={(node) => {
          rootRef.current = node
          if (typeof ref === 'function') return ref(node)
          if (ref) ref.current = node
        }}
        onFocus={(event) => {
          onFocus?.(event)
          if (event.target === inputRef.current || staysInside(event)) return
          setFocused(true)
          inputProps.onFocus?.(asInputEvent(event))
        }}
        onBlur={(event) => {
          onBlur?.(event)
          if (event.target === inputRef.current || staysInside(event)) return
          setFocused(false)
          inputProps.onBlur?.(asInputEvent(event))
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.key === 'Enter') inputProps.onKeyDown?.(asInputEvent(event) as never)
        }}
        onMouseDown={(event) => {
          onMouseDown?.(event)
          if (disabled || (event.target as Element).closest(`${SEGMENT_SELECTOR}, button`)) return
          // Pressing the empty part of the pill goes to the first part still missing
          event.preventDefault()
          const segments = getSegments()
          const next = segments.find((segment) => segment.hasAttribute('data-placeholder'))
          ;(next ?? segments[0])?.focus()
        }}
        onPaste={(event) => {
          onPaste?.(event)
          if (disabled || readOnly || event.defaultPrevented) return
          const pasted = parsePastedTime(event.clipboardData.getData('text'))
          event.preventDefault()
          if (pasted) setParts(pasted)
        }}
        className={cn(
          'data-disabled:opacity-50 data-invalid:ring-2 data-invalid:ring-inset data-invalid:ring-glaze-coral-500',
          className,
        )}
      >
        {children ?? <TimeFieldSegments />}
        <input
          {...inputProps}
          tabIndex={-1}
          aria-hidden
          // Reached through the label, `autoFocus` or a failed submit
          onFocus={() => context.focusFirst()}
          onBlur={undefined}
          onKeyDown={undefined}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-full opacity-0"
        />
      </InputGroup>
    </TimeFieldContext.Provider>
  )
}

/** All parts in the order of the locale. */
export function TimeFieldSegments({ className, ...props }: React.ComponentProps<'div'>) {
  const { locale, granularity, hourCycle } = useTimeFieldContext()
  const layout = React.useMemo(
    () => getLayout(locale, granularity, hourCycle),
    [locale, granularity, hourCycle],
  )
  return (
    <div
      data-slot="time-field-segments"
      // Times read left to right in every script
      dir="ltr"
      className={cn('flex min-w-0 flex-1 items-center tabular-nums', className)}
      {...props}
    >
      {layout.map(({ part, text }, index) =>
        part === 'literal' ? (
          <TimeFieldSeparator key={index}>{text}</TimeFieldSeparator>
        ) : (
          <TimeFieldSegment key={part} part={part} />
        ),
      )}
    </div>
  )
}

export function TimeFieldSeparator({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="time-field-separator"
      aria-hidden
      className={cn('px-px whitespace-pre text-glaze-n500 select-none', className)}
      {...props}
    />
  )
}

const PART_LABELS: Record<TimeFieldPart, string> = {
  hour: '小时',
  minute: '分钟',
  second: '秒',
  period: '上午或下午',
}

const PAGE_STEP = { hour: 2, minute: 15, second: 15 }

const SEGMENT_CLASS =
  'h-6 rounded-thumb px-1 text-center text-glaze-n900 caret-transparent outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] selection:bg-transparent focus:bg-glaze-accent-100 focus:text-glaze-accent-900 disabled:cursor-not-allowed'

export interface TimeFieldSegmentProps extends React.ComponentProps<'span'> {
  /** Which part of the time to edit */
  part: TimeFieldPart
}

/** One editable part. Digits fill it and move on; the arrow keys step it. */
export function TimeFieldSegment({ part, ...props }: TimeFieldSegmentProps) {
  return part === 'period' ? (
    <PeriodSegment {...props} />
  ) : (
    <NumberSegment {...(props as React.ComponentProps<'input'>)} part={part} />
  )
}

function NumberSegment({
  part,
  className,
  onKeyDown,
  onFocus,
  onBlur,
  onClick,
  ...props
}: React.ComponentProps<'input'> & { part: 'hour' | 'minute' | 'second' }) {
  const { parts, setParts, hourCycle, disabled, readOnly, required, invalid, moveFocus } =
    useTimeFieldContext()
  const inputRef = React.useRef<HTMLInputElement>(null)
  // First digit while a second one may still follow
  const [draft, setDraft] = React.useState<string | null>(null)

  const isHour12 = part === 'hour' && hourCycle === 12
  const min = isHour12 ? 1 : 0
  const max = isHour12 ? 12 : part === 'hour' ? 23 : 59
  const raw = parts[part]
  const current = raw !== null && isHour12 ? raw % 12 || 12 : raw
  const text = draft ?? (current === null ? '' : pad(current))

  // Keep the whole part selected, so the next digit replaces it
  React.useLayoutEffect(() => {
    const input = inputRef.current
    if (draft === null && input && input === document.activeElement) input.select()
  }, [text, draft])

  function setCurrent(next: number | null) {
    if (part !== 'hour' || next === null) {
      setParts({ ...parts, [part]: next })
    } else if (isHour12) {
      setParts({ ...parts, hour: (next % 12) + (parts.period === 'pm' ? 12 : 0) })
    } else {
      setParts({ ...parts, hour: next, period: next < 12 ? 'am' : 'pm' })
    }
  }

  function step(amount: number) {
    setDraft(null)
    if (current === null) return setCurrent(amount > 0 ? min : max)
    const count = max - min + 1
    setCurrent(((((current - min + amount) % count) + count) % count) + min)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const typed = event.currentTarget.value.normalize('NFKC')
    const inserted = (event.nativeEvent as InputEvent).data?.normalize('NFKC')
    // Dictation and keyboard suggestions insert a whole time at once
    if (inserted && inserted.length > 2) {
      const time = parsePastedTime(inserted)
      if (time) {
        setDraft(null)
        setParts(time)
      }
      return
    }
    // Without a draft the new digits replace the part, wherever the caret was
    let digits = (draft === null && inserted ? inserted : typed).replace(/\D/g, '').slice(-2)
    if (digits === '') {
      if (typed === '') {
        setDraft(null)
        setCurrent(null)
      }
      return
    }
    if (Number(digits) > max) digits = digits.slice(-1)
    const number = Number(digits)
    if (digits.length === 2 || number * 10 > max) {
      setDraft(null)
      setCurrent(number < min ? max : number)
      moveFocus(event.currentTarget, 1)
    } else {
      setDraft(digits)
      setCurrent(number < min ? null : number)
    }
  }

  return (
    <input
      ref={inputRef}
      data-slot="time-field-segment"
      data-part={part}
      data-placeholder={text === '' ? '' : undefined}
      type="text"
      role="spinbutton"
      inputMode="numeric"
      autoComplete="off"
      placeholder="--"
      aria-label={PART_LABELS[part]}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={current ?? undefined}
      aria-valuetext={current === null ? '未填写' : pad(current)}
      aria-invalid={invalid || undefined}
      aria-required={required || undefined}
      disabled={disabled}
      readOnly={readOnly}
      value={text}
      onChange={handleChange}
      onFocus={(event) => {
        event.currentTarget.select()
        onFocus?.(event)
      }}
      onBlur={(event) => {
        setDraft(null)
        onBlur?.(event)
      }}
      onClick={(event) => {
        event.currentTarget.select()
        onClick?.(event)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
        const { key, currentTarget } = event
        if (key === 'ArrowLeft') moveFocus(currentTarget, -1)
        else if (key === 'ArrowRight') moveFocus(currentTarget, 1)
        else if (readOnly) return
        else if (key === 'ArrowUp') step(1)
        else if (key === 'ArrowDown') step(-1)
        else if (key === 'PageUp') step(PAGE_STEP[part])
        else if (key === 'PageDown') step(-PAGE_STEP[part])
        else if (key === 'Home' || key === 'End') {
          setDraft(null)
          setCurrent(key === 'Home' ? min : max)
        } else if (key === 'Backspace' && text === '') moveFocus(currentTarget, -1)
        else return
        event.preventDefault()
      }}
      className={cn(SEGMENT_CLASS, 'w-[calc(2ch+0.5rem)] bg-transparent placeholder:text-glaze-n500', className)}
      {...props}
    />
  )
}

function PeriodSegment({
  className,
  onKeyDown,
  onClick,
  ...props
}: React.ComponentProps<'span'>) {
  const { parts, setParts, locale, disabled, readOnly, required, invalid, moveFocus } =
    useTimeFieldContext()
  const { period } = parts
  const text = period ? getPeriodText(locale, period) : null

  function setPeriod(next: Period | null) {
    const hour = parts.hour === null ? null : (parts.hour % 12) + (next === 'pm' ? 12 : 0)
    setParts({ ...parts, hour, period: next })
  }
  const toggle = () => setPeriod(period === 'am' ? 'pm' : 'am')

  return (
    <span
      data-slot="time-field-segment"
      data-part="period"
      data-placeholder={period ? undefined : ''}
      role="spinbutton"
      tabIndex={disabled ? undefined : 0}
      aria-label={PART_LABELS.period}
      aria-valuemin={0}
      aria-valuemax={1}
      aria-valuenow={period ? (period === 'am' ? 0 : 1) : undefined}
      aria-valuetext={text ?? '未填写'}
      aria-invalid={invalid || undefined}
      aria-required={required || undefined}
      aria-disabled={disabled || undefined}
      aria-readonly={readOnly || undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!disabled && !readOnly) toggle()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
        const { key, currentTarget } = event
        if (key === 'ArrowLeft') moveFocus(currentTarget, -1)
        else if (key === 'ArrowRight') moveFocus(currentTarget, 1)
        else if (readOnly) return
        else if (key === 'ArrowUp' || key === 'ArrowDown' || key === ' ') toggle()
        else if (key === 'Home' || key.toLowerCase() === 'a') setPeriod('am')
        else if (key === 'End' || key.toLowerCase() === 'p') setPeriod('pm')
        else if (key === 'Backspace' || key === 'Delete') {
          if (period) setPeriod(null)
          else moveFocus(currentTarget, -1)
        } else return
        event.preventDefault()
      }}
      className={cn(
        SEGMENT_CLASS,
        'inline-flex min-w-[calc(2ch+0.5rem)] items-center justify-center whitespace-nowrap select-none',
        !period && 'text-glaze-n500',
        className,
      )}
      {...props}
    >
      {text ?? '--'}
    </span>
  )
}

/** Clears every part; shown only while something is entered. */
export function TimeFieldClear({
  onClick,
  children,
  ...props
}: React.ComponentProps<typeof InputGroupButton>) {
  const { isEmpty, setParts, disabled, readOnly, focusFirst } = useTimeFieldContext()
  if (isEmpty || disabled || readOnly) return null
  return (
    <InputGroupButton
      data-slot="time-field-clear"
      aria-label="清空"
      onClick={(event) => {
        onClick?.(event)
        setParts(EMPTY_PARTS)
        focusFirst()
      }}
      {...props}
    >
      {children ?? <X size={14} weight="bold" />}
    </InputGroupButton>
  )
}
```
