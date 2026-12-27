# NavigationMenu

> Site navigation bar with expandable dropdown panels.

- Install: `npx shadcn@latest add @glaze/navigation-menu`
- Import from: `@/components/ui/navigation-menu`
- Exports: `navigationMenuTriggerStyle`, `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`
- Built on: `@base-ui/react/navigation-menu` ([Base UI docs](https://base-ui.com/react/components/navigation-menu.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/navigation-menu.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/navigation-menu-demo.json

## Usage

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu aria-label="Product navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="product">
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/dashboard">
              <span className="text-sm font-semibold">Dashboards</span>
              <span className="text-xs text-glaze-n600">Key metrics in real time</span>
            </NavigationMenuLink>
            <NavigationMenuLink href="/alerts">
              <span className="text-sm font-semibold">Alerts</span>
              <span className="text-xs text-glaze-n600">Rule-based chat and phone alerts</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs">
              <span className="text-sm font-semibold">Help center</span>
              <span className="text-xs text-glaze-n600">Setup guides and FAQ</span>
            </NavigationMenuLink>
            <NavigationMenuLink href="/changelog">
              <span className="text-sm font-semibold">Changelog</span>
              <span className="text-xs text-glaze-n600">Every two weeks</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
```

## Examples

### Dropdowns and links

Style top-level links consistently with triggers using navigationMenuTriggerStyle().

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu aria-label="Resource navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/dashboard">
              <span className="text-sm font-semibold">Dashboards</span>
              <span className="text-xs text-glaze-n600">Key metrics in real time</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="changelog">
          <NavigationMenuLink href="/changelog" className={navigationMenuTriggerStyle()}>
            Changelog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
```

### Site navbar

```tsx
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <header className="flex items-center justify-between rounded-tile bg-glaze-n0 px-5 py-3">
      <span className="font-semibold">Acme</span>
      <NavigationMenu aria-label="Site navigation">
        <NavigationMenuList>
          <NavigationMenuItem value="guides">
            <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/guides/quick-start">
                <span className="text-sm font-semibold">Quick start</span>
                <span className="text-xs text-glaze-n600">5-minute setup</span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="demos">
            <NavigationMenuLink href="/demos" className={navigationMenuTriggerStyle()}>
              Customers
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button size="sm">Get started</Button>
    </header>
  )
}
```

### Two-column panel and active link

Apply a two-column grid via className on NavigationMenuContent and mark the current page with active on NavigationMenuLink.

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu aria-label="Two column navigation">
      <NavigationMenuList>
        <NavigationMenuItem value="platform">
          <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
          <NavigationMenuContent className="grid w-110 grid-cols-2 gap-1.5">
            <NavigationMenuLink href="/edge">Edge compute</NavigationMenuLink>
            <NavigationMenuLink href="/routing">Traffic routing</NavigationMenuLink>
            <NavigationMenuLink href="/logs">Live logs</NavigationMenuLink>
            <NavigationMenuLink href="/security">Security</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="pricing">
          <NavigationMenuLink
            href="/pricing"
            active
            className={`${navigationMenuTriggerStyle()} data-active:bg-glaze-accent-100 data-active:text-glaze-accent-900`}
          >
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
```

## When to Use & Alternatives

- Site header navigation with hover or click multi-column link panels and product entries

| Alternative | When to Choose It Instead |
| --- | --- |
| [Sidebar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sidebar.md) | Persistent multi-level app navigation on the left edge |
| [Tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md) | Switching views within the same page |
| [Menubar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menubar.md) | Desktop-style command dropdown bar |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / ← / →` | Move between top-level navigation items |
| `Enter / Space` | Open the panel when its trigger button has focus |
| `Enter` | Follow the focused link |
| `Esc` | Collapse the navigation panel |

## API Reference

### navigationMenuTriggerStyle

No props.

### NavigationMenu

Also takes the props of [Base UI NavigationMenu.Root](https://base-ui.com/react/components/navigation-menu.md).

### NavigationMenuList

Also takes the props of [Base UI NavigationMenu.List](https://base-ui.com/react/components/navigation-menu.md).

### NavigationMenuItem

Also takes the props of [Base UI NavigationMenu.Item](https://base-ui.com/react/components/navigation-menu.md).

### NavigationMenuTrigger

Also takes the props of [Base UI NavigationMenu.Trigger](https://base-ui.com/react/components/navigation-menu.md).

### NavigationMenuContent

Also takes the props of [Base UI NavigationMenu.Content](https://base-ui.com/react/components/navigation-menu.md).

### NavigationMenuLink

Also takes the props of [Base UI NavigationMenu.Link](https://base-ui.com/react/components/navigation-menu.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the navigation panel is open |
| `data-active` | Present on the active navigation link |

### CSS Variables

- `--transform-origin`
