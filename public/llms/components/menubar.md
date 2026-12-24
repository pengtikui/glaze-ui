# Menubar

> Desktop-style top menu bar.

- Install: `npx shadcn@latest add @glaze/menubar`
- Import from: `@/components/ui/menubar`
- Exports: `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarGroup`, `MenubarLabel`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`
- Built on: `@base-ui/react/menubar` ([Base UI docs](https://base-ui.com/react/components/menubar.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/menu`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/menubar.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/menubar-demo.json

## Usage

```tsx
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New artboard<MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
          <MenubarItem>Export PDF<MenubarShortcut>⌘E</MenubarShortcut></MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Desktop</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```

## Examples

### Shortcut labels and callbacks

```tsx
import * as React from 'react'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  const [cols, setCols] = React.useState('Desktop')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => setCols('Desktop')}>Desktop<MenubarShortcut>⌘4</MenubarShortcut></MenubarItem>
          <MenubarItem onClick={() => setCols('Tablet')}>Tablet<MenubarShortcut>⌘2</MenubarShortcut></MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```

### Workspace header

```tsx
import { Button } from '@/components/ui/button'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-tile bg-glaze-n0 px-4 py-2.5">
      <Menubar className="bg-transparent p-0">
        <MenubarMenu>
          <MenubarTrigger>Project</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>Switch workspace<MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Button size="sm">Release</Button>
    </div>
  )
}
```

### Checkboxes, radio items, and nested submenus

Covers MenubarCheckboxItem, MenubarRadioGroup, MenubarGroup, MenubarLabel, MenubarSub, MenubarSeparator, and destructive items.

```tsx
import * as React from 'react'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  const [showRuler, setShowRuler] = React.useState(true)
  const [zoom, setZoom] = React.useState('100%')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Save<MenubarShortcut>⌘S</MenubarShortcut></MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PNG image</MenubarItem>
              <MenubarItem>SVG vector</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem disabled>Revert to snapshot</MenubarItem>
          <MenubarItem variant="danger">Delete document</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>Guides</MenubarLabel>
            <MenubarCheckboxItem checked={showRuler} onCheckedChange={setShowRuler}>
              Show ruler
            </MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarLabel>Zoom</MenubarLabel>
            <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
              <MenubarRadioItem value="75%">75%</MenubarRadioItem>
              <MenubarRadioItem value="100%">100%</MenubarRadioItem>
              <MenubarRadioItem value="125%">125%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
```

## When to Use & Alternatives

- Horizontal top command bar with multiple menus (File / Edit / View) in desktop editors, IDEs, or workbenches
- Long menus: wrap MenubarMenu or MenubarSub in MenuFilterProvider to add a search box
- MenubarShortcut displays the key combination. Bind the shortcut in your app

| Alternative | When to Choose It Instead |
| --- | --- |
| [NavigationMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/navigation-menu.md) | Top-level site navigation with rich multi-column dropdowns |
| [Toolbar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toolbar.md) | Direct icon buttons and toggles for quick actions |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Switch between top-level menus |
| `↑ / ↓` | Move between items in the open menu |
| `Esc` | Close the active menu |

## API Reference

### Menubar

Also takes the props of [Base UI Menubar](https://base-ui.com/react/components/menubar.md).

### MenubarMenu

Also takes the props of [Base UI Menu.Root](https://base-ui.com/react/components/menu.md).

### MenubarTrigger

Also takes the props of [Base UI Menu.Trigger](https://base-ui.com/react/components/menu.md).

### MenubarContent

No props.

### MenubarItem

No props.

### MenubarCheckboxItem

Also takes the props of [MenuCheckboxItem](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarRadioGroup

Also takes the props of [Base UI Menu.RadioGroup](https://base-ui.com/react/components/menu.md).

### MenubarRadioItem

Also takes the props of [MenuRadioItem](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarGroup

Also takes the props of [MenuGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarLabel

Also takes the props of [MenuLabel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarSeparator

Also takes the props of [MenuSeparator](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarShortcut

Also takes the props of [MenuShortcut](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarSub

Also takes the props of [MenuSub](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarSubTrigger

Also takes the props of [MenuSubTrigger](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md).

### MenubarSubContent

No props.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present on the active menu trigger |
| `data-instant` | Removes transition delay when switching quickly between menus |

### CSS Variables

- `--transform-origin`
