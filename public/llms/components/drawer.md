# Drawer (抽屉)

> 从侧边或底部滑出的面板。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/drawer
```

- **Registry JSON**: `/r/drawer.json`
- **Import Path**: `@/components/ui/drawer`
- **Exports**: `Drawer`, `DrawerTrigger`, `DrawerClose`, `DrawerPortal`, `DrawerOverlay`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`
- **Base UI Primitive**: `@base-ui/react/drawer` ([Base UI Docs](https://base-ui.com/react/components/drawer))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 承载详情侧栏、多条件筛选面板、配置表单或移动端底部操作面板
- 通过 side（right / left / bottom / top）和 DrawerContent 的 className 控制尺寸

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog (对话框)](/llms/components/dialog.md) | 短平快的居中焦点任务 |
| [Sidebar (侧边栏)](/llms/components/sidebar.md) | 需要常驻页面一侧、不遮挡主画布的导航栏 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | 焦点保持在抽屉内部 |
| `Esc` | 关闭抽屉并归还焦点 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Drawer

Extends: `React.ComponentProps<typeof BaseDrawer.Root>`

Inherits standard Base UI / HTML element props.

### DrawerTrigger

Extends: `React.ComponentProps<typeof BaseDrawer.Trigger>`

Inherits standard Base UI / HTML element props.

### DrawerClose

Extends: `React.ComponentProps<typeof BaseDrawer.Close>`

Inherits standard Base UI / HTML element props.

### DrawerPortal

Extends: `React.ComponentProps<typeof BaseDrawer.Portal>`

Inherits standard Base UI / HTML element props.

### DrawerOverlay

Extends: `React.ComponentProps<typeof BaseDrawer.Backdrop>`

Inherits standard Base UI / HTML element props.

### DrawerContent

Extends: `React.ComponentProps<typeof BaseDrawer.Popup>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showCloseButton?` | `boolean` | `true` | 右上角的关闭按钮 |

### DrawerHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DrawerTitle

Extends: `React.ComponentProps<typeof BaseDrawer.Title>`

Inherits standard Base UI / HTML element props.

### DrawerDescription

Extends: `React.ComponentProps<typeof BaseDrawer.Description>`

Inherits standard Base UI / HTML element props.

### DrawerBody

Extends: `React.ComponentProps<typeof BaseDrawer.Content>`

Inherits standard Base UI / HTML element props.

### DrawerFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-swipe-direction` | 滑出方向（right | left | down | up） |
| `data-swiping` | 用户正在拖动关闭抽屉 |
| `data-starting-style` | 进场初始位置 |
| `data-ending-style` | 退场目标位置 |

### CSS Variables

- `--drawer-swipe-movement-x`
- `--drawer-swipe-movement-y`
- `--glaze-dur-drawer-in`

## Source Code

```tsx
import * as React from 'react'
import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export interface DrawerProps extends React.ComponentProps<typeof BaseDrawer.Root> {}

/** 根组件，`swipeDirection` 决定滑出方向，默认从右侧。 */
export function Drawer(props: DrawerProps) {
  return <BaseDrawer.Root swipeDirection="right" {...props} />
}

export function DrawerTrigger(props: React.ComponentProps<typeof BaseDrawer.Trigger>) {
  return <BaseDrawer.Trigger data-slot="drawer-trigger" {...props} />
}

export function DrawerClose(props: React.ComponentProps<typeof BaseDrawer.Close>) {
  return <BaseDrawer.Close data-slot="drawer-close" {...props} />
}

export function DrawerPortal(props: React.ComponentProps<typeof BaseDrawer.Portal>) {
  return <BaseDrawer.Portal data-slot="drawer-portal" {...props} />
}

export function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof BaseDrawer.Backdrop>) {
  return (
    <BaseDrawer.Backdrop
      data-slot="drawer-overlay"
      className={cn('glaze-drawer-backdrop fixed inset-0 z-50 bg-glaze-scrim', className)}
      {...props}
    />
  )
}

export interface DrawerContentProps extends React.ComponentProps<typeof BaseDrawer.Popup> {
  /** 右上角的关闭按钮 */
  showCloseButton?: boolean
}

/** 面板本身。位置和默认尺寸由 `glaze-drawer-popup` 按滑出方向给出，`className` 可以直接覆盖。 */
export function DrawerContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DrawerContentProps) {
  return (
    <DrawerPortal>
      <DrawerOverlay />
      <BaseDrawer.Viewport data-slot="drawer-viewport" className="fixed inset-0 z-50 flex">
        <BaseDrawer.Popup
          data-slot="drawer-content"
          className={cn(
            'glaze-drawer-popup fixed flex flex-col rounded-tile bg-glaze-n0 shadow-glaze-modal outline-none',
            className,
          )}
          {...props}
        >
          <div
            data-slot="drawer-handle"
            aria-hidden
            className="mx-auto mt-3 hidden h-1.5 w-10 shrink-0 rounded-full bg-glaze-n100 in-data-[swipe-direction=down]:block"
          />
          {children}
          {showCloseButton && (
            <DrawerClose
              aria-label="关闭"
              className={cn(
                'absolute top-5 right-6 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900 in-data-[swipe-direction=down]:top-9.5',
                PRESS_CLASS,
              )}
            >
              <X size={16} weight="bold" />
            </DrawerClose>
          )}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </DrawerPortal>
  )
}

export function DrawerHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-header"
      className={cn('flex flex-col gap-1 px-6 pt-5 pr-16 pb-4', className)}
      {...props}
    />
  )
}

export function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof BaseDrawer.Title>) {
  return (
    <BaseDrawer.Title
      data-slot="drawer-title"
      className={cn('font-glaze-display text-[22px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseDrawer.Description>) {
  return (
    <BaseDrawer.Description
      data-slot="drawer-description"
      className={cn('text-[14px] text-glaze-n600', className)}
      {...props}
    />
  )
}

/** 可滚动的正文区，在这里拖动不会触发滑动关闭。 */
export function DrawerBody({
  className,
  ...props
}: React.ComponentProps<typeof BaseDrawer.Content>) {
  return (
    <BaseDrawer.Content
      data-slot="drawer-body"
      className={cn('flex-1 overflow-y-auto px-6 pb-6', className)}
      {...props}
    />
  )
}

export function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        'flex items-center justify-end gap-2 border-t border-glaze-n150 px-6 py-4',
        className,
      )}
      {...props}
    />
  )
}
```
