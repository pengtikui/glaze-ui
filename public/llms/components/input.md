# Input

> Single-line text input with optional leading and trailing addons.

- Install: `npx shadcn@latest add @glaze/input`
- Import from: `@/components/ui/input`
- Exports: `Input`, `InputGroup`, `InputGroupAddon`, `INPUT_GROUP_CONTROL`, `InputGroupInput`, `InputGroupText`, `InputGroupButton`
- Built on: `@base-ui/react/input` ([Base UI docs](https://base-ui.com/react/components/input.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/input.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/input-demo.json

## Usage

```tsx
import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon size={16} />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search nodes" />
      </InputGroup>
      <Input aria-label="Node name" defaultValue="web-prod-01" />
    </div>
  )
}
```

## Examples

### Icons and addons

```tsx
import * as React from 'react'
import { AtIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'

export function Example() {
  const [value, setValue] = React.useState('Quarterly report')
  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon size={16} />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" value={value} onChange={(e) => setValue(e.target.value)} />
        {value && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => setValue('')} aria-label="Clear">
              <XIcon size={13} weight="bold" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <AtIcon size={15} />
        </InputGroupAddon>
        <InputGroupInput aria-label="Username" defaultValue="ops-team" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
```

### Sizes and surfaces

size accepts sm or md; use surface="white" on the gray page background.

```tsx
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Input size="sm" surface="white" placeholder="Small" />
      <Input size="md" surface="white" placeholder="Default" />
    </div>
  )
}
```

### Disabled and read-only

```tsx
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Input disabled aria-label="Node name" defaultValue="web-prod-01" />
      <Input aria-label="Invite link" readOnly defaultValue="https://example.com/invite/8f3k2a" />
    </div>
  )
}
```

## When to Use & Alternatives

- Single-line text, email, search queries, or prefix/suffix compositions (InputGroup)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md) | Multi-line notes, long descriptions, or text requiring line breaks |
| [NumberField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md) | Numeric values with min/max bounds, steps, or increment/decrement buttons |
| [InlineEdit](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/inline-edit.md) | Read-first text that switches to inline editing on click |
| [Autocomplete](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md) | Free-text input with live dropdown suggestions |
| [PasswordField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/password-field.md) | Passwords or tokens that need a show / hide button |
| [TimeField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/time-field.md) | Entering a time of day |
| [PhoneField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/phone-field.md) | Phone numbers with a country or region select |
| [CreditCardField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/credit-card-field.md) | Card number, expiry date, and security code |
| [IbanField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/iban-field.md) | International bank account numbers |

## API Reference

### Input

Also takes the props of [Base UI Input](https://base-ui.com/react/components/input.md). Narrowed as `Omit<React.ComponentProps<typeof BaseInput>, 'className' \| 'size'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `className?` | `string` | — | Class names added to the root element |

### InputGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |

### InputGroupAddon

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align?` | `'inline-start' \| 'inline-end'` | `'inline-start'` | Whether it goes before or after the input |

### INPUT_GROUP_CONTROL

No props.

### InputGroupInput

Also takes the props of [Base UI Input](https://base-ui.com/react/components/input.md). Narrowed as `Omit<React.ComponentProps<typeof BaseInput>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Class names added to the input |

### InputGroupText

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### InputGroupButton

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

- `InputSize` = `'sm' \| 'md'`
- `InputSurface` = `'soft' \| 'white'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the input is disabled |
| `data-focused` | Present when the input is focused |
| `data-invalid` | Present when validation fails inside a Field |
| `data-align` | Alignment of InputGroupAddon (inline-start | inline-end) |
