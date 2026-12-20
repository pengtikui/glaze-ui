# NavigationMenu (导航菜单)

> 带下拉面板的网站导航。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/navigation-menu
```

- **Registry JSON**: `/r/navigation-menu.json`
- **Import Path**: `@/components/ui/navigation-menu`
- **Exports**: `navigationMenuTriggerStyle`, `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`
- **Base UI Primitive**: `@base-ui/react/navigation-menu` ([Base UI Docs](https://base-ui.com/react/components/navigation-menu))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 站点顶部导航栏，悬停或点击展开多列分组链接与产品入口

| Alternative | When to Choose It Instead |
| --- | --- |
| [Sidebar (侧边栏)](/llms/components/sidebar.md) | 应用左侧持久展开的多级导航目录 |
| [Tabs (标签页)](/llms/components/tabs.md) | 同一页面内的内容视图切换 |
| [Menubar (菜单栏)](/llms/components/menubar.md) | 应用内命令式下拉菜单栏 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / ← / →` | 在顶级导航项间移动 |
| `Enter / Space` | 展开导航面板或跳转链接 |
| `Esc` | 收起导航面板 |

## API Reference

### navigationMenuTriggerStyle

Inherits standard Base UI / HTML element props.

### NavigationMenu

Extends: `React.ComponentProps<typeof BaseNav.Root>`

Inherits standard Base UI / HTML element props.

### NavigationMenuList

Extends: `React.ComponentProps<typeof BaseNav.List>`

Inherits standard Base UI / HTML element props.

### NavigationMenuItem

Extends: `React.ComponentProps<typeof BaseNav.Item>`

Inherits standard Base UI / HTML element props.

### NavigationMenuTrigger

Extends: `React.ComponentProps<typeof BaseNav.Trigger>`

Inherits standard Base UI / HTML element props.

### NavigationMenuContent

Extends: `React.ComponentProps<typeof BaseNav.Content>`

Inherits standard Base UI / HTML element props.

### NavigationMenuLink

Extends: `React.ComponentProps<typeof BaseNav.Link>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 导航面板展开态 |
| `data-active` | 当前激活导航链接 |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { NavigationMenu as BaseNav } from '@base-ui/react/navigation-menu'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'

/** 顶层触发器的样式，也可以给顶层的 `NavigationMenuLink` 用。 */
export function navigationMenuTriggerStyle() {
  return 'group inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-0 text-[14px] font-semibold text-glaze-n900 select-none outline-none transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-raised data-popup-open:bg-glaze-raised data-popup-open:shadow-glaze-subtle'
}

/** 导航根节点，下拉面板的弹层已包含在内。 */
export function NavigationMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNav.Root>) {
  return (
    <BaseNav.Root
      data-slot="navigation-menu"
      className={cn('relative inline-flex', className)}
      {...props}
    >
      {children}
      <NavigationMenuViewport />
    </BaseNav.Root>
  )
}

export function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof BaseNav.List>) {
  return (
    <BaseNav.List
      data-slot="navigation-menu-list"
      className={cn('flex items-center gap-1 rounded-full bg-glaze-n50 p-1', className)}
      {...props}
    />
  )
}

export function NavigationMenuItem(props: React.ComponentProps<typeof BaseNav.Item>) {
  return <BaseNav.Item data-slot="navigation-menu-item" {...props} />
}

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNav.Trigger>) {
  return (
    <BaseNav.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), className)}
      {...props}
    >
      {children}
      <BaseNav.Icon className="transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-popup-open:rotate-180">
        <CaretDown size={14} weight="bold" />
      </BaseNav.Icon>
    </BaseNav.Trigger>
  )
}

export function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseNav.Content>) {
  return (
    <BaseNav.Content
      data-slot="navigation-menu-content"
      className={cn('grid w-80 gap-0.5', className)}
      {...props}
    />
  )
}

export function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof BaseNav.Link>) {
  return (
    <BaseNav.Link
      data-slot="navigation-menu-link"
      className={cn(
        'flex cursor-pointer flex-col gap-0.5 rounded-control px-3 py-2 text-left text-glaze-n900 outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n25',
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport() {
  return (
    <BaseNav.Portal>
      <BaseNav.Positioner sideOffset={8} className="z-50">
        <BaseNav.Popup
          data-slot="navigation-menu-popup"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'p-1.5')}
        >
          <BaseNav.Viewport data-slot="navigation-menu-viewport" />
        </BaseNav.Popup>
      </BaseNav.Positioner>
    </BaseNav.Portal>
  )
}
```
