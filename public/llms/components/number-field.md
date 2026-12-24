# NumberField

> Numeric input with increment/decrement controls, bounds, and unit labels.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/number-field
```

- **Registry JSON**: `/r/number-field.json`
- **Import Path**: `@/components/ui/number-field`
- **Exports**: `NumberField`, `NumberFieldScrubArea`, `NumberFieldLabel`, `NumberFieldGroup`, `NumberFieldInput`, `NumberFieldUnit`, `NumberFieldDecrement`, `NumberFieldIncrement`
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

export type NumberFieldProps = React.ComponentProps<typeof BaseNumberField.Root>

const NumberFieldIdContext = React.createContext<string | undefined>(undefined)

/** Number input with step buttons. Shows a NumberFieldGroup when children is omitted. */
export function NumberField({ id: idProp, className, children, ...props }: NumberFieldProps) {
  const generatedId = React.useId()
  const id = idProp ?? generatedId
  return (
    <NumberFieldIdContext.Provider value={id}>
      <BaseNumberField.Root
        data-slot="number-field"
        id={id}
        className={cn('flex flex-col gap-1.5', className)}
        {...props}
      >
        {children ?? <NumberFieldGroup />}
      </BaseNumberField.Root>
    </NumberFieldIdContext.Provider>
  )
}

/** Drag left or right on what is inside, usually the label, to change the value. */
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

/** Names the input of the surrounding NumberField. */
export function NumberFieldLabel({ className, ...props }: React.ComponentProps<'label'>) {
  const id = React.useContext(NumberFieldIdContext)
  return (
    <label
      data-slot="number-field-label"
      htmlFor={id}
      className={cn('text-sm font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export interface NumberFieldGroupProps extends React.ComponentProps<typeof BaseNumberField.Group> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

/** Pill around the input. Holds the input between the two step buttons when children is omitted. */
export function NumberFieldGroup({
  surface = 'soft',
  className,
  children,
  ...props
}: NumberFieldGroupProps) {
  return (
    <BaseNumberField.Group
      data-slot="number-field-group"
      className={cn(
        'inline-flex h-10 items-center justify-center gap-1 p-1',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </>
      )}
    </BaseNumberField.Group>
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
      className={cn(STEP_BUTTON, PRESS_CLASS, 'mr-auto', className)}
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
      className={cn(STEP_BUTTON, PRESS_CLASS, 'ml-auto', className)}
      {...props}
    >
      {children ?? <Plus size={14} weight="bold" />}
    </BaseNumberField.Increment>
  )
}
```
