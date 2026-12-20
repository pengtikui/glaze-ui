# AlertDialog (确认对话框)

> 删除等不可撤销操作前的确认框，点击遮罩不会关闭。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/alert-dialog
```

- **Registry JSON**: `/r/alert-dialog.json`
- **Import Path**: `@/components/ui/alert-dialog`
- **Exports**: `AlertDialog`, `AlertDialogTrigger`, `AlertDialogPortal`, `AlertDialogOverlay`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`
- **Base UI Primitive**: `@base-ui/react/alert-dialog` ([Base UI Docs](https://base-ui.com/react/components/alert-dialog))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/style`

## When to Use & Alternatives

- 破坏性操作或必须明确表态的二次确认（删除数据、停用账号、放弃未保存改动）
- 点击外部遮罩不会关闭，强制点击确认或取消按钮

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog (对话框)](/llms/components/dialog.md) | 常规表单或信息展示弹窗 |
| [HoldButton (长按确认按钮)](/llms/components/hold-button.md) | 希望原地长按防误触，避免弹窗打断节奏 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | 在取消与确认按钮间切换 |
| `Esc` | 按取消路径退出 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### AlertDialog

Extends: `React.ComponentProps<typeof BaseAlertDialog.Root>`

Inherits standard Base UI / HTML element props.

### AlertDialogTrigger

Extends: `React.ComponentProps<typeof BaseAlertDialog.Trigger>`

Inherits standard Base UI / HTML element props.

### AlertDialogPortal

Extends: `React.ComponentProps<typeof BaseAlertDialog.Portal>`

Inherits standard Base UI / HTML element props.

### AlertDialogOverlay

Extends: `React.ComponentProps<typeof BaseAlertDialog.Backdrop>`

Inherits standard Base UI / HTML element props.

### AlertDialogContent

Extends: `React.ComponentProps<typeof BaseAlertDialog.Popup>`

Inherits standard Base UI / HTML element props.

### AlertDialogHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AlertDialogFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AlertDialogTitle

Extends: `React.ComponentProps<typeof BaseAlertDialog.Title>`

Inherits standard Base UI / HTML element props.

### AlertDialogDescription

Extends: `React.ComponentProps<typeof BaseAlertDialog.Description>`

Inherits standard Base UI / HTML element props.

### AlertDialogAction

Inherits standard Base UI / HTML element props.

### AlertDialogCancel

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | 确认框已打开 |
| `data-starting-style` | 进场动画起点 |
| `data-ending-style` | 退场动画终点 |

### CSS Variables

- `--glaze-dur-base`
- `--glaze-dur-modal-exit`

## Source Code

```tsx
import * as React from 'react'
import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'

export type AlertDialogActionProps = React.ComponentProps<typeof Button>

export function AlertDialog(props: React.ComponentProps<typeof BaseAlertDialog.Root>) {
  return <BaseAlertDialog.Root {...props} />
}

export function AlertDialogTrigger(props: React.ComponentProps<typeof BaseAlertDialog.Trigger>) {
  return <BaseAlertDialog.Trigger data-slot="alert-dialog-trigger" {...props} />
}

export function AlertDialogPortal(props: React.ComponentProps<typeof BaseAlertDialog.Portal>) {
  return <BaseAlertDialog.Portal data-slot="alert-dialog-portal" {...props} />
}

export function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof BaseAlertDialog.Backdrop>) {
  return (
    <BaseAlertDialog.Backdrop
      data-slot="alert-dialog-overlay"
      className={cn('glaze-dialog-backdrop fixed inset-0 z-50 bg-glaze-scrim', className)}
      {...props}
    />
  )
}

/** 确认框面板，默认最大宽度 420px，点击遮罩不会关闭。 */
export function AlertDialogContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseAlertDialog.Popup>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <BaseAlertDialog.Viewport
        data-slot="alert-dialog-viewport"
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto p-4"
      >
        <BaseAlertDialog.Popup
          data-slot="alert-dialog-content"
          className={cn(
            'glaze-dialog-popup m-auto w-full max-w-105 shrink-0 rounded-tile bg-glaze-n0 p-6 shadow-glaze-modal outline-none',
            className,
          )}
          {...props}
        />
      </BaseAlertDialog.Viewport>
    </AlertDialogPortal>
  )
}

export function AlertDialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="alert-dialog-header" className={cn('flex flex-col gap-2', className)} {...props} />
  )
}

export function AlertDialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn('mt-6 flex items-center justify-end gap-2', className)}
      {...props}
    />
  )
}

export function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof BaseAlertDialog.Title>) {
  return (
    <BaseAlertDialog.Title
      data-slot="alert-dialog-title"
      className={cn('font-glaze-display text-[22px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseAlertDialog.Description>) {
  return (
    <BaseAlertDialog.Description
      data-slot="alert-dialog-description"
      className={cn('text-[14px] leading-relaxed text-glaze-n700', className)}
      {...props}
    />
  )
}

/** 确认按钮，点击后关闭确认框。危险操作传 `variant="danger"`。 */
export function AlertDialogAction({ variant = 'primary', ...props }: AlertDialogActionProps) {
  return (
    <BaseAlertDialog.Close
      data-slot="alert-dialog-action"
      render={<Button variant={variant} {...props} />}
    />
  )
}

export function AlertDialogCancel({ variant = 'secondary', ...props }: AlertDialogActionProps) {
  return (
    <BaseAlertDialog.Close
      data-slot="alert-dialog-cancel"
      render={<Button variant={variant} {...props} />}
    />
  )
}
```
