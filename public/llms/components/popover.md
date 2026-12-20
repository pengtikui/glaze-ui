# Popover (气泡卡片)

> 点击后弹出的小面板，可以放表单和操作。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/popover
```

- **Registry JSON**: `/r/popover.json`
- **Import Path**: `@/components/ui/popover`
- **Exports**: `Popover`, `PopoverTrigger`, `PopoverClose`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`
- **Base UI Primitive**: `@base-ui/react/popover` ([Base UI Docs](https://base-ui.com/react/components/popover))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 点击触发器后在就近位置展开表单、筛选器、快捷设置或复杂交互内容

| Alternative | When to Choose It Instead |
| --- | --- |
| [Tooltip (文字提示)](/llms/components/tooltip.md) | 仅展示简短纯文字提示，里面没有任何可点击控件 |
| [PreviewCard (悬停预览)](/llms/components/preview-card.md) | 鼠标悬停在链接/用户名上预览卡片信息 |
| [Menu (下拉菜单)](/llms/components/menu.md) | 弹层里只是垂直排列的命令项 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | 打开或关闭气泡卡片 |
| `Esc` | 关闭并将焦点归还触发器 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Popover

Extends: `React.ComponentProps<typeof BasePopover.Root>`

Inherits standard Base UI / HTML element props.

### PopoverTrigger

Extends: `React.ComponentProps<typeof BasePopover.Trigger>`

Inherits standard Base UI / HTML element props.

### PopoverClose

Extends: `React.ComponentProps<typeof BasePopover.Close>`

Inherits standard Base UI / HTML element props.

### PopoverContent

Extends: `React.ComponentProps<typeof BasePopover.Popup>, Pick<
      PopoverPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    >`

Inherits standard Base UI / HTML element props.

### PopoverHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### PopoverTitle

Extends: `React.ComponentProps<typeof BasePopover.Title>`

Inherits standard Base UI / HTML element props.

### PopoverDescription

Extends: `React.ComponentProps<typeof BasePopover.Description>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | 气泡处于打开态 |
| `data-side` | 实际弹出方向（top | bottom | left | right） |
| `data-starting-style` | 进场起点 |
| `data-ending-style` | 退场终点 |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

type PopoverPositionerProps = React.ComponentProps<typeof BasePopover.Positioner>

export interface PopoverContentProps
  extends React.ComponentProps<typeof BasePopover.Popup>,
    Pick<
      PopoverPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    > {}

export function Popover(props: React.ComponentProps<typeof BasePopover.Root>) {
  return <BasePopover.Root {...props} />
}

export function PopoverTrigger(props: React.ComponentProps<typeof BasePopover.Trigger>) {
  return (
    <PopupTriggerScope>
      <BasePopover.Trigger data-slot="popover-trigger" {...props} />
    </PopupTriggerScope>
  )
}

export function PopoverClose(props: React.ComponentProps<typeof BasePopover.Close>) {
  return <BasePopover.Close data-slot="popover-close" {...props} />
}

/** 弹出面板，定位参数（`side`、`align`、`sideOffset`……）直接写在这里。 */
export function PopoverContent({
  className,
  side = 'bottom',
  sideOffset = 8,
  align = 'center',
  alignOffset,
  anchor,
  collisionPadding,
  collisionAvoidance,
  sticky,
  positionMethod,
  ...props
}: PopoverContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        sticky={sticky}
        positionMethod={positionMethod}
        className="z-50"
      >
        <BasePopover.Popup
          data-slot="popover-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'flex w-75 flex-col gap-3.5 p-5', className)}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

export function PopoverHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="popover-header"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  )
}

export function PopoverTitle({
  className,
  ...props
}: React.ComponentProps<typeof BasePopover.Title>) {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      className={cn('font-glaze-display text-[15px] font-bold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<typeof BasePopover.Description>) {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      className={cn('text-[14px] leading-relaxed text-glaze-n600', className)}
      {...props}
    />
  )
}
```
