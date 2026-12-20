# Dialog (对话框)

> 居中弹出的对话框。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/dialog
```

- **Registry JSON**: `/r/dialog.json`
- **Import Path**: `@/components/ui/dialog`
- **Exports**: `Dialog`, `DialogTrigger`, `DialogClose`, `DialogPortal`, `DialogOverlay`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`
- **Base UI Primitive**: `@base-ui/react/dialog` ([Base UI Docs](https://base-ui.com/react/components/dialog))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 需要用户专注完成一个独立任务（新建项目、编辑表单、查看详情）
- 允许点击遮罩或按 Esc 随时取消退出

| Alternative | When to Choose It Instead |
| --- | --- |
| [AlertDialog (确认对话框)](/llms/components/alert-dialog.md) | 不可逆删除或关键确认，禁止点遮罩误关 |
| [Drawer (抽屉)](/llms/components/drawer.md) | 内容较长（日志、审批详情、筛选器）或希望保留主页面上下文 |
| [Popover (气泡卡片)](/llms/components/popover.md) | 轻量设置或就地编辑，不需要整页遮罩打断 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | 焦点限制在对话框内循环 |
| `Esc` | 关闭对话框并将焦点归还触发器 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Dialog

Extends: `React.ComponentProps<typeof BaseDialog.Root>`

Inherits standard Base UI / HTML element props.

### DialogTrigger

Extends: `React.ComponentProps<typeof BaseDialog.Trigger>`

Inherits standard Base UI / HTML element props.

### DialogClose

Extends: `React.ComponentProps<typeof BaseDialog.Close>`

Inherits standard Base UI / HTML element props.

### DialogPortal

Extends: `React.ComponentProps<typeof BaseDialog.Portal>`

Inherits standard Base UI / HTML element props.

### DialogOverlay

Extends: `React.ComponentProps<typeof BaseDialog.Backdrop>`

Inherits standard Base UI / HTML element props.

### DialogContent

Extends: `React.ComponentProps<typeof BaseDialog.Popup>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showCloseButton?` | `boolean` | `true` | 右上角的关闭按钮 |

### DialogHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DialogTitle

Extends: `React.ComponentProps<typeof BaseDialog.Title>`

Inherits standard Base UI / HTML element props.

### DialogDescription

Extends: `React.ComponentProps<typeof BaseDialog.Description>`

Inherits standard Base UI / HTML element props.

### DialogBody

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DialogFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | 对话框已打开 |
| `data-starting-style` | 进场动画起点 |
| `data-ending-style` | 退场动画终点 |

### CSS Variables

- `--glaze-dur-base`
- `--glaze-dur-modal-exit`
- `--radius-tile`

## Source Code

```tsx
import * as React from 'react'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export interface DialogContentProps extends React.ComponentProps<typeof BaseDialog.Popup> {
  /** 右上角的关闭按钮 */
  showCloseButton?: boolean
}

export function Dialog(props: React.ComponentProps<typeof BaseDialog.Root>) {
  return <BaseDialog.Root {...props} />
}

export function DialogTrigger(props: React.ComponentProps<typeof BaseDialog.Trigger>) {
  return <BaseDialog.Trigger data-slot="dialog-trigger" {...props} />
}

export function DialogClose(props: React.ComponentProps<typeof BaseDialog.Close>) {
  return <BaseDialog.Close data-slot="dialog-close" {...props} />
}

export function DialogPortal(props: React.ComponentProps<typeof BaseDialog.Portal>) {
  return <BaseDialog.Portal data-slot="dialog-portal" {...props} />
}

export function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof BaseDialog.Backdrop>) {
  return (
    <BaseDialog.Backdrop
      data-slot="dialog-overlay"
      className={cn('glaze-dialog-backdrop fixed inset-0 z-50 bg-glaze-scrim', className)}
      {...props}
    />
  )
}

/** 对话框面板，默认最大宽度 480px，`className` 可直接覆盖宽度、内边距和底色。 */
export function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <BaseDialog.Viewport
        data-slot="dialog-viewport"
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto p-4"
      >
        <BaseDialog.Popup
          data-slot="dialog-content"
          className={cn(
            'glaze-dialog-popup relative m-auto w-full max-w-[480px] shrink-0 rounded-tile bg-glaze-n0 p-6 shadow-glaze-modal outline-none',
            className,
          )}
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogClose
              aria-label="关闭"
              className={cn(
                'absolute top-6 right-6 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
                PRESS_CLASS,
              )}
            >
              <X size={16} weight="bold" />
            </DialogClose>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </DialogPortal>
  )
}

export function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn('flex min-h-8 flex-col gap-1 pr-12', className)}
      {...props}
    />
  )
}

export function DialogTitle({ className, ...props }: React.ComponentProps<typeof BaseDialog.Title>) {
  return (
    <BaseDialog.Title
      data-slot="dialog-title"
      className={cn('font-glaze-display text-[22px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description
      data-slot="dialog-description"
      className={cn('text-[14px] text-glaze-n600', className)}
      {...props}
    />
  )
}

export function DialogBody({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="dialog-body" className={cn('mt-4', className)} {...props} />
}

export function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn('mt-6 flex items-center justify-end gap-2', className)}
      {...props}
    />
  )
}
```
