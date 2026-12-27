import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { mergeProps } from '@base-ui/react/merge-props'
import type { Select as BaseSelect } from '@base-ui/react/select'
import { CaretDownIcon, EyedropperIcon } from '@phosphor-icons/react'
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
import {
  COLOR_CHANNELS,
  formatColor,
  fromColorChannels,
  getColorChannels,
  getColorChannelSpec,
  parseColor,
  type ColorChannel,
  type ColorChannelSpec,
  type ColorFormat,
  type Hsva,
} from '@/lib/color'
import {
  createChangeEventDetails,
  createCommitEventDetails,
  useControllableState,
  type ChangeEventDetails,
  type CommitEventDetails,
} from '@/lib/controllable'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL } from '@/lib/motion'
import { HUE_HEX, HUE_LIST } from '@/lib/tokens'

export type { ColorChannel, ColorFormat }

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
/** `item-press` when a notation is picked in ColorPickerFormat */
export type ColorPickerFormatChangeEventDetails = BaseSelect.Root.ChangeEventDetails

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
  valueFormat?: ColorFormat
  /** Notation the fields show (controlled); ColorPickerFormat lets the person change it */
  format?: ColorFormat
  /** Notation the fields show at first when uncontrolled; `valueFormat` when omitted */
  defaultFormat?: ColorFormat
  /** Called when the person picks another notation in ColorPickerFormat */
  onFormatChange?: (format: ColorFormat, eventDetails: ColorPickerFormatChangeEventDetails) => void
  /** Allows see-through colors */
  alpha?: boolean
  /** Identifies the field when a form is submitted */
  name?: string
  /** Disables the trigger, the controls and the form field */
  disabled?: boolean
}

/** Numbers typed into the channel fields of one notation */
interface TypedChannels {
  format: ColorChannelSpec['format']
  values: readonly number[]
}

