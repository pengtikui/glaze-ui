# ColorPicker

> Picks any color by eye or by typing HEX, RGB, HSL, or OKLCH.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/color-picker
```

- **Registry JSON**: `/r/color-picker.json`
- **Import Path**: `@/components/ui/color-picker`
- **Exports**: `ColorPicker`, `ColorPickerSwatch`, `ColorPickerValue`, `ColorPickerTrigger`, `ColorPickerContent`, `ColorPickerPanel`, `ColorPickerArea`, `ColorPickerHue`, `ColorPickerAlpha`, `ColorPickerInput`, `ColorPickerFormat`, `ColorPickerEyeDropper`, `ColorPickerSwatches`
- **Base UI Primitive**: `@base-ui/react/slider` ([Base UI Docs](https://base-ui.com/react/components/slider))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/color`, `@glaze/color-swatch`, `@glaze/controllable`, `@glaze/input`, `@glaze/motion`, `@glaze/popover`, `@glaze/select`, `@glaze/slider`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Theme, brand, or annotation colors where any color is allowed
- Pasting a color value or picking one from the screen

| Alternative | When to Choose It Instead |
| --- | --- |
| [ColorSwatch](/llms/components/color-swatch.md) | Only a few fixed colors are allowed |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Change saturation on the area, or hue and opacity on the sliders |
| `↑ / ↓` | Change brightness on the area |
| `Shift + ← → ↑ ↓` | Move ten steps at a time |
| `Enter` | Apply the typed color |

## API Reference

### ColorPicker

Extends: `React.ComponentProps<typeof Popover>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Color (controlled). Reads hex, `rgb()`, `hsl()` and `oklch()` |
| `defaultValue?` | `string` | `'#7E84EB'` | Initial color when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: ColorPickerChangeEventDetails) => void` | — | Called while the color changes |
| `onValueCommitted?` | `(value: string, eventDetails: ColorPickerCommitEventDetails) => void` | — | Called once a drag, key press or typed color is done |
| `format?` | `ColorFormat` | `'hex'` | Notation of the value handed to the callbacks and the form |
| `alpha?` | `boolean` | `false` | Allows see-through colors |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | `false` | — |

### ColorPickerSwatch

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### ColorPickerValue

Extends: `Omit<React.ComponentProps<'span'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((value: string) => React.ReactNode)` | — | Replaces the text. A function gets the value |

### ColorPickerTrigger

Extends: `Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `className?` | `string` | — | — |

### ColorPickerContent

Inherits standard Base UI / HTML element props.

### ColorPickerPanel

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### ColorPickerArea

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### ColorPickerHue

Inherits standard Base UI / HTML element props.

### ColorPickerAlpha

Inherits standard Base UI / HTML element props.

### ColorPickerInput

Extends: `Omit<InputProps, 'value' | 'defaultValue'>`

Inherits standard Base UI / HTML element props.

### ColorPickerFormat

Extends: `SelectTriggerProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `formats?` | `readonly ColorFormat[]` | `['hex', 'rgb', 'hsl', 'oklch']` | Notations to choose from |

### ColorPickerEyeDropper

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### ColorPickerSwatches

Extends: `Omit<ColorSwatchGroupProps, 'value' | 'defaultValue' | 'onValueChange' | 'hues'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `colors?` | `readonly string[]` | `DEFAULT_COLORS` | Colors to offer; the nine Glaze hues by default |

### Supporting Types

#### `ColorPickerContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `color` | `Hsva` | Yes |
| `css` | `string` | Yes |
| `text` | `string` | Yes |
| `alpha` | `boolean` | Yes |
| `disabled` | `boolean` | Yes |
| `notation` | `ColorFormat` | Yes |
| `setNotation` | `(notation: ColorFormat) => void` | Yes |
| `change` | `(color: Hsva, eventDetails: ColorPickerChangeEventDetails) => boolean` | Yes |
| `commit` | `(color: Hsva, eventDetails: ColorPickerCommitEventDetails) => void` | Yes |
| `apply` | `(color: Hsva, reason: ColorChangeReason, event: Event \| React.SyntheticEvent) => void` | Yes |

