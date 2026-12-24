# ScrubSlider

> Row that is a slider end to end, with a number you can also type.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/scrub-slider
```

- **Registry JSON**: `/r/scrub-slider.json`
- **Import Path**: `@/components/ui/scrub-slider`
- **Exports**: `ScrubSlider`, `ScrubSliderLabel`, `ScrubSliderValue`, `ScrubSliderInput`, `ScrubSliderTicks`, `ScrubSliderGroup`
- **Base UI Primitive**: `@base-ui/react/slider` ([Base UI Docs](https://base-ui.com/react/components/slider))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Rows of numbers in a settings panel, with the name, value, and slider on one line
- Values tuned by watching the result, with an exact number typed now and then

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider](/llms/components/slider.md) | You need tick labels, a two-ended range, or a label on its own line |
| [NumberField](/llms/components/number-field.md) | Exact numbers are typed most of the time |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Lower or raise the value by one step |
| `Shift + ← / →` | Move ten steps at a time |
| `Home / End` | Go to the lowest or highest value |
| `Enter` | Start typing in ScrubSliderInput; Enter again saves and Esc cancels |

- **Reduced Motion**: The row no longer stretches when dragged past its ends

## API Reference

### ScrubSlider

Extends: `Omit<
    BaseSlider.Root.Props<number>,
    'orientation' | 'thumbAlignment' | 'thumbCollisionBehavior' | 'minStepsBetweenValues' | 'className' | 'style'
  >`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | — | Color of the fill and the handle |
| `size?` | `ScrubSliderSize` | — | Height: sm 32px, md 40px |
| `surface?` | `ScrubSliderSurface` | — | Background: soft on white cards, white on the page background |
| `className?` | `string` | — | — |
| `style?` | `React.CSSProperties` | — | — |
| `ref?` | `React.Ref<HTMLDivElement>` | — | — |

### ScrubSliderLabel

Extends: `React.ComponentProps<typeof BaseSlider.Label>`

Inherits standard Base UI / HTML element props.

### ScrubSliderValue

Extends: `React.ComponentProps<typeof BaseSlider.Value>`

Inherits standard Base UI / HTML element props.

### ScrubSliderInput

Extends: `Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name' | 'type'>`

Inherits standard Base UI / HTML element props.

