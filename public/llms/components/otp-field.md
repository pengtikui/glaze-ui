# OTPField

> Segmented verification code input with paste support.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/otp-field
```

- **Registry JSON**: `/r/otp-field.json`
- **Import Path**: `@/components/ui/otp-field`
- **Exports**: `OTPField`, `OTPFieldInput`, `OTPFieldSeparator`
- **Base UI Primitive**: `@base-ui/react/otp-field` ([Base UI Docs](https://base-ui.com/react/components/otp-field))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Fixed-length segmented entry for SMS codes, TOTP passcodes, or invite codes

| Alternative | When to Choose It Instead |
| --- | --- |
| [PasswordField](/llms/components/password-field.md) | Sign-in passwords and other variable-length secrets |
| [Input](/llms/components/input.md) | Plain variable-length text |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Move the cursor between slots |
| `Backspace` | Delete the current digit and move back. In an empty slot, delete the previous digit. The remaining digits shift left |
| `⌘V / Ctrl+V` | Paste a code across the slots |

## API Reference

### OTPField

Extends: `React.ComponentProps<typeof BaseOTPField.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Slot background: soft on white cards, white on the page background |

### OTPFieldInput

Extends: `React.ComponentProps<typeof BaseOTPField.Input>`

Inherits standard Base UI / HTML element props.

### OTPFieldSeparator

Extends: `React.ComponentProps<typeof BaseOTPField.Separator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-filled` | Present when the slot contains a character |
| `data-focused` | Present when the slot is focused |

## Source Code

```tsx
import * as React from 'react'
import { OTPField as BaseOTPField } from '@base-ui/react/otp-field'
import { cn } from 'cn'

export interface OTPFieldProps extends React.ComponentProps<typeof BaseOTPField.Root> {
  /** Slot background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

const OTPFieldSurfaceContext = React.createContext<'soft' | 'white'>('soft')

/** One-time code input root; put one OTPFieldInput per digit inside, and OTPFieldSeparator where a separator is needed. */
export function OTPField({ surface = 'soft', className, ...props }: OTPFieldProps) {
  return (
    <OTPFieldSurfaceContext.Provider value={surface}>
      <BaseOTPField.Root
        data-slot="otp-field"
        className={cn('inline-flex max-w-full items-center gap-2', className)}
        {...props}
      />
    </OTPFieldSurfaceContext.Provider>
  )
}

export function OTPFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseOTPField.Input>) {
  const surface = React.useContext(OTPFieldSurfaceContext)
  return (
    <BaseOTPField.Input
      data-slot="otp-field-input"
      className={cn(
        'h-12 w-11 min-w-0 rounded-inner border-0 text-center font-glaze-display text-base font-semibold text-glaze-n900 tabular-nums outline-none',
        surface === 'white'
          ? 'bg-glaze-n0 shadow-glaze-subtle hover:bg-glaze-n25'
          : 'bg-glaze-n25 hover:bg-glaze-n150',
        'transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'focus:bg-glaze-n0 focus:ring-2 focus:ring-inset focus:ring-glaze-accent-500',
        'data-filled:bg-glaze-accent-100/60 data-filled:text-glaze-accent-900',
        'data-disabled:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export function OTPFieldSeparator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseOTPField.Separator>) {
  return (
    <BaseOTPField.Separator
      data-slot="otp-field-separator"
      className={cn('px-0.5 text-base font-semibold text-glaze-n300', className)}
      {...props}
    >
      {children ?? '·'}
    </BaseOTPField.Separator>
  )
}
```
