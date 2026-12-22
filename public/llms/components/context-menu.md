# ContextMenu

> Menu opened by right-clicking a target area.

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

- Right-click shortcuts on table rows, file tree nodes, canvas elements, or chat messages
- Tucks frequent secondary actions into right-click to avoid cluttering every row with icon buttons
- Long submenus: wrap ContextMenuSub in MenuFilterProvider to add a search box. The context menu itself is not searchable
- ContextMenuShortcut displays the key combination. Bind the shortcut in your app

| Alternative | When to Choose It Instead |
| --- | --- |
| [Menu](/llms/components/menu.md) | Visible "More" trigger button on the page (better for touch devices) |
| [ActionBar](/llms/components/action-bar.md) | Bulk actions across multiple selected records |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab` | Focus the trigger. Set tabIndex={0} on the default div |
| `Menu / Shift + F10` | Open the context menu for the focused trigger. Key support varies by system and browser |
| `↑ / ↓` | Move between menu items |
| `Enter` | Activate the focused item |
| `Esc` | Close the context menu |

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

Extends: `BaseMenu.RadioGroup.Props<Value>`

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
| `data-popup-open` | Present when the context menu is open |
| `data-highlighted` | Present on the highlighted menu item |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import type { Menu as BaseMenu } from '@base-ui/react/menu'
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

/** Area that responds to right-click; renders a `div` by default. */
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

export function ContextMenuRadioGroup<Value = any>(props: BaseMenu.RadioGroup.Props<Value>) {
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
