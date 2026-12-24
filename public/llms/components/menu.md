# Menu

> Dropdown menu triggered by a button, with optional search.

- Install: `npx shadcn@latest add @glaze/menu`
- Import from: `@/components/ui/menu`
- Exports: `Menu`, `MenuFilterProvider`, `useMenuFilter`, `MenuTrigger`, `MenuPortal`, `MenuContent`, `MenuList`, `MenuInput`, `MenuClear`, `MenuEmpty`, `MenuItem`, `MenuLinkItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuGroup`, `MenuLabel`, `MenuSeparator`, `MenuShortcut`, `MenuSub`, `MenuSubTrigger`, `MenuSubContent`
- Built on: `@base-ui/react/menu` ([Base UI docs](https://base-ui.com/react/components/menu.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/input`, `@glaze/kbd`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/menu.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/menu-demo.json

## Usage

```tsx
import { CopyIcon, DownloadSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">More actions</Button>} />
      <MenuContent align="end">
        <MenuItem>
          <CopyIcon size={15} />
          Copy config
          <MenuShortcut>⌘C</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <DownloadSimpleIcon size={15} />
          Export JSON
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">
          <TrashIcon size={15} />
          Destroy instance
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
```

## Examples

### Callbacks and disabled items

```tsx
import { CopyIcon, SparkleIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@/components/ui/menu'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button>Deploy</Button>} />
      <MenuContent align="end">
        <MenuItem onClick={() => toast({ title: 'URL copied', status: 'normal' })}>
          <CopyIcon size={15} />
          Copy URL
        </MenuItem>
        <MenuItem disabled>
          <SparkleIcon size={15} />
          Roll back to previous version
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger" onClick={() => toast({ title: 'Instance destroyed', status: 'error' })}>
          <TrashIcon size={15} />
          Destroy instance
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
```

### Placement

Set side and align on MenuContent.

```tsx
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex gap-3">
      <Menu>
        <MenuTrigger render={<Button size="sm">Bottom start</Button>} />
        <MenuContent side="bottom" align="start">
          <MenuItem>New folder</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button size="sm">Top center</Button>} />
        <MenuContent side="top" align="center">
          <MenuItem>Copy config</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button size="sm">Right side</Button>} />
        <MenuContent side="right" align="start">
          <MenuItem>View details</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}
```

### Groups, checkboxes, and radio items

Organize options using MenuGroup, MenuLabel, MenuCheckboxItem, MenuRadioGroup, and MenuRadioItem; onValueChange receives the same type as value.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

type RefreshInterval = '10s' | '30s' | '5m'

export function Example() {
  const [showMetric, setShowMetric] = React.useState(true)
  const [interval, setInterval] = React.useState<RefreshInterval>('30s')

  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">Dashboard options</Button>} />
      <MenuContent align="start">
        <MenuGroup>
          <MenuLabel>Show</MenuLabel>
          <MenuCheckboxItem checked={showMetric} onCheckedChange={setShowMetric}>
            Year-over-year trend
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>Refresh interval</MenuLabel>
          <MenuRadioGroup value={interval} onValueChange={setInterval}>
            <MenuRadioItem value="10s">Every 10 sec</MenuRadioItem>
            <MenuRadioItem value="30s">Every 30 sec</MenuRadioItem>
            <MenuRadioItem value="5m">Every 5 min</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}
```

### Nested submenus and links

Build nested menus with MenuSub, MenuSubTrigger, and MenuSubContent; render navigation links with MenuLinkItem.

```tsx
import { EyeIcon, FolderPlusIcon, ShareNetworkIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">Workspace</Button>} />
      <MenuContent align="start">
        <MenuItem><FolderPlusIcon size={15} />New project</MenuItem>
        <MenuSub>
          <MenuSubTrigger><ShareNetworkIcon size={15} />Export format</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Export as CSV</MenuItem>
            <MenuItem>Export as JSON</MenuItem>
            <MenuItem>Export as PDF</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuLinkItem href="#examples"><EyeIcon size={15} />View full example</MenuLinkItem>
      </MenuContent>
    </Menu>
  )
}
```

### Search menu items

Wrap the Menu in MenuFilterProvider and put items in MenuList; use label on MenuItem to add searchable text such as synonyms.

```tsx
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuGroup,
  MenuInput,
  MenuItem,
  MenuLabel,
  MenuList,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <MenuFilterProvider autoHighlight>
      <Menu>
        <MenuTrigger render={<Button variant="secondary">Instance actions</Button>} />
        <MenuContent align="start" className="min-w-60">
          <MenuInput aria-label="Search actions" placeholder="Search actions" />
          <MenuEmpty>No matching action</MenuEmpty>
          <MenuList>
            <MenuGroup>
              <MenuLabel>Run</MenuLabel>
              <MenuItem>Restart instance</MenuItem>
              <MenuItem>View metrics</MenuItem>
              <MenuItem>Open terminal</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>Configure</MenuLabel>
              <MenuItem label="Resize scale upgrade">Resize</MenuItem>
              <MenuItem>Replace system disk</MenuItem>
              <MenuItem>Create backup</MenuItem>
              <MenuItem>Connect domain</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>Billing</MenuLabel>
              <MenuItem>Renew</MenuItem>
              <MenuItem variant="danger">Release instance</MenuItem>
            </MenuGroup>
          </MenuList>
        </MenuContent>
      </Menu>
    </MenuFilterProvider>
  )
}
```

### Search a submenu only

Wrap MenuSub in MenuFilterProvider; the parent menu stays as it is.

```tsx
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuItem,
  MenuList,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'

