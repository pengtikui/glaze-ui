# NumberField

> Numeric input with increment/decrement controls, bounds, and unit labels.

- Install: `npx shadcn@latest add @glaze/number-field`
- Import from: `@/components/ui/number-field`
- Exports: `NumberField`, `NumberFieldScrubArea`, `NumberFieldLabel`, `NumberFieldGroup`, `NumberFieldInput`, `NumberFieldUnit`, `NumberFieldDecrement`, `NumberFieldIncrement`
- Built on: `@base-ui/react/number-field` ([Base UI docs](https://base-ui.com/react/components/number-field.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/number-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/number-field-demo.json

## Usage

```tsx
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <NumberField defaultValue={24} min={16} max={32}>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="Temperature" />
        <NumberFieldUnit>°C</NumberFieldUnit>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}
```

## Examples

### Scrub to adjust

Put the label in NumberFieldScrubArea, then drag it left or right to change the value.

```tsx
import * as React from 'react'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  const [replicas, setReplicas] = React.useState<number | null>(3)
  return (
    <NumberField
      value={replicas}
      onValueChange={setReplicas}
      min={1}
      max={16}
    >
      <NumberFieldScrubArea>
        <NumberFieldLabel>Replicas</NumberFieldLabel>
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldUnit>nodes</NumberFieldUnit>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}
```

### Formatting and steps

format accepts Intl.NumberFormatOptions; step and smallStep configure increment intervals.

```tsx
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <div className="flex flex-wrap gap-4">
      <NumberField
        defaultValue={1200}
        step={100}
        format={{ style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>Monthly budget</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup />
      </NumberField>
      <NumberField
        defaultValue={0.75}
        min={0}
        max={1}
        step={0.05}
        format={{ style: 'percent' }}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>Zoom</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup />
      </NumberField>
    </div>
  )
}
```

### Surfaces and disabled

```tsx
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <div className="flex gap-4">
      <NumberField defaultValue={128} step={16}>
        <NumberFieldScrubArea>
          <NumberFieldLabel>Max connections</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup surface="white" />
      </NumberField>
      <NumberField defaultValue={64} disabled>
        <NumberFieldScrubArea>
          <NumberFieldLabel>Quota</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup surface="white" />
      </NumberField>
    </div>
  )
}
```

### Composable parts

Arrange labels and step buttons freely with NumberField, NumberFieldScrubArea, NumberFieldGroup, and related parts.

```tsx
import {
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberField,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <NumberField defaultValue={512} min={64} max={4096} step={64} className="w-56">
      <div className="flex items-center justify-between">
        <NumberFieldScrubArea>
          <NumberFieldLabel>Memory quota</NumberFieldLabel>
        </NumberFieldScrubArea>
        <span className="text-xs text-glaze-n500">Drag the label</span>
      </div>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
          <NumberFieldInput />
          <NumberFieldUnit>MB</NumberFieldUnit>
        </div>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}
```

## When to Use & Alternatives

- Numeric inputs with step and boundary constraints such as quantities, quotas, thresholds, or amounts
- Supports arrow-key stepping, +/- buttons, and pointer scrubbing (NumberFieldScrubArea)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md) | Dragging within a relative range without digit-by-digit precision |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Digit strings like postal codes or reference numbers |
| [PhoneField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/phone-field.md) | Phone numbers |
| [CreditCardField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/credit-card-field.md) | Card number, expiry date, and security code |
| [TimeField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/time-field.md) | Entering a time of day instead of an amount |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Increment or decrement by one step |
| `Shift + ↑ / Shift + ↓` | Increment or decrement by the large step |
| `Home / End` | Jump to min or max if the corresponding bound is set |

## API Reference

### NumberField

No props.

### NumberFieldScrubArea

Also takes the props of [Base UI NumberField.ScrubArea](https://base-ui.com/react/components/number-field.md).

### NumberFieldLabel

Also takes the props of [`<label>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label).

### NumberFieldGroup

Also takes the props of [Base UI NumberField.Group](https://base-ui.com/react/components/number-field.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |

### NumberFieldInput

Also takes the props of [Base UI NumberField.Input](https://base-ui.com/react/components/number-field.md).

### NumberFieldUnit

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### NumberFieldDecrement

Also takes the props of [Base UI NumberField.Decrement](https://base-ui.com/react/components/number-field.md).

### NumberFieldIncrement

Also takes the props of [Base UI NumberField.Increment](https://base-ui.com/react/components/number-field.md).

### Types

- `NumberFieldProps` = `React.ComponentProps<typeof BaseNumberField.Root>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when disabled |
| `data-scrubbing` | Present while dragging the scrub area to adjust the value |
