# Sidebar

> Application sidebar that collapses to an icon rail on desktop and a drawer on mobile.

- Install: `npx shadcn@latest add @glaze/sidebar`
- Import from: `@/components/ui/sidebar`
- Exports: `useSidebar`, `SidebarProvider`, `Sidebar`, `SidebarInset`, `SidebarTrigger`, `SidebarRail`, `SidebarHeader`, `SidebarFooter`, `SidebarContent`, `SidebarSeparator`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton`, `SidebarMenuCollapsible`, `SidebarMenuCollapsibleTrigger`, `SidebarMenuCollapsibleContent`, `SidebarMenuSkeleton`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/controllable`, `@glaze/motion`, `@glaze/popover`, `@glaze/skeleton`, `@glaze/style`, `@glaze/tooltip`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sidebar.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sidebar-demo.json

## Usage

```tsx
import { ChartLineUpIcon, HouseIcon } from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuCollapsible,
  SidebarMenuCollapsibleContent,
  SidebarMenuCollapsibleTrigger,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/components/ui/sidebar'

export function Example() {
  return (
    <SidebarProvider className="[--sidebar-width:240px]">
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader>{/* workspace switcher */}</SidebarHeader>
        <SidebarContent aria-label="Workspace navigation">
          <SidebarGroup>
            <SidebarGroupLabel>Main</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active tooltip="Overview">
                    <HouseIcon size={16} weight="fill" />
                    <span>Overview</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuCollapsible defaultOpen>
                    <SidebarMenuCollapsibleTrigger>
                      <ChartLineUpIcon size={16} />
                      <span>Analytics</span>
                    </SidebarMenuCollapsibleTrigger>
                    <SidebarMenuCollapsibleContent>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton>Live traffic</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuCollapsibleContent>
                  </SidebarMenuCollapsible>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>{/* current user */}</SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header><SidebarTrigger /></header>
        <main>{/* page content */}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## Examples

### Variants and collapsible modes

Set variant to floating, sidebar, or inset and collapsible to icon or offcanvas. The examples on this page use contained, which disables the sidebar shortcut.

```tsx
import * as React from 'react'
import { FolderSimpleIcon, GearSixIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  type SidebarCollapsible,
  type SidebarVariant,
} from '@/components/ui/sidebar'

export function Example() {
  const [variant, setVariant] = React.useState<SidebarVariant>('floating')
  const [collapsible, setCollapsible] = React.useState<SidebarCollapsible>('icon')
  const [active, setActive] = React.useState('projects')

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          size="sm"
          value={variant}
          onValueChange={setVariant}
          options={[
            { value: 'floating', label: 'Floating' },
            { value: 'sidebar', label: 'Sidebar' },
            { value: 'inset', label: 'Inset' },
          ]}
        />
        <SegmentedControl
          size="sm"
          value={collapsible}
          onValueChange={setCollapsible}
          options={[
            { value: 'icon', label: 'Icons only' },
            { value: 'offcanvas', label: 'Hidden' },
          ]}
        />
      </div>

      <div className="h-84 w-full">
        <SidebarProvider contained variant={variant}>
          <Sidebar collapsible={collapsible}>
            <SidebarContent aria-label="Layout example navigation" className="pt-3">
              <SidebarGroup>
                <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'projects'}
                        tooltip="Projects"
                        onClick={() => setActive('projects')}
                      >
                        <FolderSimpleIcon size={16} weight="duotone" />
                        <span>Projects</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'security'}
                        tooltip="Access control"
                        onClick={() => setActive('security')}
                      >
                        <ShieldCheckIcon size={16} weight="duotone" />
                        <span>Access control</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'settings'}
                        tooltip="Settings"
                        onClick={() => setActive('settings')}
                      >
                        <GearSixIcon size={16} weight="duotone" />
                        <span>Settings</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <SidebarInset className={variant === 'sidebar' ? 'p-3' : undefined}>
            <div className="flex h-full flex-col gap-3 p-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
                  variant=&quot;{variant}&quot; · collapsible=&quot;{collapsible}&quot;
                </span>
              </div>
              <div className="flex-1 rounded-inner bg-glaze-n25" />
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  )
}
```

### Actions, separator, skeleton, and useSidebar

Demonstrates SidebarGroupAction, SidebarMenuAction (with showOnHover), SidebarSeparator, SidebarMenuSkeleton, and useSidebar().

```tsx
import { DotsThreeIcon, HouseIcon, PlusIcon, TerminalIcon } from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'

function StatusBar() {
  const { open, toggleSidebar } = useSidebar()
  return <button onClick={toggleSidebar}>{open ? 'Collapse' : 'Expand'}</button>
}

