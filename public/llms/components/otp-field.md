# OTPField (验证码输入框)

> 分格的验证码输入框，支持粘贴。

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

- 短信验证码、TOTP 动态口令、邀请码等固定位数的分格输入

| Alternative | When to Choose It Instead |
| --- | --- |
| [Input (输入框)](/llms/components/input.md) | 长度不固定或普通密码输入 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 在输入格间移动光标 |
| `Backspace` | 清空当前格并回退上一格 |
| `⌘V / Ctrl+V` | 整段粘贴自动分发到各格 |

## API Reference

### OTPField

Extends: `React.ComponentProps<typeof BaseOTPField.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | 格子底色：soft 放在白卡上，white 放在页面背景上 |

### OTPFieldInput

Extends: `React.ComponentProps<typeof BaseOTPField.Input>`

Inherits standard Base UI / HTML element props.

### OTPFieldSeparator

Extends: `React.ComponentProps<typeof BaseOTPField.Separator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-filled` | 该槽位已输入字符 |
| `data-focused` | 该槽位处于聚焦激活态 |

## Source Code

```tsx
import * as React from 'react'
import { OTPField as BaseOTPField } from '@base-ui/react/otp-field'
import { cn } from 'cn'

export interface OTPFieldProps extends React.ComponentProps<typeof BaseOTPField.Root> {
  /** 格子底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: 'soft' | 'white'
}

const OTPFieldSurfaceContext = React.createContext<'soft' | 'white'>('soft')

/** 验证码输入框的根部件，里面按位数放 OTPFieldInput，需要分隔时插入 OTPFieldSeparator。 */
export function OTPField({ surface = 'soft', className, ...props }: OTPFieldProps) {
  return (
    <OTPFieldSurfaceContext.Provider value={surface}>
      <BaseOTPField.Root
        data-slot="otp-field"
        className={cn('inline-flex items-center gap-2', className)}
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
        'h-12 w-11 rounded-inner border-0 text-center font-glaze-display text-[17px] font-semibold text-glaze-n900 tabular-nums outline-none',
        surface === 'white'
          ? 'bg-glaze-n0 shadow-glaze-subtle hover:bg-glaze-n25'
          : 'bg-glaze-n25 hover:bg-glaze-n150',
        'transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'focus:bg-glaze-n0 focus:ring-2 focus:ring-inset focus:ring-glaze-periwinkle-500',
        'data-filled:bg-glaze-periwinkle-100/60 data-filled:text-glaze-periwinkle-900',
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
      className={cn('px-0.5 text-[17px] font-bold text-glaze-n300', className)}
      {...props}
    >
      {children ?? '·'}
    </BaseOTPField.Separator>
  )
}
```