interface ColorPickerContextValue {
  color: Hsva
  /** Full-strength CSS color for previews */
  css: string
  text: string
  alpha: boolean
  disabled: boolean
  /** Notation shown in the fields */
  format: ColorFormat
  setFormat: (format: ColorFormat, eventDetails: ColorPickerFormatChangeEventDetails) => boolean
  /** The three numbers of the color in a notation: the typed ones while they still stand for it */
  channels: (format: ColorChannelSpec['format']) => readonly number[]
  /** Returns false when the change was canceled. `typed` are the channel numbers behind the color */
  change: (color: Hsva, eventDetails: ColorPickerChangeEventDetails, typed?: TypedChannels) => boolean
  commit: (color: Hsva, eventDetails: ColorPickerCommitEventDetails) => void
  /** Both at once, for changes made in one step */
  apply: (color: Hsva, reason: ColorChangeReason, event: Event | React.SyntheticEvent, typed?: TypedChannels) => void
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
  valueFormat = 'hex',
  format: formatProp,
  defaultFormat = valueFormat,
  onFormatChange,
  alpha = false,
  name,
  disabled = false,
  ...props
}: ColorPickerProps) {
  const [value, setValue] = useControllableState(valueProp, defaultValue, onValueChange)
  const [format, setFormat] = useControllableState(formatProp, defaultFormat, onFormatChange)

  // Text can't hold the hue of a grey or of black, so the full color is kept next to it
  // and read again only when `value` changes from outside. Numbers typed into the channel fields
  // are kept the same way: white has no saturation left, and OKLCH can name colors a screen can't show.
  const [held, setHeld] = React.useState<{ text: string; color: Hsva; typed?: TypedChannels }>(() => ({
    text: value,
    color: parseColor(value) ?? BLACK,
  }))
  if (value !== held.text) setHeld({ text: value, color: parseColor(value) ?? held.color })
  const color = alpha ? held.color : { ...held.color, a: 1 }

  const context: ColorPickerContextValue = {
    color,
    css: formatColor(color, 'rgb'),
    text: formatColor(color, valueFormat),
    alpha,
    disabled,
    format,
    setFormat,
    channels: (space) => (held.typed?.format === space ? held.typed.values : getColorChannels(color, space)),
    change(next, eventDetails, typed) {
      const text = formatColor(next, valueFormat)
      if (text !== value && !setValue(text, eventDetails)) return false
      setHeld({ text, color: next, typed })
      return true
    },
    commit: (next, eventDetails) => onValueCommitted?.(formatColor(next, valueFormat), eventDetails),
    apply(next, reason, event, typed) {
      if (context.change(next, createChangeEventDetails(reason, event), typed)) {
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
  /** Class names added to the root element */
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
              'inline-flex w-44 cursor-pointer items-center gap-2.5 text-start text-sm font-medium text-glaze-n900 select-none disabled:pointer-events-none disabled:opacity-50',
              size === 'sm' ? 'h-8 px-2' : 'h-10 px-3',
              PILL_CONTROL,
              surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
              className,
            )
      }
      {...props}
      aria-label={render || children != null ? props['aria-label'] : undefined}
    >
      {children ??
        (render ? undefined : (
          <>
            {props['aria-label'] && <span className="sr-only">{props['aria-label']}</span>}
            <ColorPickerSwatch />
            <ColorPickerValue className="flex-1" />
            <CaretDownIcon size={14} weight="bold" aria-hidden className="shrink-0 text-glaze-n500" />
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
  const direction = useDirection()
  return (
    <ChannelSlider
      data-slot="color-picker-hue"
      max={359}
      value={Math.min(Math.round(color.h), 359)}
      toColor={(h) => ({ ...color, h })}
      track={`linear-gradient(to ${direction === 'rtl' ? 'left' : 'right'} in hsl longer hue, hsl(0 100% 50%), hsl(359 100% 50%))`}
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
  const direction = useDirection()
  const solid = formatColor({ ...color, a: 1 }, 'rgb')
  return (
    <ChannelSlider
      data-slot="color-picker-alpha"
      max={100}
      value={Math.round(color.a * 100)}
      toColor={(a) => ({ ...color, a: a / 100 })}
      track={`linear-gradient(to ${direction === 'rtl' ? 'left' : 'right'}, transparent, ${solid}), ${CHECKERBOARD}`}
      thumb={solid}
      thumbLabel="不透明度"
      valueText={(a) => `${a}%`}
      {...props}
    />
  )
}

export interface ColorPickerInputProps extends Omit<InputProps, 'value' | 'defaultValue'> {
  /** Notation the color is shown in; ColorPicker's `format` when omitted */
  format?: ColorFormat
}

/** Text field for the whole color. Takes any notation; Enter or leaving the field applies it. */
export function ColorPickerInput({ format: formatProp, size = 'sm', className, ...props }: ColorPickerInputProps) {
  const { color, format, disabled, alpha, apply } = useColorPicker()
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
      dir="ltr"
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
      value={draft ?? formatColor(color, formatProp ?? format)}
      data-invalid={invalid ? '' : undefined}
      aria-invalid={invalid || undefined}
      className={cn('min-w-0 px-3', className)}
    />
  )
}

const CHANNEL_NAMES: Record<ColorChannel, string> = {
  red: '红色',
  green: '绿色',
  blue: '蓝色',
  hue: '色相',
  saturation: '饱和度',
  lightness: '亮度',
  chroma: '色度',
  alpha: '不透明度',
}

const CHANNEL_LETTERS: Record<ColorChannel, string> = {
  red: 'R',
  green: 'G',
  blue: 'B',
  hue: 'H',
  saturation: 'S',
  lightness: 'L',
  chroma: 'C',
  alpha: 'A',
}

/** Notation of the ColorPickerChannels around a field */
const ChannelFormatContext = React.createContext<ColorFormat | undefined>(undefined)

export interface ColorPickerChannelInputProps extends Omit<InputProps, 'value' | 'defaultValue'> {
  /** Number of the color this field edits */
  channel: ColorChannel
  /** Notation the number is written in; that of the ColorPickerChannels around it, then ColorPicker's `format`, when omitted */
  format?: ColorFormat
}

/**
 * Field for one number of the color, such as red or hue. Typing changes the color right away;
 * the up and down arrows step it, with Shift in bigger steps. The opacity field needs `alpha` on ColorPicker.
 */
export function ColorPickerChannelInput({
  channel,
  format: formatProp,
  size = 'sm',
  className,
  ...props
}: ColorPickerChannelInputProps) {
  const { color, format, alpha, disabled, channels, change, commit, apply } = useColorPicker()
  const groupFormat = React.useContext(ChannelFormatContext)
  const spec = getColorChannelSpec(channel, formatProp ?? groupFormat ?? format)
  const numbers = channels(spec.format)
  const rounded = Number((channel === 'alpha' ? color.a * 100 : numbers[spec.index]).toFixed(spec.digits))
  const value = channel === 'hue' ? rounded % 360 : rounded
  const [draft, setDraft] = React.useState<string | null>(null)
  // Color from before typing started; Escape goes back to it
  const origin = React.useRef<Hsva | null>(null)
  const typed = draft === null ? value : Number.parseFloat(draft)
  const invalid = Number.isNaN(typed)
  const off = disabled || (channel === 'alpha' && !alpha)

  /** The color with this field at `amount`, and the numbers that give it. Hues wrap around, the rest stops at its range. */
  function at(amount: number): [Hsva, TypedChannels?] {
    const next = channel === 'hue' ? ((amount % 360) + 360) % 360 : Math.min(Math.max(amount, 0), spec.max)
    if (channel === 'alpha') return [{ ...color, a: next / 100 }]
    const values = numbers.map((current, index) => (index === spec.index ? next : current))
    return [fromColorChannels(values, spec.format, color), { format: spec.format, values }]
  }

  function finish(reason: 'keyboard' | 'input-blur', event: React.SyntheticEvent) {
    if (origin.current) commit(color, createCommitEventDetails(reason, event))
    origin.current = null
    setDraft(null)
  }

  return (
    <Input
      data-slot="color-picker-channel-input"
      role="spinbutton"
      aria-label={CHANNEL_NAMES[channel]}
      aria-valuemin={0}
      aria-valuemax={spec.max}
      aria-valuenow={value}
      inputMode={spec.digits ? 'decimal' : 'numeric'}
      size={size}
      autoComplete="off"
      disabled={off}
      {...mergeProps<typeof Input>(
        {
          onValueChange(text, eventDetails) {
            setDraft(text)
            const amount = Number.parseFloat(text)
            if (Number.isNaN(amount)) return
            const start = origin.current ?? color
            const [next, kept] = at(amount)
            if (change(next, createChangeEventDetails('input-change' as const, eventDetails.event), kept)) {
              origin.current = start
            }
          },
          onFocus: (event) => event.currentTarget.select(),
          onBlur: (event) => finish('input-blur', event),
          onKeyDown(event) {
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
              event.preventDefault()
              const amount = spec.step * (event.shiftKey ? 10 : 1) * (event.key === 'ArrowUp' ? 1 : -1)
              const [next, kept] = at((invalid ? value : typed) + amount)
              apply(next, 'keyboard', event, kept)
              origin.current = null
              setDraft(null)
            } else if (event.key === 'Enter') {
              event.preventDefault()
              finish('keyboard', event)
            } else if (event.key === 'Escape' && draft !== null) {
              event.stopPropagation()
              if (origin.current) change(origin.current, createChangeEventDetails('keyboard' as const, event))
              origin.current = null
              setDraft(null)
            }
          },
        },
        props,
      )}
      value={draft ?? String(value)}
      data-invalid={draft !== null && invalid ? '' : undefined}
      aria-invalid={(draft !== null && invalid) || undefined}
      className={cn('min-w-0 px-1 text-center', className)}
    />
  )
}

function ChannelField({ letters, children }: { letters: string; children: React.ReactNode }) {
  return (
    <label data-slot="color-picker-channel" className="flex min-w-0 flex-1 flex-col items-center gap-1">
      {children}
      <span data-slot="color-picker-channel-label" aria-hidden className="text-xs font-medium text-glaze-n600">
        {letters}
      </span>
    </label>
  )
}

export interface ColorPickerChannelsProps extends React.ComponentProps<'div'> {
  /** Notation the fields are for; ColorPicker's `format` when omitted */
  format?: ColorFormat
}

/**
 * Row with one field per number of the color, in place of ColorPickerInput or next to it. Holds a
 * labelled ColorPickerChannelInput for every channel of the notation when children is omitted;
 * hex has no channels and gets one text field.
 */
export function ColorPickerChannels({ format: formatProp, className, children, ...props }: ColorPickerChannelsProps) {
  const { format, alpha } = useColorPicker()
  const space = formatProp ?? format
  const channels = alpha ? [...COLOR_CHANNELS[space], 'alpha' as const] : COLOR_CHANNELS[space]

  return (
    <ChannelFormatContext.Provider value={space}>
      <div
        data-slot="color-picker-channels"
        className={cn('flex w-full min-w-0 items-start gap-1.5', className)}
        {...props}
      >
        {children ??
          (space === 'hex' ? (
            <ChannelField letters="HEX">
              <ColorPickerInput format="hex" className="text-center" />
            </ChannelField>
          ) : (
            channels.map((channel) => (
              <ChannelField key={channel} letters={CHANNEL_LETTERS[channel]}>
                <ColorPickerChannelInput channel={channel} />
              </ChannelField>
            ))
          ))}
      </div>
    </ChannelFormatContext.Provider>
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

/** Picks ColorPicker's `format`, the notation ColorPickerInput and ColorPickerChannels show; the value keeps `valueFormat`. */
export function ColorPickerFormat({
  formats = ['hex', 'rgb', 'hsl', 'oklch'],
  size = 'sm',
  className,
  ...props
}: ColorPickerFormatProps) {
  const { format, setFormat, disabled } = useColorPicker()
  return (
    <Select
      items={FORMAT_LABELS}
      value={format}
      onValueChange={(next, eventDetails) => next && setFormat(next, eventDetails)}
      disabled={disabled}
    >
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
      {children ?? <EyedropperIcon size={16} aria-hidden />}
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