export function Example() {
  return (
    <SidebarProvider contained variant="sidebar">
      <Sidebar collapsible="icon">
        <SidebarContent aria-label="Actions example navigation">
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupAction aria-label="New group"><PlusIcon size={14} /></SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active tooltip="Overview"><HouseIcon size={16} /><span>Overview</span></SidebarMenuButton>
                  <SidebarMenuBadge>4</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Logs"><TerminalIcon size={16} /><span>Log stream</span></SidebarMenuButton>
                  <SidebarMenuAction showOnHover aria-label="More"><DotsThreeIcon size={16} /></SidebarMenuAction>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Loading</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
                <SidebarMenuItem><SidebarMenuSkeleton /></SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <StatusBar />
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## When to Use & Alternatives

- Persistent app-level left navigation with desktop collapse and automatic mobile drawer behavior

| Alternative | When to Choose It Instead |
| --- | --- |
| [Drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md) | Temporary detail or filter panels dismissed after use |
| [NavigationMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/navigation-menu.md) | Horizontal top-level site navigation |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Toggle the sidebar when its trigger has focus |
| `⌘B / Ctrl+B` | Toggle the sidebar. Use shortcut to change the key. Set it to false or enable contained to disable the shortcut |

## API Reference

### useSidebar

Hook; see the examples above.

### SidebarProvider

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen?` | `boolean` | `true` | Initial expanded state when uncontrolled |
| `open?` | `boolean` | — | Whether it is expanded on desktop |
| `onOpenChange?` | `(open: boolean, eventDetails: SidebarOpenChangeEventDetails) => void` | — | Called when the desktop sidebar is about to expand or collapse |
| `openMobile?` | `boolean` | — | Whether the mobile drawer is open |
| `onOpenMobileChange?` | `(open: boolean, eventDetails: SidebarOpenChangeEventDetails) => void` | — | Called when the mobile drawer is about to open or close |
| `variant?` | `SidebarVariant` | `'floating'` | Appearance, shared by Sidebar and SidebarInset |
| `shortcut?` | `string \| false` | `'b'` | Shortcut letter paired with ⌘ or Ctrl. Disabled when false or when contained is enabled |
| `contained?` | `boolean` | `false` | Placed in a bounded container (e.g. a docs preview) instead of filling the viewport |

### Sidebar

Also takes the props of [`<aside>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side?` | `SidebarSide` | `'left'` | Docking side |
| `variant?` | `SidebarVariant` | — | Appearance; follows SidebarProvider when omitted |
| `collapsible?` | `SidebarCollapsible` | `'icon'` | Desktop collapse mode: icon collapses to an icon rail, offcanvas hides it completely, none doesn't collapse |

### SidebarInset

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SidebarTrigger

No props.

### SidebarRail

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### SidebarHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SidebarFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SidebarContent

Also takes the props of [`<nav>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav).

### SidebarSeparator

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SidebarGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SidebarGroupLabel

No props.

### SidebarGroupAction

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### SidebarGroupContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### SidebarMenu

Also takes the props of [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul).

### SidebarMenuItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li).

### SidebarMenuButton

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | Current page |
| `size?` | `SidebarMenuButtonSize` | `'default'` | Height of the menu button |
| `tooltip?` | `React.ReactNode` | — | Tooltip shown on hover when collapsed to the icon rail, usually the menu name |

### SidebarMenuAction

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showOnHover?` | `boolean` | `false` | Shown only while hovering the menu item |

### SidebarMenuBadge

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### SidebarMenuSub

Also takes the props of [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul).

### SidebarMenuSubItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li).

### SidebarMenuSubButton

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | Current page |
| `size?` | `'sm' \| 'md'` | `'md'` | Height of the submenu item |

### SidebarMenuCollapsible

Also takes the props of [Base UI Collapsible.Root](https://base-ui.com/react/components/collapsible.md). Narrowed as `Omit<React.ComponentProps<typeof BaseCollapsible.Root>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Classes of the collapsible group |

### SidebarMenuCollapsibleTrigger

Also takes the props of [Base UI Collapsible.Trigger](https://base-ui.com/react/components/collapsible.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | The submenu contains the current page |
| `size?` | `'default' \| 'sm'` | `'default'` | Height of the trigger row; ignored in the icon rail |

### SidebarMenuCollapsibleContent

Also takes the props of [Base UI Collapsible.Panel](https://base-ui.com/react/components/collapsible.md).

### SidebarMenuSkeleton

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showIcon?` | `boolean` | `true` | Shows an icon placeholder |

### Types

**`SidebarContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `state` | `SidebarState` | Yes | Expands or collapses on desktop |
| `open` | `boolean` | Yes | — |
| `setOpen` | `SetSidebarOpen` | Yes | — |
| `openMobile` | `boolean` | Yes | — |
| `setOpenMobile` | `SetSidebarOpen` | Yes | — |
| `isMobile` | `boolean` | Yes | Viewport narrower than 1024px |
| `contained` | `boolean` | Yes | — |
| `variant` | `SidebarVariant` | Yes | — |
| `toggleSidebar` | `(event?: Event \| React.SyntheticEvent) => void` | Yes | Toggles expansion on desktop, the drawer on mobile. Works as an `onClick` handler |

- `SidebarOpenChangeEventDetails` = `\| ChangeEventDetails<'trigger-press' \| 'keyboard' \| 'none'> \| BaseDrawer.Root.ChangeEventDetails` — `trigger-press` from SidebarTrigger and SidebarRail, `keyboard` from the shortcut, `none` from code
- `SidebarState` = `'expanded' \| 'collapsed'`
- `SidebarVariant` = `'floating' \| 'sidebar' \| 'inset'`
- `SidebarCollapsible` = `'icon' \| 'offcanvas' \| 'none'`
- `SidebarSide` = `'left' \| 'right'`
- `SidebarGroupLabelProps` = `useRender.ComponentProps<'div'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-state` | Desktop sidebar state (expanded | collapsed) |
| `data-collapsible` | Collapse mode (icon | offcanvas | "") |
| `data-variant` | Appearance variant (floating | sidebar | inset) |
| `data-side` | Anchored side (left | right) |
| `data-active` | Present on the active route menu item |

### CSS Variables

- `--sidebar-width`
- `--sidebar-width-icon`
- `--sidebar-width-mobile`
