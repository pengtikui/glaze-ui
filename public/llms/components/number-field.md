# NumberField

> Numeric input with increment/decrement controls, bounds, and unit labels.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/number-field
```

- **Registry JSON**: `/r/number-field.json`
- **Import Path**: `@/components/ui/number-field`
- **Exports**: `NumberField`, `NumberFieldRoot`, `NumberFieldScrubArea`, `NumberFieldLabel`, `NumberFieldGroup`, `NumberFieldInput`, `NumberFieldUnit`, `NumberFieldDecrement`, `NumberFieldIncrement`
- **Base UI Primitive**: `@base-ui/react/number-field` ([Base UI Docs](https://base-ui.com/react/components/number-field))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Numeric inputs with step and boundary constraints such as quantities, quotas, thresholds, or amounts
- Supports arrow-key stepping, +/- buttons, and pointer scrubbing (ScrubArea)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider](/llms/components/slider.md) | Dragging within a relative range without digit-by-digit precision |
| [Input](/llms/components/input.md) | Digit strings like postal codes or reference numbers |
| [PhoneField](/llms/components/phone-field.md) | Phone numbers |
| [CreditCardField](/llms/components/credit-card-field.md) | Card number, expiry date, and security code |
| [TimeField](/llms/components/time-field.md) | Entering a time of day instead of an amount |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Increment or decrement by one step |
| `Shift + ↑ / Shift + ↓` | Increment or decrement by the large step |
| `Home / End` | Jump to min or max if the corresponding bound is set |

## API Reference

### NumberField

Extends: `Omit<React.ComponentProps<typeof BaseNumberField.Root>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `React.ReactNode` | — | Label above the input; drag left or right on it to scrub the value |
| `unit?` | `React.ReactNode` | — | Unit after the value |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |
| `className?` | `string` | — | Goes on the pill holding the increment and decrement buttons |

### NumberFieldRoot

Extends: `React.ComponentProps<typeof BaseNumberField.Root>`

Inherits standard Base UI / HTML element props.

### NumberFieldScrubArea

Extends: `React.ComponentProps<typeof BaseNumberField.ScrubArea>`

Inherits standard Base UI / HTML element props.

### NumberFieldLabel

Extends: `React.ComponentProps<'label'>`

Inherits standard Base UI / HTML element props.

### NumberFieldGroup

Extends: `React.ComponentProps<typeof BaseNumberField.Group>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |

### NumberFieldInput

Extends: `React.ComponentProps<typeof BaseNumberField.Input>`

Inherits standard Base UI / HTML element props.

### NumberFieldUnit

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### NumberFieldDecrement

Extends: `React.ComponentProps<typeof BaseNumberField.Decrement>`

Inherits standard Base UI / HTML element props.

### NumberFieldIncrement

Extends: `React.ComponentProps<typeof BaseNumberField.Increment>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when disabled |
| `data-scrubbing` | Present while dragging the scrub area to adjust the value |

## Source Code

```tsx
import * as React from 'react'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { Minus, Plus } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL, PRESS_CLASS } from '@/lib/motion'

export interface NumberFieldProps
  extends Omit<React.ComponentProps<typeof BaseNumberField.Root>, 'className'> {
  /** Label above the input; drag left or right on it to scrub the value */
  label?: React.ReactNode
  /** Unit after the value */
  unit?: React.ReactNode
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
  /** Goes on the pill holding the increment and decrement buttons */
  className?: string
}

/** Common structure; to change the buttons or layout, compose NumberFieldRoot, NumberFieldGroup and other parts. */
export function NumberField({
  label,
  unit,
  surface = 'soft',
  className,
  id: idProp,
  ...props
}: NumberFieldProps) {
  const generatedId = React.useId()
  const id = idProp ?? generatedId
  return (
    <NumberFieldRoot id={id} {...props}>
      {label != null && (
        <NumberFieldScrubArea>
          <NumberFieldLabel htmlFor={id}>{label}</NumberFieldLabel>
        </NumberFieldScrubArea>
      )}
      <NumberFieldGroup surface={surface} className={className}>
        <NumberFieldDecrement />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2.5">
          <NumberFieldInput />
          {unit != null && <NumberFieldUnit>{unit}</NumberFieldUnit>}
        </div>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberFieldRoot>
  )
}

export function NumberFieldRoot({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Root>) {
  return (
    <BaseNumberField.Root
      data-slot="number-field"
      className={cn('flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export function NumberFieldScrubArea({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.ScrubArea>) {
  return (
    <BaseNumberField.ScrubArea
      data-slot="number-field-scrub-area"
      className={cn('cursor-ew-resize select-none', className)}
      {...props}
    />
  )
}

export function NumberFieldLabel({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="number-field-label"
      className={cn('text-sm font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export interface NumberFieldGroupProps extends React.ComponentProps<typeof BaseNumberField.Group> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

export function NumberFieldGroup({ surface = 'soft', className, ...props }: NumberFieldGroupProps) {
  return (
    <BaseNumberField.Group
      data-slot="number-field-group"
      className={cn(
        'inline-flex h-10 items-center p-1',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        className,
      )}
      {...props}
    />
  )
}

export function NumberFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Input>) {
  return (
    <BaseNumberField.Input
      data-slot="number-field-input"
      className={cn(
        'w-full max-w-20 min-w-10 bg-transparent text-center font-glaze-display text-base font-semibold text-glaze-n900 tabular-nums outline-none',
        className,
      )}
      {...props}
    />
  )
}

export function NumberFieldUnit({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="number-field-unit"
      className={cn('shrink-0 text-xs font-medium text-glaze-n600', className)}
      {...props}
    />
  )
}

const STEP_BUTTON =
  'glaze-hit-area inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-raised text-glaze-n900 shadow-glaze-subtle hover:bg-glaze-n50 disabled:opacity-40'

export function NumberFieldDecrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Decrement>) {
  return (
    <BaseNumberField.Decrement
      data-slot="number-field-decrement"
      className={cn(STEP_BUTTON, PRESS_CLASS, className)}
      {...props}
    >
      {children ?? <Minus size={14} weight="bold" />}
    </BaseNumberField.Decrement>
  )
}

export function NumberFieldIncrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Increment>) {
  return (
    <BaseNumberField.Increment
      data-slot="number-field-increment"
      className={cn(STEP_BUTTON, PRESS_CLASS, className)}
      {...props}
    >
      {children ?? <Plus size={14} weight="bold" />}
    </BaseNumberField.Increment>
  )
}
```
