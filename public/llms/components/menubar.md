# Menubar (菜单栏)

> 桌面应用那样的顶部菜单栏。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/menubar
```

- **Registry JSON**: `/r/menubar.json`
- **Import Path**: `@/components/ui/menubar`
- **Exports**: `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarGroup`, `MenubarLabel`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`
- **Base UI Primitive**: `@base-ui/react/menubar` ([Base UI Docs](https://base-ui.com/react/components/menubar))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/menu`, `@glaze/style`

## When to Use & Alternatives

- 桌面端编辑器、IDE 或工作台顶部的多组水平菜单栏（文件 / 编辑 / 视图）

| Alternative | When to Choose It Instead |
| --- | --- |
| [NavigationMenu (导航菜单)](/llms/components/navigation-menu.md) | 营销站或文档站顶部带富内容下拉的站点导航 |
| [Toolbar (工具栏)](/llms/components/toolbar.md) | 以单点图标按钮、切换键为主的操作工具条 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | 在顶层菜单组间切换 |
| `↑ / ↓` | 在展开菜单项间移动 |
| `Esc` | 关闭当前菜单 |

## API Reference

### Menubar

Extends: `React.ComponentProps<typeof BaseMenubar>`

Inherits standard Base UI / HTML element props.

### MenubarMenu

Extends: `React.ComponentProps<typeof BaseMenu.Root>`

Inherits standard Base UI / HTML element props.

### MenubarTrigger

Extends: `React.ComponentProps<typeof BaseMenu.Trigger>`

Inherits standard Base UI / HTML element props.

### MenubarContent

Inherits standard Base UI / HTML element props.

### MenubarItem

Inherits standard Base UI / HTML element props.

### MenubarCheckboxItem

Extends: `React.ComponentProps<typeof MenuCheckboxItem>`

Inherits standard Base UI / HTML element props.

### MenubarRadioGroup

Extends: `React.ComponentProps<typeof MenuRadioGroup>`

Inherits standard Base UI / HTML element props.

### MenubarRadioItem

Extends: `React.ComponentProps<typeof MenuRadioItem>`

Inherits standard Base UI / HTML element props.

### MenubarGroup

Extends: `React.ComponentProps<typeof MenuGroup>`

Inherits standard Base UI / HTML element props.

### MenubarLabel

Extends: `React.ComponentProps<typeof MenuLabel>`

Inherits standard Base UI / HTML element props.

### MenubarSeparator

Extends: `React.ComponentProps<typeof MenuSeparator>`

Inherits standard Base UI / HTML element props.

### MenubarShortcut

Extends: `React.ComponentProps<typeof MenuShortcut>`

Inherits standard Base UI / HTML element props.

### MenubarSub

Extends: `React.ComponentProps<typeof MenuSub>`

Inherits standard Base UI / HTML element props.

### MenubarSubTrigger

Extends: `React.ComponentProps<typeof MenuSubTrigger>`

Inherits standard Base UI / HTML element props.

### MenubarSubContent

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 当前激活菜单触发器 |
| `data-instant` | 菜单之间快速切换时消除过渡延迟 |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { Menubar as BaseMenubar } from '@base-ui/react/menubar'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { cn } from 'cn'
import {
  MenuCheckboxItem,
  MenuContent,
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

export function Menubar({ className, ...props }: React.ComponentProps<typeof BaseMenubar>) {
  return (
    <BaseMenubar
      data-slot="menubar"
      className={cn('inline-flex items-center gap-1 rounded-full bg-glaze-n50 p-1', className)}
      {...props}
    />
  )
}

export function MenubarMenu(props: React.ComponentProps<typeof BaseMenu.Root>) {
  return <BaseMenu.Root {...props} />
}

export function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof BaseMenu.Trigger>) {
  return (
    <BaseMenu.Trigger
      data-slot="menubar-trigger"
      className={cn(
        'inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 text-[14px] font-semibold text-glaze-n900 select-none outline-none transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-raised data-popup-open:bg-glaze-raised data-popup-open:shadow-glaze-subtle',
        className,
      )}
      {...props}
    />
  )
}

export function MenubarContent({ align = 'start', className, ...props }: MenuContentProps) {
  return (
    <MenuContent
      data-slot="menubar-content"
      align={align}
      className={cn('min-w-45', className)}
      {...props}
    />
  )
}

export function MenubarItem(props: MenuItemProps) {
  return <MenuItem data-slot="menubar-item" {...props} />
}

export function MenubarCheckboxItem(props: React.ComponentProps<typeof MenuCheckboxItem>) {
  return <MenuCheckboxItem data-slot="menubar-checkbox-item" {...props} />
}

export function MenubarRadioGroup(props: React.ComponentProps<typeof MenuRadioGroup>) {
  return <MenuRadioGroup data-slot="menubar-radio-group" {...props} />
}

export function MenubarRadioItem(props: React.ComponentProps<typeof MenuRadioItem>) {
  return <MenuRadioItem data-slot="menubar-radio-item" {...props} />
}

export function MenubarGroup(props: React.ComponentProps<typeof MenuGroup>) {
  return <MenuGroup data-slot="menubar-group" {...props} />
}

export function MenubarLabel(props: React.ComponentProps<typeof MenuLabel>) {
  return <MenuLabel data-slot="menubar-label" {...props} />
}

export function MenubarSeparator(props: React.ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator data-slot="menubar-separator" {...props} />
}

export function MenubarShortcut(props: React.ComponentProps<typeof MenuShortcut>) {
  return <MenuShortcut data-slot="menubar-shortcut" {...props} />
}

export function MenubarSub(props: React.ComponentProps<typeof MenuSub>) {
  return <MenuSub {...props} />
}

export function MenubarSubTrigger(props: React.ComponentProps<typeof MenuSubTrigger>) {
  return <MenuSubTrigger data-slot="menubar-sub-trigger" {...props} />
}

export function MenubarSubContent(props: MenuContentProps) {
  return <MenuSubContent data-slot="menubar-sub-content" {...props} />
}
```
