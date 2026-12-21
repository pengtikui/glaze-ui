# NavigationMenu

> Site navigation bar with expandable dropdown panels.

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

- Site header navigation with hover or click multi-column link panels and product entries

| Alternative | When to Choose It Instead |
| --- | --- |
| [Sidebar](/llms/components/sidebar.md) | Persistent multi-level app navigation on the left edge |
| [Tabs](/llms/components/tabs.md) | Switching views within the same page |
| [Menubar](/llms/components/menubar.md) | Desktop-style command dropdown bar |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / ← / →` | Move between top-level navigation items |
| `Enter / Space` | Open the panel when its trigger button has focus |
| `Enter` | Follow the focused link |
| `Esc` | Collapse the navigation panel |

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
| `data-popup-open` | Present when the navigation panel is open |
| `data-active` | Present on the active navigation link |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { NavigationMenu as BaseNav } from '@base-ui/react/navigation-menu'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'

/** Style of top-level triggers; also usable on a top-level `NavigationMenuLink`. */
export function navigationMenuTriggerStyle() {
  return 'group inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-0 text-sm font-medium text-glaze-n900 select-none outline-none transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-raised data-popup-open:bg-glaze-raised data-popup-open:shadow-glaze-subtle'
}

/** Navigation root; includes the popup for dropdown panels. */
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
