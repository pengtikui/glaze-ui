# ContextMenu

> Menu opened by right-clicking a target area.

- Install: `npx shadcn@latest add @glaze/context-menu`
- Import from: `@/components/ui/context-menu`
- Exports: `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent`
- Built on: `@base-ui/react/context-menu` ([Base UI docs](https://base-ui.com/react/components/context-menu.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/menu`, `@glaze/motion`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/context-menu.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/context-menu-demo.json

## Usage

```tsx
import { CopyIcon, ShareNetworkIcon, TrashIcon } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <CopyIcon size={15} />
          Copy link
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <ShareNetworkIcon size={15} />
          Share
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <TrashIcon size={15} />
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

## Examples

### Checkable items

```tsx
import * as React from 'react'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  const [showGrid, setShowGrid] = React.useState(true)
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          Show grid
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

### Card context menu

```tsx
import { CopyIcon, EyeIcon, TrashIcon } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-tile bg-glaze-n0 p-4 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        US East edge #1
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <EyeIcon size={15} />
          View node logs
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon size={15} />
          Copy node ID
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <TrashIcon size={15} />
          Restart node
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

### Groups, radio items, and submenus

Compose radio groups with ContextMenuGroup, ContextMenuLabel, and ContextMenuRadioGroup, and nest menus with ContextMenuSub; wrap it in MenuFilterProvider to make it searchable.

```tsx
import * as React from 'react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuList,
} from '@/components/ui/menu'

const FOLDERS = ['Product docs', 'Contracts', 'Finance reports', 'Hiring', 'Marketing assets', 'Design files', 'Customer files', 'Archive']

export function Example() {
  const [sortBy, setSortBy] = React.useState('updated')
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        Right-click for radio items and submenus
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Sort by</ContextMenuLabel>
          <ContextMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <ContextMenuRadioItem value="updated">Last updated</ContextMenuRadioItem>
            <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
            <ContextMenuRadioItem value="size">Size</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <MenuFilterProvider autoHighlight>
          <ContextMenuSub>
            <ContextMenuSubTrigger>Move to folder</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <MenuInput aria-label="Search folders" placeholder="Search folders" />
              <MenuEmpty>No matching folder</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <ContextMenuItem key={folder}>{folder}</ContextMenuItem>
                ))}
              </MenuList>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </MenuFilterProvider>
        <ContextMenuItem disabled>Restore previous version</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
```

## When to Use & Alternatives

- Right-click shortcuts on table rows, file tree nodes, canvas elements, or chat messages
- Tucks frequent secondary actions into right-click to avoid cluttering every row with icon buttons
- Long submenus: wrap ContextMenuSub in MenuFilterProvider to add a search box. The context menu itself is not searchable
- ContextMenuShortcut displays the key combination. Bind the shortcut in your app

| Alternative | When to Choose It Instead |
| --- | --- |
| [Menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md) | Visible "More" trigger button on the page (better for touch devices) |
| [ActionBar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md) | Bulk actions across multiple selected records |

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

Also takes the props of [Base UI ContextMenu.Root](https://base-ui.com/react/components/context-menu.md).

### ContextMenuTrigger

Also takes the props of [Base UI ContextMenu.Trigger](https://base-ui.com/react/components/context-menu.md).

### ContextMenuContent

Also takes the props of [Base UI ContextMenu.Popup](https://base-ui.com/react/components/context-menu.md), `ContextMenuPositioner` (this page). Narrowed as `React.ComponentProps<typeof BaseContextMenu.Popup>, Pick< ContextMenuPositionerProps, 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'collisionPadding' \| 'sticky' >`.

### ContextMenuItem

No props.

### ContextMenuCheckboxItem

Also takes the props of [MenuCheckboxItem](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuRadioGroup

Also takes the props of [Base UI Menu.RadioGroup](https://base-ui.com/react/components/menu.md).

### ContextMenuRadioItem

Also takes the props of [MenuRadioItem](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuGroup

Also takes the props of [MenuGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuLabel

Also takes the props of [MenuLabel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuSeparator

Also takes the props of [MenuSeparator](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuShortcut

Also takes the props of [MenuShortcut](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuSub

Also takes the props of [MenuSub](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuSubTrigger

Also takes the props of [MenuSubTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### ContextMenuSubContent

No props.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the context menu is open |
| `data-highlighted` | Present on the highlighted menu item |

### CSS Variables

- `--transform-origin`
