# PasswordField

> Password input with a show / hide button.

- Install: `npx shadcn@latest add @glaze/password-field`
- Import from: `@/components/ui/password-field`
- Exports: `PasswordField`, `PasswordFieldGroup`, `PasswordFieldInput`, `PasswordFieldCapsLock`, `PasswordFieldToggle`, `PasswordFieldToggleIndicator`
- Built on: `@base-ui/react/password-field` ([Base UI docs](https://base-ui.com/react/components/password-field.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/password-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/password-field-demo.json

## Usage

```tsx
import { Field, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <Field>
      <FieldLabel>Password</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput placeholder="Enter your password" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
        <PasswordFieldCapsLock />
      </PasswordField>
    </Field>
  )
}
```

## Examples

### Show both passwords at once

Share one revealed state between two PasswordFields; set autoComplete="new-password" when choosing a new password.

```tsx
import * as React from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  const [revealed, setRevealed] = React.useState(false)
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>New password</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
      <Field>
        <FieldLabel>Confirm password</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
    </FieldGroup>
  )
}
```

### Sizes, icon, and surface

Set size and surface on PasswordFieldGroup; use InputGroupAddon for the icon.

```tsx
import { LockIcon } from '@phosphor-icons/react'
import { InputGroupAddon } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <PasswordField>
        <PasswordFieldGroup size="sm" surface="white">
          <PasswordFieldInput aria-label="Password" placeholder="Small" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
      <PasswordField>
        <PasswordFieldGroup surface="white">
          <InputGroupAddon>
            <LockIcon size={16} />
          </InputGroupAddon>
          <PasswordFieldInput aria-label="Password" placeholder="Default" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
    </div>
  )
}
```

### Invalid and disabled

```tsx
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <FieldGroup>
      <Field invalid>
        <FieldLabel>Current password</FieldLabel>
        <PasswordField>
          <PasswordFieldGroup>
            <PasswordFieldInput defaultValue="harbor" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
        <FieldError match>Incorrect password</FieldError>
      </Field>
      <PasswordField disabled>
        <PasswordFieldGroup>
          <PasswordFieldInput aria-label="Password" defaultValue="Harbor-7421" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
    </FieldGroup>
  )
}
```

## When to Use & Alternatives

- Sign-in, sign-up, and change-password fields, or API tokens that should be masked
- Set autoComplete="new-password" for sign-up and password changes, and autoComplete="off" for tokens

| Alternative | When to Choose It Instead |
| --- | --- |
| [OTPField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/otp-field.md) | Fixed-length SMS codes or one-time passcodes |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Single-line text that does not need masking |
| [KeyValueList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md) | Displaying an existing secret without editing it |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Move from the input to the show password button |
| `Space / Enter` | Show or hide the password while the button is focused |

## API Reference

### PasswordField

Also takes the props of [Base UI PasswordFieldPreview.Root](https://base-ui.com/react/components/password-field.md).

### PasswordFieldGroup

Also takes the props of [Base UI PasswordFieldPreview.Group](https://base-ui.com/react/components/password-field.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `'sm' \| 'md'` | `'md'` | Height: sm 32px, md 40px |

### PasswordFieldInput

Also takes the props of [Base UI PasswordFieldPreview.Input](https://base-ui.com/react/components/password-field.md).

### PasswordFieldCapsLock

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### PasswordFieldToggle

Also takes the props of [Base UI PasswordFieldPreview.Toggle](https://base-ui.com/react/components/password-field.md).

### PasswordFieldToggleIndicator

Also takes the props of [Base UI PasswordFieldPreview.ToggleIndicator](https://base-ui.com/react/components/password-field.md).

### Types

**`CapsLockContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `capsLock` | `boolean` | Yes |
| `setCapsLock` | `(on: boolean) => void` | Yes |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-revealed` | Present while the password is shown as plain text |
| `data-disabled` | Present when the input and button are disabled |
| `data-invalid` | Present when validation fails inside a Field |