### ScrubSliderTicks

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count?` | `number` | `10` | Number of equal parts the row is divided into |

### ScrubSliderGroup

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `ScrubSliderSize` | `'md'` | Height of every row inside: sm 32px, md 40px |
| `surface?` | `ScrubSliderSurface` | — | Background of every row inside |
| `hue?` | `Hue` | — | Color of every row inside |

### Supporting Types

#### `ScrubSliderContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `size` | `ScrubSliderSize` | Yes |
| `format` | `Intl.NumberFormatOptions` | No |
| `locale` | `Intl.LocalesArgument` | No |
| `disabled` | `boolean` | Yes |
| `rangeRef` | `React.RefObject<HTMLInputElement \| null>` | Yes |
| `textRef` | `React.RefObject<HTMLInputElement \| null>` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present while dragging |
| `data-editing` | Present on ScrubSliderInput while the number is being typed |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--scrub-fill`
- `--scrub-handle`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { cn } from 'cn'
import { useMergedRefs } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type ScrubSliderSize = 'sm' | 'md'
export type ScrubSliderSurface = 'soft' | 'white'

export interface ScrubSliderProps
  extends Omit<
    BaseSlider.Root.Props<number>,
    'orientation' | 'thumbAlignment' | 'thumbCollisionBehavior' | 'minStepsBetweenValues' | 'className' | 'style'
  > {
  /** Color of the fill and the handle */
  hue?: Hue
  /** Height: sm 32px, md 40px */
  size?: ScrubSliderSize
  /** Background: soft on white cards, white on the page background */
  surface?: ScrubSliderSurface
  className?: string
  style?: React.CSSProperties
  ref?: React.Ref<HTMLDivElement>
}

interface ScrubSliderContextValue {
  size: ScrubSliderSize
  format?: Intl.NumberFormatOptions
  locale?: Intl.LocalesArgument
  disabled: boolean
  /** The slider's own range input: it clamps, snaps to the step, and carries the form value */
  rangeRef: React.RefObject<HTMLInputElement | null>
  /** ScrubSliderInput, when there is one */
  textRef: React.RefObject<HTMLInputElement | null>
}

const ScrubSliderContext = React.createContext<ScrubSliderContextValue | null>(null)

function useScrubSliderContext() {
  const context = React.useContext(ScrubSliderContext)
  if (!context) throw new Error('ScrubSlider parts must be used inside <ScrubSlider>.')
  return context
}

const ScrubSliderGroupContext = React.createContext<Pick<
  ScrubSliderProps,
  'size' | 'surface' | 'hue'
> | null>(null)

const ROW_SIZE: Record<ScrubSliderSize, string> = {
  sm: 'h-8 px-3.5',
  md: 'h-10 px-4',
}

const ROW_SURFACE: Record<ScrubSliderSurface, string> = {
  soft: 'bg-glaze-n25 hover:bg-glaze-n50',
  white: 'bg-glaze-n0 hover:bg-glaze-n25',
}

/** How far the row stretches when dragged past either end (px) */
const MAX_STRETCH = 8

/**
 * One-row number control: the whole row is the track, with the label and value on top.
 * Put ScrubSliderLabel inside, with ScrubSliderInput or ScrubSliderValue after it.
 */
export function ScrubSlider({
  hue: hueProp,
  size: sizeProp,
  surface: surfaceProp,
  format,
  locale,
  disabled = false,
  className,
  style,
  children,
  ...props
}: ScrubSliderProps) {
  const group = React.useContext(ScrubSliderGroupContext)
  const hue = hueProp ?? group?.hue ?? 'accent'
  const size = sizeProp ?? group?.size ?? 'md'
  const surface = surfaceProp ?? group?.surface ?? 'soft'

  const rangeRef = React.useRef<HTMLInputElement>(null)
  const textRef = React.useRef<HTMLInputElement>(null)
  const controlRef = React.useRef<HTMLDivElement>(null)

  const context = React.useMemo<ScrubSliderContextValue>(
    () => ({ size, format, locale, disabled, rangeRef, textRef }),
    [size, format, locale, disabled],
  )

  // Past either end the value can't follow the pointer, so the row gives a little instead.
  function startStretch(event: React.PointerEvent<HTMLDivElement>) {
    const control = controlRef.current
    if (!control || disabled || event.button !== 0) return
    const { left, right, width } = control.getBoundingClientRect()
    const onMove = (move: PointerEvent) => {
      const over = move.clientX > right ? move.clientX - right : Math.min(move.clientX - left, 0)
      const stretch = MAX_STRETCH * (1 - Math.exp(-Math.abs(over) / 60))
      control.style.transition = 'none'
      control.style.transformOrigin = over < 0 ? 'right' : 'left'
      control.style.transform = stretch > 0.1 ? `scaleX(${1 + stretch / width})` : ''
    }
    const onEnd = () => {
      control.style.transition = ''
      control.style.transform = ''
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onEnd)
      window.removeEventListener('pointercancel', onEnd)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onEnd)
    window.addEventListener('pointercancel', onEnd)
  }

  return (
    <ScrubSliderContext.Provider value={context}>
      <BaseSlider.Root<number>
        data-slot="scrub-slider"
        data-size={size}
        thumbAlignment="edge"
        format={format}
        locale={locale}
        disabled={disabled}
        className={cn('w-full data-disabled:opacity-50', className)}
        style={
          {
            '--scrub-fill': HUE_PALETTES[hue][100],
            '--scrub-handle': HUE_PALETTES[hue][500],
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        <BaseSlider.Control
          ref={controlRef}
          data-slot="scrub-slider-control"
          onPointerDown={startStretch}
          className={cn(
            'group/scrub relative flex w-full cursor-ew-resize touch-pan-y items-center overflow-hidden rounded-full select-none',
            'transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none',
            // Drawn over the fill, which would hide a ring on the row itself
            'after:pointer-events-none after:absolute after:inset-0 after:z-2 after:rounded-[inherit] has-[input[type=range]:focus-visible]:after:ring-2 has-[input[type=range]:focus-visible]:after:ring-glaze-accent-500 has-[input[type=range]:focus-visible]:after:ring-inset',
            'data-disabled:cursor-not-allowed',
            ROW_SIZE[size],
            ROW_SURFACE[surface],
          )}
        >
          <BaseSlider.Track data-slot="scrub-slider-track" className="absolute! inset-0">
            <BaseSlider.Indicator
              data-slot="scrub-slider-indicator"
              className="rounded-r-control bg-(--scrub-fill) transition-[width] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-dragging:transition-none motion-reduce:transition-none"
              // Ends past the handle instead of under its center, so the fill covers the row at the maximum
              style={{ width: 'calc(var(--start-position) + 0.5rem)', height: '100%' }}
            />
            <BaseSlider.Thumb
              data-slot="scrub-slider-thumb"
              inputRef={rangeRef}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || !textRef.current) return
                event.preventDefault()
                textRef.current.focus()
              }}
              className="flex h-full w-4 items-center justify-center transition-[inset-inline-start] duration-150 ease-[cubic-bezier(0.2,0,0,1)] outline-none data-dragging:transition-none motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className={cn(
                  // Hidden at rest, where it would cut through the label or the value
                  'w-0.75 rounded-full bg-(--scrub-handle) opacity-0 transition-[height,opacity] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
                  'group-hover/scrub:opacity-100 group-data-dragging/scrub:opacity-100 group-has-[input[type=range]:focus-visible]/scrub:opacity-100',
                  size === 'sm'
                    ? 'h-3 group-hover/scrub:h-3.5 group-data-dragging/scrub:h-4.5'
                    : 'h-4 group-hover/scrub:h-5 group-data-dragging/scrub:h-6',
                )}
              />
            </BaseSlider.Thumb>
          </BaseSlider.Track>
          <div
            data-slot="scrub-slider-content"
            className="pointer-events-none relative z-1 flex min-w-0 flex-1 items-center gap-2"
          >
            {children}
          </div>
        </BaseSlider.Control>
      </BaseSlider.Root>
    </ScrubSliderContext.Provider>
  )
}

/** Names the slider. Takes an icon before the text. */
export function ScrubSliderLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Label>) {
  return (
    <BaseSlider.Label
      data-slot="scrub-slider-label"
      className={cn(
        'flex min-w-0 flex-1 items-center gap-2 truncate text-sm font-medium text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}

/** Reads what was typed, with or without the unit, in the locale's own notation. */
function parseNumber(text: string, format?: Intl.NumberFormatOptions, locale?: Intl.LocalesArgument) {
  const decimal =
    new Intl.NumberFormat(locale).formatToParts(1.5).find(({ type }) => type === 'decimal')?.value ?? '.'
  const [whole = '', ...fraction] = text.normalize('NFKC').replace(/[^\d.,-]/g, '').split(decimal)
  const number = Number.parseFloat(`${whole.replace(/[.,]/g, '')}.${fraction.join('')}`)
  if (!Number.isFinite(number)) return null
  return format?.style === 'percent' ? number / 100 : number
}

/** Sets the value the way dragging does, so React, Field and forms see a change event. */
function changeRangeValue(input: HTMLInputElement, value: number) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, String(value))
  input.dispatchEvent(new Event('input', { bubbles: true }))
}

/** Current value as text. Pass a function as children to change it. */
export function ScrubSliderValue({ className, ...props }: React.ComponentProps<typeof BaseSlider.Value>) {
  return (
    <BaseSlider.Value
      data-slot="scrub-slider-value"
      className={cn('shrink-0 text-sm font-medium text-glaze-n900 tabular-nums', className)}
      {...props}
    />
  )
}

export interface ScrubSliderInputProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'name' | 'type'> {}

/** Current value that can also be typed: click it, or press Enter on the slider. Enter saves, Escape cancels. */
export function ScrubSliderInput(props: ScrubSliderInputProps) {
  return (
    <BaseSlider.Value
      render={({ children }, { values }) => (
        <ValueTextInput {...props} value={values[0]} text={String(children)} />
      )}
    />
  )
}

/** Width of the text in `ch`: a digit is one, letters and signs such as % need more, Chinese takes two. */
const measure = (text: string) =>
  Array.from(text).reduce(
    (width, char) => width + (char > '\u2e80' ? 2 : /[\d.,\s-]/.test(char) ? 1 : 1.6),
    0,
  )

function ValueTextInput({
  value,
  text,
  className,
  style,
  ref,
  ...props
}: ScrubSliderInputProps & { value: number; text: string }) {
  const { format, locale, disabled, rangeRef, textRef } = useScrubSliderContext()
  const mergedRef = useMergedRefs(textRef, ref)
  const [draft, setDraft] = React.useState<string | null>(null)
  const cancelled = React.useRef(false)
  const editing = draft !== null

  // Base UI listens for touchstart on the row itself; keep a tap on the value from moving the slider.
  React.useEffect(() => {
    const input = textRef.current
    if (!input) return
    const stop = (event: TouchEvent) => event.stopPropagation()
    input.addEventListener('touchstart', stop, { passive: true })
    return () => input.removeEventListener('touchstart', stop)
  }, [textRef])

  React.useLayoutEffect(() => {
    if (editing) textRef.current?.select()
  }, [editing, textRef])

  function startEditing() {
    const shown = format?.style === 'percent' ? value * 100 : value
    // Trims floating-point tails such as 28.000000000000004
    setDraft(new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 6 }).format(shown))
  }

  function stopEditing() {
    const next = draft === null || cancelled.current ? null : parseNumber(draft, format, locale)
    if (next !== null && rangeRef.current) changeRangeValue(rangeRef.current, next)
    cancelled.current = false
    setDraft(null)
  }

  return (
    <input
      ref={mergedRef}
      data-slot="scrub-slider-input"
      data-editing={editing ? '' : undefined}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      aria-label="输入数值"
      // The keyboard gets here with Enter on the slider, without a second tab stop
      tabIndex={-1}
      disabled={disabled}
      {...mergeProps<'input'>(
        {
          onFocus: startEditing,
          onBlur: stopEditing,
          onPointerDown: (event) => event.stopPropagation(),
          onKeyDown(event) {
            // Arrow keys belong to the text field here, not to the slider around it
            event.stopPropagation()
            if (event.nativeEvent.isComposing || (event.key !== 'Enter' && event.key !== 'Escape')) return
            event.preventDefault()
            cancelled.current = event.key === 'Escape'
            rangeRef.current?.focus()
          },
        },
        props,
      )}
      value={draft ?? text}
      onChange={(event) => setDraft(event.currentTarget.value)}
      style={{ width: `calc(${Math.max(measure(text), measure(draft ?? ''))}ch + 0.75rem)`, ...style }}
      className={cn(
        'pointer-events-auto -mr-1.5 max-w-1/2 min-w-0 shrink-0 cursor-text rounded-thumb bg-transparent px-1.5 py-0.5 text-right text-sm font-medium text-glaze-n900 tabular-nums outline-none transition-colors duration-150 select-text',
        'hover:bg-glaze-n900/6 disabled:pointer-events-none data-editing:bg-glaze-n0 data-editing:ring-2 data-editing:ring-glaze-accent-500',
        className,
      )}
    />
  )
}

export interface ScrubSliderTicksProps extends React.ComponentProps<'span'> {
  /** Number of equal parts the row is divided into */
  count?: number
}

/** Tick marks along the bottom edge. Decorative. */
export function ScrubSliderTicks({ count = 10, className, ...props }: ScrubSliderTicksProps) {
  return (
    <span
      data-slot="scrub-slider-ticks"
      aria-hidden="true"
      className={cn('absolute inset-x-0 -bottom-2 flex justify-between px-1', className)}
      {...props}
    >
      {Array.from({ length: count + 1 }, (_, index) => (
        <span key={index} className="h-1 w-px rounded-full bg-glaze-n900/20" />
      ))}
    </span>
  )
}

export interface ScrubSliderGroupProps extends React.ComponentProps<'div'> {
  /** Height of every row inside: sm 32px, md 40px */
  size?: ScrubSliderSize
  /** Background of every row inside */
  surface?: ScrubSliderSurface
  /** Color of every row inside */
  hue?: Hue
}

/** Stack of rows sharing the same size, background and color. */
export function ScrubSliderGroup({
  size = 'md',
  surface,
  hue,
  className,
  ...props
}: ScrubSliderGroupProps) {
  const context = React.useMemo(() => ({ size, surface, hue }), [size, surface, hue])
  return (
    <ScrubSliderGroupContext.Provider value={context}>
      <div
        data-slot="scrub-slider-group"
        role="group"
        className={cn('flex w-full flex-col', size === 'sm' ? 'gap-1.5' : 'gap-2', className)}
        {...props}
      />
    </ScrubSliderGroupContext.Provider>
  )
}
```