#### `EyeDropperWindow`

| Property | Type | Required |
| --- | --- | --- |
| `EyeDropper` | `new () => { open: () => Promise<{ sRGBHex: string }> }` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present while the popup is open |
| `data-invalid` | Present when the typed text is not a color |
| `data-disabled` | Present when disabled |

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretDown, Eyedropper } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { ColorSwatch, ColorSwatchGroup, type ColorSwatchGroupProps } from '@/components/ui/color-swatch'
import { Input, type InputProps, type InputSize, type InputSurface } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  type PopoverContentProps,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  type SelectTriggerProps,
} from '@/components/ui/select'
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { formatColor, parseColor, type ColorFormat, type Hsva } from '@/lib/color'
import {
  createChangeEventDetails,
  createCommitEventDetails,
  useControllableState,
  type ChangeEventDetails,
  type CommitEventDetails,
} from '@/lib/controllable'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL } from '@/lib/motion'
import { HUE_HEX, HUE_LIST } from '@/lib/tokens'

export type { ColorFormat }

type ColorChangeReason =
  | 'drag'
  | 'track-press'
  | 'keyboard'
  | 'input-change'
  | 'input-blur'
  | 'item-press'
  | 'trigger-press'
  | 'none'
/** `item-press` from the swatches, `trigger-press` from the eyedropper */
export type ColorPickerChangeEventDetails = ChangeEventDetails<ColorChangeReason>
export type ColorPickerCommitEventDetails = CommitEventDetails<ColorChangeReason>

export interface ColorPickerProps extends React.ComponentProps<typeof Popover> {
  /** Color (controlled). Reads hex, `rgb()`, `hsl()` and `oklch()` */
  value?: string
  /** Initial color when uncontrolled */
  defaultValue?: string
  /** Called while the color changes */
  onValueChange?: (value: string, eventDetails: ColorPickerChangeEventDetails) => void
  /** Called once a drag, key press or typed color is done */
  onValueCommitted?: (value: string, eventDetails: ColorPickerCommitEventDetails) => void
  /** Notation of the value handed to the callbacks and the form */
  format?: ColorFormat
  /** Allows see-through colors */
  alpha?: boolean
  /** Identifies the field when a form is submitted */
  name?: string
  disabled?: boolean
}

interface ColorPickerContextValue {
  color: Hsva
  /** Full-strength CSS color for previews */
  css: string
  text: string
  alpha: boolean
  disabled: boolean
  /** Notation shown in the input */
  notation: ColorFormat
  setNotation: (notation: ColorFormat) => void
  /** Returns false when the change was canceled */
  change: (color: Hsva, eventDetails: ColorPickerChangeEventDetails) => boolean
  commit: (color: Hsva, eventDetails: ColorPickerCommitEventDetails) => void
  /** Both at once, for changes made in one step */
  apply: (color: Hsva, reason: ColorChangeReason, event: Event | React.SyntheticEvent) => void
}

const ColorPickerContext = React.createContext<ColorPickerContextValue | null>(null)

function useColorPicker() {
  const context = React.useContext(ColorPickerContext)
  if (!context) throw new Error('ColorPicker parts must be used inside <ColorPicker>.')
  return context
}

const BLACK: Hsva = { h: 0, s: 0, v: 0, a: 1 }

/**
 * Color state shared by the parts; renders no DOM. Put the controls in a ColorPickerPanel,
 * or in ColorPickerContent next to a ColorPickerTrigger to open them in a popup.
 */
