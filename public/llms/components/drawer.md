# Drawer

> Slide-out panel anchored to a viewport edge.

- Install: `npx shadcn@latest add @glaze/drawer`
- Import from: `@/components/ui/drawer`
- Exports: `Drawer`, `DrawerTrigger`, `DrawerClose`, `DrawerPortal`, `DrawerOverlay`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`
- Built on: `@base-ui/react/drawer` ([Base UI docs](https://base-ui.com/react/components/drawer.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/drawer.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/drawer-demo.json

## Usage

```tsx
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex gap-2.5">
      <Drawer>
        <DrawerTrigger render={<Button>Right drawer</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Node config check</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <StatusPill status="normal">All checks passed</StatusPill>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      <Drawer swipeDirection="down">
        <DrawerTrigger render={<Button variant="secondary">Bottom drawer</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Quick actions</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="secondary">Restart node</Button>
              <Button variant="secondary">Export logs</Button>
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
```

## Examples

### With footer actions

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
    >
      <DrawerTrigger render={<Button variant="soft">New rule</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>New alert rule</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Input defaultValue="CPU overload alert" />
        </DrawerBody>
        <DrawerFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
```

### Left side

Set custom widths directly via className on DrawerContent.

```tsx
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Drawer swipeDirection="left">
      <DrawerTrigger render={<Button variant="secondary">Filter</Button>} />
      <DrawerContent className="w-[min(560px,calc(100vw-24px))]">
        <DrawerHeader>
          <DrawerTitle>Filter orders</DrawerTitle>
          <DrawerDescription>3 selected</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="flex flex-col gap-3">
          <Input placeholder="Order ID" />
          <Input placeholder="Shipping city" />
        </DrawerBody>
        <DrawerFooter className="justify-between">
          <Button variant="ghost">Reset</Button>
          <DrawerClose render={<Button>Apply</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
```

### List detail

```tsx
import * as React from 'react'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  const [active, setActive] = React.useState<{ id: string; cpu: number } | null>(null)
  return (
    <>
      <button type="button" onClick={() => setActive({ id: 'cn-sh-01', cpu: 42 })}>View node</button>
      <Drawer
        open={Boolean(active)}
        onOpenChange={(o) => !o && setActive(null)}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{active?.id ?? ''}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            {active && <Meter value={active.cpu}><MeterLabel>CPU load</MeterLabel><MeterValue>{`${active.cpu}%`}</MeterValue></Meter>}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}
```

### Top drawer without close button

swipeDirection="up" slides in from the top; showCloseButton={false} hides the top-right close button.

```tsx
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'

export function Example() {
  return (
    <Drawer swipeDirection="up">
      <DrawerTrigger render={<Button variant="secondary">Top announcement</Button>} />
      <DrawerContent showCloseButton={false}>
        <DrawerHeader>
          <DrawerTitle>Scheduled maintenance</DrawerTitle>
          <DrawerDescription>Gateway certificates will be rotated this Sunday, 02:00 – 04:00.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <p className="m-0 text-sm text-glaze-n700">Traffic fails over automatically.</p>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button size="sm">Got it</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
```

## When to Use & Alternatives

- Detail side panels, multi-filter drawers, configuration forms, or mobile bottom sheets
- Pick the edge with swipeDirection (right / left / down / up) and size it with className on DrawerContent

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md) | Short centered tasks requiring full attention |
| [Sidebar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sidebar.md) | Persistent side navigation that does not cover the main canvas |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Keep focus trapped inside the drawer |
| `Esc` | Close the drawer and restore focus |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Drawer

Also takes the props of [Base UI Drawer.Root](https://base-ui.com/react/components/drawer.md).

### DrawerTrigger

Also takes the props of [Base UI Drawer.Trigger](https://base-ui.com/react/components/drawer.md).

### DrawerClose

Also takes the props of [Base UI Drawer.Close](https://base-ui.com/react/components/drawer.md).

### DrawerPortal

Also takes the props of [Base UI Drawer.Portal](https://base-ui.com/react/components/drawer.md).

### DrawerOverlay

Also takes the props of [Base UI Drawer.Backdrop](https://base-ui.com/react/components/drawer.md).

### DrawerContent

Also takes the props of [Base UI Drawer.Popup](https://base-ui.com/react/components/drawer.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showCloseButton?` | `boolean` | `true` | Close button in the top-right corner |

### DrawerHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DrawerTitle

Also takes the props of [Base UI Drawer.Title](https://base-ui.com/react/components/drawer.md).

### DrawerDescription

Also takes the props of [Base UI Drawer.Description](https://base-ui.com/react/components/drawer.md).

### DrawerBody

Also takes the props of [Base UI Drawer.Content](https://base-ui.com/react/components/drawer.md).

### DrawerFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-swipe-direction` | Dismiss swipe direction (right | left | down | up) |
| `data-swiping` | Present while dragging to dismiss the drawer |
| `data-starting-style` | Initial position for enter animation |
| `data-ending-style` | Target position for exit animation |

### CSS Variables

- `--drawer-swipe-movement-x`
- `--drawer-swipe-movement-y`
- `--glaze-dur-drawer-in`