const FOLDERS = ['Product docs', 'Contracts', 'Finance reports', 'Hiring', 'Marketing assets', 'Design files', 'Customer files', 'Archive']

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">File actions</Button>} />
      <MenuContent align="start">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuFilterProvider autoHighlight>
          <MenuSub>
            <MenuSubTrigger>Move to folder</MenuSubTrigger>
            <MenuSubContent>
              <MenuInput aria-label="Search folders" placeholder="Search folders" />
              <MenuEmpty>No matching folder</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <MenuItem key={folder}>{folder}</MenuItem>
                ))}
              </MenuList>
            </MenuSubContent>
          </MenuSub>
        </MenuFilterProvider>
        <MenuSeparator />
        <MenuItem variant="danger">Move to trash</MenuItem>
      </MenuContent>
    </Menu>
  )
}
```

## When to Use & Alternatives

- Button-triggered dropdown of actions (edit, duplicate, export, delete) and submenus
- Items run commands or toggle settings rather than acting as a form value picker
- Longer menus: wrap it in MenuFilterProvider to add a search box at the top
- MenuShortcut displays the key combination. Bind the shortcut in your app

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | Picking a value and displaying it on the trigger button |
| [ContextMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/context-menu.md) | Right-click menu on canvas items, rows, or cards |
| [Command](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/command.md) | Searching pages and commands across the whole app |
| [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md) | Floating panel containing forms, sliders, or custom rich content |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space / ↓` | Open the menu |
| `↑ / ↓` | Move between menu items |
| `→ / ←` | Open or close a submenu |
| `Esc` | Close menu and restore focus |
| `A–Z` | Filter the open menu inside MenuFilterProvider |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Menu

Also takes the props of [Base UI Menu.Root](https://base-ui.com/react/components/menu.md).

### MenuFilterProvider

Also takes the props of [Base UI Menu.FilterProvider](https://base-ui.com/react/components/menu.md).

### useMenuFilter

Hook; see the examples above.

### MenuTrigger

Also takes the props of [Base UI Menu.Trigger](https://base-ui.com/react/components/menu.md).

### MenuPortal

Also takes the props of [Base UI Menu.Portal](https://base-ui.com/react/components/menu.md).

### MenuContent

Also takes the props of [Base UI Menu.Popup](https://base-ui.com/react/components/menu.md), `MenuPositioner` (this page). Narrowed as `React.ComponentProps<typeof BaseMenu.Popup>, Pick< MenuPositionerProps, \| 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' \| 'collisionPadding' \| 'collisionAvoidance' \| 'sticky' \| 'positionMethod' >`.

### MenuList

Also takes the props of [Base UI Menu.List](https://base-ui.com/react/components/menu.md).

### MenuInput

Also takes the props of [Base UI Menu.Input](https://base-ui.com/react/components/menu.md). Narrowed as `Omit<React.ComponentProps<typeof BaseMenu.Input>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Goes on the input shell |

### MenuClear

Also takes the props of [Base UI Menu.Clear](https://base-ui.com/react/components/menu.md).

### MenuEmpty

Also takes the props of [Base UI Menu.Empty](https://base-ui.com/react/components/menu.md).

### MenuItem

Also takes the props of [Base UI Menu.Item](https://base-ui.com/react/components/menu.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'default' \| 'danger'` | `'default'` | `danger` for destructive actions such as delete |

### MenuLinkItem

Also takes the props of [Base UI Menu.LinkItem](https://base-ui.com/react/components/menu.md).

### MenuCheckboxItem

Also takes the props of [Base UI Menu.CheckboxItem](https://base-ui.com/react/components/menu.md).

### MenuRadioGroup

Also takes the props of [Base UI Menu.RadioGroup](https://base-ui.com/react/components/menu.md).

### MenuRadioItem

Also takes the props of [Base UI Menu.RadioItem](https://base-ui.com/react/components/menu.md).

### MenuGroup

Also takes the props of [Base UI Menu.Group](https://base-ui.com/react/components/menu.md).

### MenuLabel

Also takes the props of [Base UI Menu.GroupLabel](https://base-ui.com/react/components/menu.md).

### MenuSeparator

Also takes the props of [Base UI Menu.Separator](https://base-ui.com/react/components/menu.md).

### MenuShortcut

No props.

### MenuSub

Also takes the props of [Base UI Menu.SubmenuRoot](https://base-ui.com/react/components/menu.md).

### MenuSubTrigger

Also takes the props of [Base UI Menu.SubmenuTrigger](https://base-ui.com/react/components/menu.md).

### MenuSubContent

Also takes the props of [Base UI Menu.Popup](https://base-ui.com/react/components/menu.md), `MenuPositioner` (this page). Narrowed as `React.ComponentProps<typeof BaseMenu.Popup>, Pick< MenuPositionerProps, \| 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' \| 'collisionPadding' \| 'collisionAvoidance' \| 'sticky' \| 'positionMethod' >`.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the menu is open |
| `data-highlighted` | Present on the focused menu item |
| `data-variant` | Menu item variant (default | danger) |
| `data-starting-style` | Present on the enter animation frame |
| `data-ending-style` | Present on the exit animation frame |

### CSS Variables

- `--transform-origin`