export function ColorPicker({
  value: valueProp,
  defaultValue = '#7E84EB',
  onValueChange,
  onValueCommitted,
  format = 'hex',
  alpha = false,
  name,
  disabled = false,
  ...props
}: ColorPickerProps) {
  const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange)
  const [notation, setNotation] = React.useState(format)

  // Text can't hold the hue of a grey or of black, so the full color is kept next to it
  // and read again only when `value` changes from outside.
  const [held, setHeld] = React.useState(() => ({ text: value, color: parseColor(value) ?? BLACK }))
  if (value !== held.text) setHeld({ text: value, color: parseColor(value) ?? held.color })
  const color = alpha ? held.color : { ...held.color, a: 1 }

  const context: ColorPickerContextValue = {
    color,
    css: formatColor(color, 'rgb'),
    text: formatColor(color, format),
    alpha,
    disabled,
    notation,
    setNotation,
    change(next, eventDetails) {
      const text = formatColor(next, format)
      if (text !== value && !setValue(text, eventDetails)) return false
      setHeld({ text, color: next })
      return true
    },
    commit: (next, eventDetails) => onValueCommitted?.(formatColor(next, format), eventDetails),
    apply(next, reason, event) {
      if (context.change(next, createChangeEventDetails(reason, event))) {
        context.commit(next, createCommitEventDetails(reason, event))
      }
    },
  }

  return (
    <ColorPickerContext.Provider value={context}>
      <Popover {...props} />
      {name && <input type="hidden" name={name} value={context.text} disabled={disabled} />}
    </ColorPickerContext.Provider>
  )
}

const CHECKERBOARD =
  'repeating-conic-gradient(var(--glaze-n150) 0 25%, var(--glaze-n0) 0 50%) 50% / 8px 8px'

/** Dot filled with the current color; a checkerboard shows through see-through colors. */
export function ColorPickerSwatch({ className, style, ...props }: React.ComponentProps<'span'>) {
  const { css } = useColorPicker()
  return (
    <span
      data-slot="color-picker-swatch"
      aria-hidden
      className={cn('size-5 shrink-0 rounded-full ring-1 ring-glaze-n900/10 ring-inset', className)}
      style={{ background: `linear-gradient(${css}, ${css}), ${CHECKERBOARD}`, ...style }}
      {...props}
    />
  )
}

export interface ColorPickerValueProps extends Omit<React.ComponentProps<'span'>, 'children'> {
  /** Replaces the text. A function gets the value */
  children?: React.ReactNode | ((value: string) => React.ReactNode)
}

/** Current color as text. */
export function ColorPickerValue({ className, children, ...props }: ColorPickerValueProps) {
  const { text } = useColorPicker()
  return (
    <span data-slot="color-picker-value" className={cn('truncate', className)} {...props}>
      {typeof children === 'function' ? children(text) : (children ?? text)}
    </span>
  )
}

export interface ColorPickerTriggerProps
  extends Omit<React.ComponentProps<typeof PopoverTrigger>, 'className'> {
  /** Background: soft on white cards, white on the page background */
  surface?: InputSurface
  /** Height: sm 32px, md 40px */
  size?: InputSize
  className?: string
}

/** Opens the popup. Shows the color and its text when children is omitted. */
export function ColorPickerTrigger({
  surface = 'soft',
  size = 'md',
  render,
  className,
  children,
  ...props
}: ColorPickerTriggerProps) {
  const { disabled } = useColorPicker()
  return (
    <PopoverTrigger
      data-slot="color-picker-trigger"
      disabled={disabled}
      render={render}
      className={
        render
          ? className
          : cn(
              'inline-flex w-44 cursor-pointer items-center gap-2.5 text-left text-sm font-medium text-glaze-n900 select-none disabled:pointer-events-none disabled:opacity-50',
              size === 'sm' ? 'h-8 px-2' : 'h-10 px-3',
              PILL_CONTROL,
              surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
              className,
            )
      }
      {...props}
    >
      {children ??
        (render ? undefined : (
          <>
            <ColorPickerSwatch />
            <ColorPickerValue className="flex-1" />
            <CaretDown size={14} weight="bold" aria-hidden className="shrink-0 text-glaze-n500" />
          </>
        ))}
    </PopoverTrigger>
  )
}

