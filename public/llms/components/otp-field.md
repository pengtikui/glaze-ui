# OTPField

> Segmented verification code input with paste support.

- Install: `npx shadcn@latest add @glaze/otp-field`
- Import from: `@/components/ui/otp-field`
- Exports: `OTPField`, `OTPFieldInput`, `OTPFieldSeparator`
- Built on: `@base-ui/react/otp-field` ([Base UI docs](https://base-ui.com/react/components/otp-field.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/otp-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/otp-field-demo.json

## Usage

```tsx
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <OTPField length={6} defaultValue="482">
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldSeparator />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
    </OTPField>
  )
}
```

## Examples

### Verification state

```tsx
import * as React from 'react'
import { HueTag } from '@/components/ui/hue-tag'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  const [code, setCode] = React.useState('')
  const valid = code === '123456'
  return (
    <div className="flex flex-col items-center gap-3">
      <OTPField length={6} value={code} onValueChange={setCode}>
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
      {code.length === 6 && (
        <HueTag hue={valid ? 'mint' : 'coral'} size="sm">
          {valid ? 'Verified' : 'Incorrect code'}
        </HueTag>
      )}
    </div>
  )
}
```

### Length and separators

Match length to the number of OTPFieldInput slots and insert OTPFieldSeparator wherever needed.

```tsx
import * as React from 'react'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OTPField length={4}>
        {Array.from({ length: 4 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
      <OTPField length={8}>
        {Array.from({ length: 8 }, (_, i) => (
          <React.Fragment key={i}>
            {i === 4 && <OTPFieldSeparator />}
            <OTPFieldInput />
          </React.Fragment>
        ))}
      </OTPField>
    </div>
  )
}
```

### Masked and disabled

```tsx
import { OTPField, OTPFieldInput } from '@/components/ui/otp-field'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OTPField length={4} mask defaultValue="7391">
        {Array.from({ length: 4 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
      <OTPField length={6} disabled defaultValue="604218">
        {Array.from({ length: 6 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
    </div>
  )
}
```

### White surface and custom separator

Set surface="white" on OTPField over the page background or pastel tiles; OTPFieldSeparator supports custom characters.

```tsx
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <OTPField length={6} surface="white" defaultValue="518">
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldSeparator>-</OTPFieldSeparator>
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
    </OTPField>
  )
}
```

## When to Use & Alternatives

- Fixed-length segmented entry for SMS codes, TOTP passcodes, or invite codes

| Alternative | When to Choose It Instead |
| --- | --- |
| [PasswordField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/password-field.md) | Sign-in passwords and other variable-length secrets |
| [Input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md) | Plain variable-length text |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move the cursor between slots |
| `Backspace` | Delete the current digit and move back. In an empty slot, delete the previous digit. The remaining digits shift left |
| `⌘V / Ctrl+V` | Paste a code across the slots |

## API Reference

### OTPField

Also takes the props of [Base UI OTPField.Root](https://base-ui.com/react/components/otp-field.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Slot background: soft on white cards, white on the page background |

### OTPFieldInput

Also takes the props of [Base UI OTPField.Input](https://base-ui.com/react/components/otp-field.md).

### OTPFieldSeparator

Also takes the props of [Base UI OTPField.Separator](https://base-ui.com/react/components/otp-field.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-filled` | Present when the slot contains a character |
| `data-focused` | Present when the slot is focused |
