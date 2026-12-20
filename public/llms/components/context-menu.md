# ContextMenu (右键菜单)

> 右键弹出的菜单。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/context-menu
```

- **Registry JSON**: `/r/context-menu.json`
- **Import Path**: `@/components/ui/context-menu`
- **Exports**: `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent`
- **Base UI Primitive**: `@base-ui/react/context-menu` ([Base UI Docs](https://base-ui.com/react/components/context-menu))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/menu`, `@glaze/motion`

## When to Use & Alternatives

- 表格行、文件树节点、画布元素或聊天消息的右键快捷操作
- 把高频次级操作藏进右键，避免每个节点堆满图标按钮

| Alternative | When to Choose It Instead |
| --- | --- |
| [Menu (下拉菜单)](/llms/components/menu.md) | 需要页面上可见的「更多」触发按钮（对触屏用户更友好） |
| [ActionBar (批量操作栏)](/llms/components/action-bar.md) | 同时勾选多条记录进行批量操作 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Shift + F10 / Menu` | 键盘打开当前焦点区域的右键菜单 |
| `↑ / ↓ / Enter` | 导航并执行菜单项 |
| `Esc` | 关闭右键菜单 |

## API Reference

### ContextMenu

Extends: `React.ComponentProps<typeof BaseContextMenu.Root>`

Inherits standard Base UI / HTML element props.

### ContextMenuTrigger

Extends: `React.ComponentProps<typeof BaseContextMenu.Trigger>`

Inherits standard Base UI / HTML element props.

### ContextMenuContent

Extends: `React.ComponentProps<typeof BaseContextMenu.Popup>, Pick<
      ContextMenuPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'collisionPadding' | 'sticky'
    >`

Inherits standard Base UI / HTML element props.

### ContextMenuItem

Inherits standard Base UI / HTML element props.

### ContextMenuCheckboxItem

Extends: `React.ComponentProps<typeof MenuCheckboxItem>`

Inherits standard Base UI / HTML element props.

### ContextMenuRadioGroup

Extends: `React.ComponentProps<typeof MenuRadioGroup>`

Inherits standard Base UI / HTML element props.

### ContextMenuRadioItem

Extends: `React.ComponentProps<typeof MenuRadioItem>`

Inherits standard Base UI / HTML element props.

### ContextMenuGroup

Extends: `React.ComponentProps<typeof MenuGroup>`

Inherits standard Base UI / HTML element props.

### ContextMenuLabel

Extends: `React.ComponentProps<typeof MenuLabel>`

Inherits standard Base UI / HTML element props.

### ContextMenuSeparator

Extends: `React.ComponentProps<typeof MenuSeparator>`

Inherits standard Base UI / HTML element props.

### ContextMenuShortcut

Extends: `React.ComponentProps<typeof MenuShortcut>`

Inherits standard Base UI / HTML element props.

### ContextMenuSub

Extends: `React.ComponentProps<typeof MenuSub>`

Inherits standard Base UI / HTML element props.

### ContextMenuSubTrigger

Extends: `React.ComponentProps<typeof MenuSubTrigger>`

Inherits standard Base UI / HTML element props.

### ContextMenuSubContent

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 上下文菜单展开态 |
| `data-highlighted` | 高亮菜单项 |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  type MenuContentProps,
  type MenuItemProps,
} from '@/components/ui/menu'

type ContextMenuPositionerProps = React.ComponentProps<typeof BaseContextMenu.Positioner>

export interface ContextMenuContentProps
  extends React.ComponentProps<typeof BaseContextMenu.Popup>,
    Pick<
      ContextMenuPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'collisionPadding' | 'sticky'
    > {}

export function ContextMenu(props: React.ComponentProps<typeof BaseContextMenu.Root>) {
  return <BaseContextMenu.Root {...props} />
}

/** 右键生效的区域，默认渲染为 `div`。 */
export function ContextMenuTrigger({
  className,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Trigger>) {
  return (
    <BaseContextMenu.Trigger
      data-slot="context-menu-trigger"
      className={cn('outline-none', className)}
      {...props}
    />
  )
}

export function ContextMenuContent({
  className,
  side,
  sideOffset,
  align,
  alignOffset,
  collisionPadding,
  sticky,
  ...props
}: ContextMenuContentProps) {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        sticky={sticky}
        className="z-50"
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'min-w-52 p-1.5', className)}
          {...props}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
}

export function ContextMenuItem(props: MenuItemProps) {
  return <MenuItem data-slot="context-menu-item" {...props} />
}

export function ContextMenuCheckboxItem(props: React.ComponentProps<typeof MenuCheckboxItem>) {
  return <MenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />
}

export function ContextMenuRadioGroup(props: React.ComponentProps<typeof MenuRadioGroup>) {
  return <MenuRadioGroup data-slot="context-menu-radio-group" {...props} />
}

export function ContextMenuRadioItem(props: React.ComponentProps<typeof MenuRadioItem>) {
  return <MenuRadioItem data-slot="context-menu-radio-item" {...props} />
}

export function ContextMenuGroup(props: React.ComponentProps<typeof MenuGroup>) {
  return <MenuGroup data-slot="context-menu-group" {...props} />
}

export function ContextMenuLabel(props: React.ComponentProps<typeof MenuLabel>) {
  return <MenuLabel data-slot="context-menu-label" {...props} />
}

export function ContextMenuSeparator(props: React.ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator data-slot="context-menu-separator" {...props} />
}

export function ContextMenuShortcut(props: React.ComponentProps<typeof MenuShortcut>) {
  return <MenuShortcut data-slot="context-menu-shortcut" {...props} />
}

export function ContextMenuSub(props: React.ComponentProps<typeof MenuSub>) {
  return <MenuSub {...props} />
}

export function ContextMenuSubTrigger(props: React.ComponentProps<typeof MenuSubTrigger>) {
  return <MenuSubTrigger data-slot="context-menu-sub-trigger" {...props} />
}

export function ContextMenuSubContent(props: MenuContentProps) {
  return <MenuSubContent data-slot="context-menu-sub-content" {...props} />
}
```