function DefaultControls() {
  const { alpha } = useColorPicker()
  return (
    <>
      <ColorPickerArea />
      <ColorPickerHue />
      {alpha && <ColorPickerAlpha />}
      <div className="flex items-center gap-1.5">
        <ColorPickerFormat />
        <ColorPickerInput />
        <ColorPickerEyeDropper />
      </div>
    </>
  )
}

/** Popup with the controls. Holds the full set when children is omitted. */
export function ColorPickerContent({ align = 'start', className, children, ...props }: PopoverContentProps) {
  return (
    <PopoverContent
      data-slot="color-picker-content"
      align={align}
      className={cn('w-72 gap-3 p-3', className)}
      {...props}
    >
      {children ?? <DefaultControls />}
    </PopoverContent>
  )
}

/** The controls without a popup. Holds the full set when children is omitted. */
export function ColorPickerPanel({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="color-picker-panel" className={cn('flex w-full flex-col gap-3', className)} {...props}>
      {children ?? <DefaultControls />}
    </div>
  )
}

const THUMB =
  'size-5 rounded-full border-3 border-glaze-on-accent shadow-glaze-knob outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500'

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const percent = (value: number) => `${Math.round(value * 100)}%`

/** Saturation from left to right, brightness from bottom to top. Arrow keys move the handle, with Shift in bigger steps. */
export function ColorPickerArea({ className, style, ...props }: React.ComponentProps<'div'>) {
  const { color, css, disabled, change, commit, apply } = useColorPicker()
  const thumbRef = React.useRef<HTMLDivElement>(null)

  function pick(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const next = {
      ...color,
      s: clamp((event.clientX - box.left) / box.width),
      v: 1 - clamp((event.clientY - box.top) / box.height),
    }
    change(next, createChangeEventDetails('drag', event))
    return next
  }

  return (
    <div
      data-slot="color-picker-area"
      data-disabled={disabled ? '' : undefined}
      className={cn(
        'relative h-40 w-full cursor-crosshair touch-none rounded-inner select-none data-disabled:pointer-events-none data-disabled:opacity-50',
        className,
      )}
      style={{
        background: `linear-gradient(to top, black, transparent), linear-gradient(to right, white, transparent), hsl(${color.h} 100% 50%)`,
        ...style,
      }}
      {...mergeProps<'div'>(
        {
          onPointerDown(event) {
            if (event.button !== 0) return
            event.preventDefault()
            event.currentTarget.setPointerCapture(event.pointerId)
            thumbRef.current?.focus({ preventScroll: true })
            pick(event)
          },
          onPointerMove(event) {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) pick(event)
          },
          onPointerUp(event) {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
            commit(pick(event), createCommitEventDetails('drag', event))
          },
        },
        props,
      )}
    >
      <div
        ref={thumbRef}
        data-slot="color-picker-area-thumb"
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label="饱和度和亮度"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(color.s * 100)}
        aria-valuetext={`饱和度 ${percent(color.s)}，亮度 ${percent(color.v)}`}
        aria-disabled={disabled || undefined}
        className={cn(THUMB, 'absolute -translate-x-1/2 -translate-y-1/2')}
        style={{ left: percent(color.s), top: percent(1 - color.v), background: css }}
        onKeyDown={(event) => {
          const step = event.shiftKey ? 0.1 : 0.01
          const moves: Record<string, [number, number]> = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, step],
            ArrowDown: [0, -step],
          }
          const move = moves[event.key]
          if (!move || disabled) return
          event.preventDefault()
          apply({ ...color, s: clamp(color.s + move[0]), v: clamp(color.v + move[1]) }, 'keyboard', event)
        }}
      />
    </div>
  )
}

