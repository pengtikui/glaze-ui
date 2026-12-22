# Menubar

> Desktop-style top menu bar.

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

- Horizontal top command bar with multiple menus (File / Edit / View) in desktop editors, IDEs, or workbenches
- Long menus: wrap MenubarMenu or MenubarSub in MenuFilterProvider to add a search box
- MenubarShortcut displays the key combination. Bind the shortcut in your app

| Alternative | When to Choose It Instead |
| --- | --- |
| [NavigationMenu](/llms/components/navigation-menu.md) | Top-level site navigation with rich multi-column dropdowns |
| [Toolbar](/llms/components/toolbar.md) | Direct icon buttons and toggles for quick actions |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Switch between top-level menus |
| `↑ / ↓` | Move between items in the open menu |
| `Esc` | Close the active menu |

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

Extends: `BaseMenu.RadioGroup.Props<Value>`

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
| `data-popup-open` | Present on the active menu trigger |
| `data-instant` | Removes transition delay when switching quickly between menus |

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
        'inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 text-sm font-medium text-glaze-n900 select-none outline-none transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-raised data-popup-open:bg-glaze-raised data-popup-open:shadow-glaze-subtle',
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

export function MenubarRadioGroup<Value = any>(props: BaseMenu.RadioGroup.Props<Value>) {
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
