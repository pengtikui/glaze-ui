# Slider

> Single-value or range slider control.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/slider
```

- **Registry JSON**: `/r/slider.json`
- **Import Path**: `@/components/ui/slider`
- **Exports**: `Slider`, `SliderLabel`, `SliderValue`, `SliderControl`, `SliderTrack`, `SliderIndicator`, `SliderThumb`, `SliderMarks`, `SliderMark`
- **Base UI Primitive**: `@base-ui/react/slider` ([Base UI Docs](https://base-ui.com/react/components/slider))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Adjusting volume, budget, temperature, or thresholds along a continuous range or marked ticks (SliderMarks)
- Supports single-value and dual-thumb range selection

| Alternative | When to Choose It Instead |
| --- | --- |
| [NumberField](/llms/components/number-field.md) | Exact numeric entry or very wide numeric ranges |
| [ScrubSlider](/llms/components/scrub-slider.md) | Rows of values in a parameter panel, with the label and value inside the track |
| [Rating](/llms/components/rating.md) | Discrete 1–5 star ratings |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / → / ↑ / ↓` | Adjust the value by one step |
| `PageUp / PageDown` | Adjust the value by the large step |
| `Home / End` | Move the thumb to its lowest or highest allowed value |

## API Reference

### Slider

Extends: `React.ComponentProps<typeof BaseSlider.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'accent'` | Color of the filled range |

### SliderLabel

Extends: `React.ComponentProps<typeof BaseSlider.Label>`

Inherits standard Base UI / HTML element props.

### SliderValue

Extends: `React.ComponentProps<typeof BaseSlider.Value>`

Inherits standard Base UI / HTML element props.

### SliderControl

Extends: `React.ComponentProps<typeof BaseSlider.Control>`

Inherits standard Base UI / HTML element props.

### SliderTrack

Extends: `React.ComponentProps<typeof BaseSlider.Track>`

Inherits standard Base UI / HTML element props.

### SliderIndicator

Extends: `React.ComponentProps<typeof BaseSlider.Indicator>`

Inherits standard Base UI / HTML element props.

### SliderThumb

Extends: `React.ComponentProps<typeof BaseSlider.Thumb>`

Inherits standard Base UI / HTML element props.

### SliderMarks

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### SliderMark

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | Whether this is the active tick |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present while dragging the thumb |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--slider-accent`

## Source Code

```tsx
import * as React from 'react'
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface SliderProps extends React.ComponentProps<typeof BaseSlider.Root> {
  /** Color of the filled range */
  hue?: Hue | 'ink'
}

/** Number of thumbs, determined by whether value / defaultValue is an array */
const SliderThumbCountContext = React.createContext(1)

/**
 * Slider root. Renders only SliderControl when children is omitted;
 * to add a label or value, put SliderLabel, SliderValue and SliderControl inside together.
 */
export function Slider({
  hue = 'accent',
  className,
  style,
  children,
  ...props
}: SliderProps) {
  const current = props.value ?? props.defaultValue
  const thumbCount = Array.isArray(current) ? current.length : 1
  const vars = {
    '--slider-accent': hue === 'ink' ? 'var(--glaze-inverse)' : HUE_PALETTES[hue][500],
  } as React.CSSProperties

  return (
    <SliderThumbCountContext.Provider value={thumbCount}>
      <BaseSlider.Root
        data-slot="slider"
        className={cn('flex w-full flex-col gap-2', className)}
        style={
          typeof style === 'function'
            ? (state) => ({ ...vars, ...style(state) })
            : { ...vars, ...style }
        }
        {...props}
      >
        {children ?? <SliderControl />}
      </BaseSlider.Root>
    </SliderThumbCountContext.Provider>
  )
}

export function SliderLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Label>) {
  return (
    <BaseSlider.Label
      data-slot="slider-label"
      className={cn('text-sm font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

/** Current value; pass a function as children to customize formatting, e.g. add a unit. */
export function SliderValue({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Value>) {
  return (
    <BaseSlider.Value
      data-slot="slider-value"
      className={cn(
        'font-glaze-display text-sm font-semibold text-glaze-n900 tabular-nums',
        className,
      )}
      {...props}
    />
  )
}

/** Draggable area. Renders the track, filled range and thumbs when children is omitted. */
export function SliderControl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseSlider.Control>) {
  const thumbCount = React.useContext(SliderThumbCountContext)
  return (
    <BaseSlider.Control
      data-slot="slider-control"
      className={cn('glaze-hit-area relative flex h-6 w-full touch-none items-center select-none', className)}
      {...props}
    >
      {children ?? (
        <SliderTrack>
          <SliderIndicator />
          {thumbCount > 1 ? (
            Array.from({ length: thumbCount }, (_, index) => (
              <SliderThumb key={index} index={index} />
            ))
          ) : (
            <SliderThumb />
          )}
        </SliderTrack>
      )}
    </BaseSlider.Control>
  )
}

export function SliderTrack({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Track>) {
  return (
    <BaseSlider.Track
      data-slot="slider-track"
      className={cn('relative h-2 w-full rounded-full bg-glaze-n100', className)}
      {...props}
    />
  )
}

/** Filled range; color comes from the Slider's `hue`. */
export function SliderIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Indicator>) {
  return (
    <BaseSlider.Indicator
      data-slot="slider-indicator"
      className={cn('h-full rounded-full bg-(--slider-accent)', className)}
      {...props}
    />
  )
}

export function SliderThumb({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Thumb>) {
  return (
    <BaseSlider.Thumb
      data-slot="slider-thumb"
      className={cn(
        'h-5 w-5 cursor-grab rounded-full border-2 border-glaze-n0 bg-glaze-inverse shadow-glaze-knob outline-none transition-[scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:scale-110 active:scale-95 active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        className,
      )}
      {...props}
    />
  )
}

export function SliderMarks({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="slider-marks"
      className={cn(
        'flex items-center justify-between gap-2 pt-0.5 text-xs text-glaze-n600',
        className,
      )}
      {...props}
    />
  )
}

export interface SliderMarkProps extends React.ComponentProps<'button'> {
  /** Whether this is the active tick */
  active?: boolean
}

/** Discrete step labels below the slider (e.g. thinking depth: fast / balanced / deep). */
export function SliderMark({ active = false, className, ...props }: SliderMarkProps) {
  return (
    <button
      type="button"
      data-slot="slider-mark"
      data-active={active ? '' : undefined}
      className={cn(
        'cursor-pointer rounded-full px-1.5 py-0.5 text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        active ? 'font-bold text-glaze-n900' : 'font-medium text-glaze-n600 hover:text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}
```