type ColorSliderProps = Omit<
  React.ComponentProps<typeof Slider>,
  'value' | 'defaultValue' | 'onValueChange' | 'onValueCommitted' | 'min' | 'max' | 'hue' | 'children'
>

interface ChannelSliderProps extends ColorSliderProps {
  max: number
  value: number
  toColor: (value: number) => Hsva
  track: string
  thumb: string
  thumbLabel: string
  valueText: (value: number) => string
}

function ChannelSlider({ max, value, toColor, track, thumb, thumbLabel, valueText, ...props }: ChannelSliderProps) {
  const { disabled, change, commit } = useColorPicker()
  return (
    <Slider
      min={0}
      max={max}
      value={value}
      disabled={disabled}
      thumbAlignment="edge"
      onValueChange={(next, eventDetails) => change(toColor(next as number), eventDetails)}
      onValueCommitted={(next, eventDetails) => commit(toColor(next as number), eventDetails)}
      {...props}
    >
      <SliderControl className="h-5">
        <SliderTrack className="h-3" style={{ background: track }}>
          <SliderThumb
            aria-label={thumbLabel}
            getAriaValueText={(_, next) => valueText(next)}
            className={THUMB}
            style={{ background: thumb }}
          />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}

/** Hue, around the color wheel. */
export function ColorPickerHue(props: ColorSliderProps) {
  const { color } = useColorPicker()
  return (
    <ChannelSlider
      data-slot="color-picker-hue"
      max={359}
      value={Math.min(Math.round(color.h), 359)}
      toColor={(h) => ({ ...color, h })}
      track="linear-gradient(to right in hsl longer hue, hsl(0 100% 50%), hsl(359 100% 50%))"
      thumb={`hsl(${color.h} 100% 50%)`}
      thumbLabel="色相"
      valueText={(h) => `${h}°`}
      {...props}
    />
  )
}

/** Opacity; needs `alpha` on ColorPicker. */
export function ColorPickerAlpha(props: ColorSliderProps) {
  const { color } = useColorPicker()
  const solid = formatColor({ ...color, a: 1 }, 'rgb')
  return (
    <ChannelSlider
      data-slot="color-picker-alpha"
      max={100}
      value={Math.round(color.a * 100)}
      toColor={(a) => ({ ...color, a: a / 100 })}
      track={`linear-gradient(to right, transparent, ${solid}), ${CHECKERBOARD}`}
      thumb={solid}
      thumbLabel="不透明度"
      valueText={(a) => `${a}%`}
      {...props}
    />
  )
}

/** Text field for the color. Takes any notation; Enter or leaving the field applies it. */
export function ColorPickerInput({ size = 'sm', className, ...props }: Omit<InputProps, 'value' | 'defaultValue'>) {
  const { color, notation, disabled, alpha, apply } = useColorPicker()
  const [draft, setDraft] = React.useState<string | null>(null)
  const invalid = draft !== null && !parseColor(draft)

  function save(reason: 'keyboard' | 'input-blur', event: React.SyntheticEvent) {
    const next = draft === null ? null : parseColor(draft)
    if (next) apply(alpha ? next : { ...next, a: 1 }, reason, event)
    setDraft(null)
  }

  return (
    <Input
      data-slot="color-picker-input"
      aria-label="颜色值"
      size={size}
      spellCheck={false}
      autoComplete="off"
      disabled={disabled}
      {...mergeProps<typeof Input>(
        {
          onValueChange: setDraft,
          onFocus: (event) => event.currentTarget.select(),
          onBlur: (event) => save('input-blur', event),
          onKeyDown(event) {
            if (event.key === 'Enter') {
              event.preventDefault()
              save('keyboard', event)
            } else if (event.key === 'Escape' && draft !== null) {
              event.stopPropagation()
              setDraft(null)
            }
          },
        },
        props,
      )}
      value={draft ?? formatColor(color, notation)}
      data-invalid={invalid ? '' : undefined}
      aria-invalid={invalid || undefined}
      className={cn('min-w-0 flex-1 px-3', className)}
    />
  )
}

const FORMAT_LABELS: Record<ColorFormat, string> = {
  hex: 'HEX',
  rgb: 'RGB',
  hsl: 'HSL',
  oklch: 'OKLCH',
}

export interface ColorPickerFormatProps extends SelectTriggerProps {
  /** Notations to choose from */
  formats?: readonly ColorFormat[]
}

/** Picks the notation shown in ColorPickerInput; the value keeps ColorPicker's `format`. */
export function ColorPickerFormat({
  formats = ['hex', 'rgb', 'hsl', 'oklch'],
  size = 'sm',
  className,
  ...props
}: ColorPickerFormatProps) {
  const { notation, setNotation, disabled } = useColorPicker()
  return (
    <Select items={FORMAT_LABELS} value={notation} onValueChange={(next) => next && setNotation(next)} disabled={disabled}>
      <SelectTrigger
        data-slot="color-picker-format"
        aria-label="颜色格式"
        size={size}
        className={cn('w-auto shrink-0 gap-1 px-3', className)}
        {...props}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {formats.map((id) => (
          <SelectItem key={id} value={id}>
            {FORMAT_LABELS[id]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

interface EyeDropperWindow extends Window {
  EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> }
}

const subscribeToNothing = () => () => {}

/** Picks a color from anywhere on the screen. Hidden in browsers without an eyedropper. */
export function ColorPickerEyeDropper({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { color, disabled, apply } = useColorPicker()
  const supported = React.useSyncExternalStore(
    subscribeToNothing,
    () => 'EyeDropper' in window,
    () => false,
  )
  if (!supported) return null

  return (
    <Button
      data-slot="color-picker-eye-dropper"
      variant="soft"
      size="icon"
      aria-label="从屏幕取色"
      disabled={disabled}
      className={cn('size-8 shrink-0', className)}
      {...mergeProps<typeof Button>(
        {
          async onClick(event) {
            const EyeDropper = (window as EyeDropperWindow).EyeDropper
            // Rejects when the person presses Escape
            const result = EyeDropper && (await new EyeDropper().open().catch(() => null))
            const picked = result && parseColor(result.sRGBHex)
            if (picked) apply({ ...picked, a: color.a }, 'trigger-press', event)
          },
        },
        props,
      )}
    >
      {children ?? <Eyedropper size={16} aria-hidden />}
    </Button>
  )
}

export interface ColorPickerSwatchesProps
  extends Omit<ColorSwatchGroupProps, 'value' | 'defaultValue' | 'onValueChange' | 'hues'> {
  /** Colors to offer; the nine Glaze hues by default */
  colors?: readonly string[]
}

const DEFAULT_COLORS = HUE_LIST.map(({ id }) => HUE_HEX.light[id as keyof typeof HUE_HEX.light][500])

/** Ready-made colors. Put ColorSwatch inside to name them or lay them out yourself. */
export function ColorPickerSwatches({
  colors = DEFAULT_COLORS,
  size = 'sm',
  className,
  children,
  ...props
}: ColorPickerSwatchesProps) {
  const { color, disabled, apply } = useColorPicker()
  const current = formatColor(color)
  const toHex = (text: string) => formatColor(parseColor(text) ?? BLACK)

  return (
    <ColorSwatchGroup
      data-slot="color-picker-swatches"
      aria-label="常用颜色"
      size={size}
      disabled={disabled}
      value={colors.find((option) => toHex(option) === current) ?? ''}
      onValueChange={(next, eventDetails) => {
        const picked = parseColor(next)
        if (picked) apply(picked, 'item-press', eventDetails.event)
      }}
      className={cn('gap-1.5', className)}
      {...props}
    >
      {children ??
        colors.map((option) => (
          <ColorSwatch key={option} value={option} color={option} aria-label={option} />
        ))}
    </ColorSwatchGroup>
  )
}
```
