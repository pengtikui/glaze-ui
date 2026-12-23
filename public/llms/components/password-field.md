# PasswordField

> Password input with a show / hide button.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/password-field
```

- **Registry JSON**: `/r/password-field.json`
- **Import Path**: `@/components/ui/password-field`
- **Exports**: `PasswordField`, `PasswordFieldGroup`, `PasswordFieldInput`, `PasswordFieldCapsLock`, `PasswordFieldToggle`, `PasswordFieldToggleIndicator`
- **Base UI Primitive**: `@base-ui/react/password-field` ([Base UI Docs](https://base-ui.com/react/components/password-field))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Sign-in, sign-up, and change-password fields, or API tokens that should be masked
- Set autoComplete="new-password" for sign-up and password changes, and autoComplete="off" for tokens

| Alternative | When to Choose It Instead |
| --- | --- |
| [OTPField](/llms/components/otp-field.md) | Fixed-length SMS codes or one-time passcodes |
| [Input](/llms/components/input.md) | Single-line text that does not need masking |
| [KeyValueList](/llms/components/key-value-list.md) | Displaying an existing secret without editing it |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Move from the input to the show password button |
| `Space / Enter` | Show or hide the password while the button is focused |

## API Reference

### PasswordField

Extends: `React.ComponentProps<typeof BasePasswordField.Root>`

Inherits standard Base UI / HTML element props.

### PasswordFieldGroup

Extends: `React.ComponentProps<typeof BasePasswordField.Group>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `'sm' \| 'md'` | `'md'` | Height: sm 32px, md 40px |

### PasswordFieldInput

Extends: `React.ComponentProps<typeof BasePasswordField.Input>`

Inherits standard Base UI / HTML element props.

### PasswordFieldCapsLock

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### PasswordFieldToggle

Extends: `React.ComponentProps<typeof BasePasswordField.Toggle>`

Inherits standard Base UI / HTML element props.

### PasswordFieldToggleIndicator

Extends: `React.ComponentProps<typeof BasePasswordField.ToggleIndicator>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `CapsLockContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `capsLock` | `boolean` | Yes |
| `setCapsLock` | `(on: boolean) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-revealed` | Present while the password is shown as plain text |
| `data-disabled` | Present when the input and button are disabled |
| `data-invalid` | Present when validation fails inside a Field |

## Source Code

```tsx
import * as React from 'react'
import { PasswordFieldPreview as BasePasswordField } from '@base-ui/react/password-field'
import { ArrowFatLineUp, Eye, EyeSlash } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL } from '@/lib/motion'

export interface PasswordFieldGroupProps
  extends React.ComponentProps<typeof BasePasswordField.Group> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
  /** Height: sm 32px, md 40px */
  size?: 'sm' | 'md'
}

interface CapsLockContextValue {
  capsLock: boolean
  setCapsLock: (on: boolean) => void
}

const CapsLockContext = React.createContext<CapsLockContextValue>({
  capsLock: false,
  setCapsLock: () => {},
})

/**
 * Password input root; renders no DOM. Submitting the form hides the password again.
 * Built on a Base UI preview component, whose API may still change.
 */
export function PasswordField(props: React.ComponentProps<typeof BasePasswordField.Root>) {
  const [capsLock, setCapsLock] = React.useState(false)
  const context = React.useMemo(() => ({ capsLock, setCapsLock }), [capsLock])
  return (
    <CapsLockContext.Provider value={context}>
      <BasePasswordField.Root {...props} />
    </CapsLockContext.Provider>
  )
}

/** Input shell; put PasswordFieldInput and PasswordFieldToggle inside, plus an InputGroupAddon for a leading icon. */
export function PasswordFieldGroup({
  surface = 'soft',
  size = 'md',
  className,
  ...props
}: PasswordFieldGroupProps) {
  return (
    <BasePasswordField.Group
      data-slot="password-field-group"
      data-size={size}
      className={cn(
        'relative flex w-full items-center gap-2 pr-2 pl-4 text-sm',
        size === 'sm' ? 'h-8' : 'h-10',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'has-[[data-slot=password-field-input][data-invalid]]:ring-2 has-[[data-slot=password-field-input][data-invalid]]:ring-inset has-[[data-slot=password-field-input][data-invalid]]:ring-glaze-coral-500',
        'data-disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

/** Password input. Set `autoComplete="new-password"` on sign-up and change-password forms. */
export function PasswordFieldInput({
  className,
  onKeyDown,
  onKeyUp,
  onMouseDown,
  onBlur,
  ...props
}: React.ComponentProps<typeof BasePasswordField.Input>) {
  const { setCapsLock } = React.useContext(CapsLockContext)
  // The browser only reports Caps Lock on key and mouse events, so read it from each of them.
  return (
    <BasePasswordField.Input
      data-slot="password-field-input"
      onKeyDown={(event) => {
        setCapsLock(event.getModifierState('CapsLock'))
        onKeyDown?.(event)
      }}
      onKeyUp={(event) => {
        setCapsLock(event.getModifierState('CapsLock'))
        onKeyUp?.(event)
      }}
      onMouseDown={(event) => {
        setCapsLock(event.getModifierState('CapsLock'))
        onMouseDown?.(event)
      }}
      onBlur={(event) => {
        setCapsLock(false)
        onBlur?.(event)
      }}
      className={cn(
        'h-full w-full min-w-0 flex-1 bg-transparent text-glaze-n900 outline-none placeholder:text-glaze-n500 disabled:cursor-not-allowed',
        className,
      )}
      {...props}
    />
  )
}

/** Caps Lock hint; put it below PasswordFieldGroup. Shown only while the input is focused and Caps Lock is on. */
export function PasswordFieldCapsLock({
  className,
  children,
  ...props
}: React.ComponentProps<'p'>) {
  const { capsLock } = React.useContext(CapsLockContext)
  return (
    // The live region stays mounted (sr-only leaves no gap in the layout), so the hint is announced.
    <p
      data-slot="password-field-caps-lock"
      role="status"
      className={
        capsLock
          ? cn('m-0 flex items-center gap-1.5 text-sm text-glaze-n700', className)
          : 'sr-only'
      }
      {...props}
    >
      {capsLock &&
        (children ?? (
          <>
            <ArrowFatLineUp size={14} weight="bold" className="shrink-0" />
            大写锁定已开启
          </>
        ))}
    </p>
  )
}

/** Show / hide button. Its pressed state is announced, so keep `aria-label` the same in both states. */
export function PasswordFieldToggle({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BasePasswordField.Toggle>) {
  return (
    <BasePasswordField.Toggle
      data-slot="password-field-toggle"
      aria-label="显示密码"
      className={cn(
        'glaze-hit-area grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full text-glaze-n500 outline-none *:[grid-area:1/1]',
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        'data-disabled:pointer-events-none',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <PasswordFieldToggleIndicator match="off">
            <Eye size={15} />
          </PasswordFieldToggleIndicator>
          <PasswordFieldToggleIndicator match="on">
            <EyeSlash size={15} />
          </PasswordFieldToggleIndicator>
        </>
      )}
    </BasePasswordField.Toggle>
  )
}

/** Icon for one state: `match="off"` while the password is hidden, `match="on"` while it is shown. */
export function PasswordFieldToggleIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BasePasswordField.ToggleIndicator>) {
  return (
    <BasePasswordField.ToggleIndicator
      data-slot="password-field-toggle-indicator"
      className={cn(
        'inline-flex transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-starting-style:scale-75 data-starting-style:opacity-0 data-ending-style:scale-75 data-ending-style:opacity-0 motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  )
}
```
