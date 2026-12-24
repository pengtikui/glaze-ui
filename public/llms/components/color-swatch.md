# ColorSwatch

> Compact circular color picker preconfigured with 9 pastel hues.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/color-swatch
```

- **Registry JSON**: `/r/color-swatch.json`
- **Import Path**: `@/components/ui/color-swatch`
- **Exports**: `ColorSwatchGroup`, `ColorSwatch`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Pick a theme or tag color from a preset palette (default 9 Glaze hues or custom colors)

| Alternative | When to Choose It Instead |
| --- | --- |
| [ColorPicker](/llms/components/color-picker.md) | Any color is allowed |
| [RadioGroup](/llms/components/radio-group.md) | When options are text descriptions rather than visual color swatches |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Move focus to the selected color |
| `← / → / ↑ / ↓` | Select the previous or next color |
| `Space` | Select the focused color |

## API Reference

### ColorSwatchGroup

Extends: `Omit<
    React.ComponentProps<typeof BaseRadioGroup>,
    'value' | 'defaultValue' | 'onValueChange' | 'onChange'
  >`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Selected color value or hue name (controlled) |
| `defaultValue?` | `string` | — | Default selected value (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: ColorSwatchChangeEventDetails) => void` | — | Change callback |
| `size?` | `ColorSwatchSize` | `'md'` | Swatch size |
| `hues?` | `readonly Hue[]` | `DEFAULT_HUES` | Renders the 9 Glaze preset pastel hues when children is omitted |

### ColorSwatch

Extends: `Omit<React.ComponentProps<typeof BaseRadio.Root>, 'value' | 'style'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |
| `value` | `string` | — | Option value (e.g. a Hue name or CSS color) |
| `color?` | `string` | — | Swatch background; defaults to the Glaze 500 accent for value |

### Supporting Types

#### `ColorSwatchContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `string` | No |
| `size` | `ColorSwatchSize` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | Present on the selected swatch |

## Source Code

```tsx
import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useControllableState } from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_LIST, HUE_PALETTES, type Hue } from '@/lib/tokens'

export type ColorSwatchSize = 'sm' | 'md' | 'lg'

export type ColorSwatchChangeEventDetails = BaseRadioGroup.ChangeEventDetails

export interface ColorSwatchGroupProps
  extends Omit<
    React.ComponentProps<typeof BaseRadioGroup>,
    'value' | 'defaultValue' | 'onValueChange' | 'onChange'
  > {
  /** Selected color value or hue name (controlled) */
  value?: string
  /** Default selected value (uncontrolled) */
  defaultValue?: string
  /** Change callback */
  onValueChange?: (value: string, eventDetails: ColorSwatchChangeEventDetails) => void
  /** Swatch size */
  size?: ColorSwatchSize
  /** Renders the 9 Glaze preset pastel hues when children is omitted */
  hues?: readonly Hue[]
}

interface ColorSwatchContextValue {
  value?: string
  size: ColorSwatchSize
}

const ColorSwatchContext = React.createContext<ColorSwatchContextValue>({
  size: 'md',
})

const DEFAULT_HUES: readonly Hue[] = HUE_LIST.map((p) => p.id)

export function ColorSwatchGroup({
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = 'md',
  hues = DEFAULT_HUES,
  className,
  children,
  ...props
}: ColorSwatchGroupProps) {
  const [value, setValue] = useControllableState(
    controlledValue,
    defaultValue,
    onValueChange as (value: string | undefined, eventDetails: ColorSwatchChangeEventDetails) => void,
  )

  const ctx = React.useMemo(() => ({ value, size }), [value, size])

  return (
    <ColorSwatchContext.Provider value={ctx}>
      <BaseRadioGroup
        data-slot="color-swatch-group"
        value={value ?? null}
        onValueChange={(next, eventDetails) => {
          if (next != null) setValue(next, eventDetails)
        }}
        className={cn('inline-flex flex-wrap items-center gap-2', className)}
        {...props}
      >
        {children ??
          hues.map((hue) => (
            <ColorSwatch
              key={hue}
              value={hue}
              color={HUE_PALETTES[hue][500]}
              aria-label={HUE_PALETTES[hue].cn}
            />
          ))}
      </BaseRadioGroup>
    </ColorSwatchContext.Provider>
  )
}

/** One swatch; use it inside ColorSwatchGroup, which handles selection and arrow keys. */
export interface ColorSwatchProps
  extends Omit<React.ComponentProps<typeof BaseRadio.Root>, 'value' | 'style'> {
  style?: React.CSSProperties
  /** Option value (e.g. a Hue name or CSS color) */
  value: string
  /** Swatch background; defaults to the Glaze 500 accent for value */
  color?: string
}

const SWATCH_SIZE: Record<ColorSwatchSize, string> = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
}

export function ColorSwatch({
  value,
  color,
  className,
  style,
  ...props
}: ColorSwatchProps) {
  const ctx = React.useContext(ColorSwatchContext)
  const checked = ctx.value === value
  const resolvedColor =
    color ?? (value in HUE_PALETTES ? HUE_PALETTES[value as Hue][500] : value)

  return (
    <BaseRadio.Root
      data-slot="color-swatch"
      value={value}
      nativeButton
      render={<button type="button" />}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-on-accent outline-none',
        PRESS_CLASS,
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        checked && 'ring-2 ring-glaze-n900 ring-offset-2 ring-offset-glaze-n0',
        SWATCH_SIZE[ctx.size],
        className,
      )}
      style={{ backgroundColor: resolvedColor, ...style }}
      {...props}
    >
      {checked && <Check size={ctx.size === 'sm' ? 12 : 15} weight="bold" />}
    </BaseRadio.Root>
  )
}
```
