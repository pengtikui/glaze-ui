# Dialog

> Centered modal dialog.

- Install: `npx shadcn@latest add @glaze/dialog`
- Import from: `@/components/ui/dialog`
- Exports: `Dialog`, `DialogTrigger`, `DialogClose`, `DialogPortal`, `DialogOverlay`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`
- Built on: `@base-ui/react/dialog` ([Base UI docs](https://base-ui.com/react/components/dialog.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dialog.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dialog-demo.json

## Usage

```tsx
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="primary">Add service</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add service link</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Input placeholder="Service name, e.g. Grafana" />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Cancel</Button>} />
          <DialogClose render={<Button variant="primary">Save</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

## Examples

### Controlled form

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button>Edit</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit monitoring link</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Input defaultValue="Grafana" />
        </DialogBody>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### Nested dialogs

```tsx
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary">Release settings</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cluster release settings</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Dialog>
            <DialogTrigger render={<Button size="sm" variant="danger">Purge</Button>} />
            <DialogContent className="max-w-[400px]">
              <DialogHeader>
                <DialogTitle>Purge cache?</DialogTitle>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button size="sm" variant="danger">Purge</Button>} />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Done</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### Width and scrolling

```tsx
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const notes = [
  { title: 'Order export', body: 'Filter exports by date range, up to 100K rows per export.' },
  { title: 'Alert rules', body: 'Added per-service quiet hours.' },
  { title: 'Member permissions', body: 'Read-only members can no longer see the billing page.' },
]

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="soft">release notes</Button>} />
      <DialogContent className="max-w-[620px]">
        <DialogHeader>
          <DialogTitle>v2.0 release notes</DialogTitle>
          <DialogDescription>3 updates</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-3">
            {notes.map((note) => (
              <div key={note.title} className="rounded-inner bg-glaze-n25 p-3.5">
                <strong>{note.title}</strong>
                <p className="m-0 mt-1">{note.body}</p>
              </div>
            ))}
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button>Got it</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### Hidden close button and backdrop lock

showCloseButton={false} hides the close button. disablePointerDismissal blocks backdrop clicks. Esc still closes the dialog.

```tsx
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger render={<Button variant="secondary">Required terms</Button>} />
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Data compliance update</DialogTitle>
          <DialogDescription>Review and accept the updated data processing terms to continue.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Decline</Button>} />
          <DialogClose render={<Button variant="primary">Accept and continue</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

## When to Use & Alternatives

- Focused standalone tasks (create project, edit form, inspect details)
- Allows dismissing anytime via backdrop click or Esc

| Alternative | When to Choose It Instead |
| --- | --- |
| [AlertDialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md) | Irreversible deletions or critical confirmations that must not close on backdrop click |
| [Drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md) | Longer content (logs, approval details, filters) or keeping main page context visible |
| [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md) | Lightweight inline settings without a full-page backdrop |
| [FloatingPanel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/floating-panel.md) | A window people drag and resize while they keep working on the page |
| [Lightbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/lightbox.md) | Only enlarging an image |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Cycle focus within the dialog |
| `Esc` | Close the dialog and return focus to the trigger |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Dialog

Also takes the props of [Base UI Dialog.Root](https://base-ui.com/react/components/dialog.md).

### DialogTrigger

Also takes the props of [Base UI Dialog.Trigger](https://base-ui.com/react/components/dialog.md).

### DialogClose

Also takes the props of [Base UI Dialog.Close](https://base-ui.com/react/components/dialog.md).

### DialogPortal

Also takes the props of [Base UI Dialog.Portal](https://base-ui.com/react/components/dialog.md).

### DialogOverlay

Also takes the props of [Base UI Dialog.Backdrop](https://base-ui.com/react/components/dialog.md).

### DialogContent

Also takes the props of [Base UI Dialog.Popup](https://base-ui.com/react/components/dialog.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showCloseButton?` | `boolean` | `true` | Close button in the top-right corner |

### DialogHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DialogTitle

Also takes the props of [Base UI Dialog.Title](https://base-ui.com/react/components/dialog.md).

### DialogDescription

Also takes the props of [Base UI Dialog.Description](https://base-ui.com/react/components/dialog.md).

### DialogBody

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DialogFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the dialog is open |
| `data-starting-style` | Initial state of the enter animation |
| `data-ending-style` | Final state of the exit animation |

### CSS Variables

- `--glaze-dur-base`
- `--glaze-dur-modal-exit`
- `--radius-tile`
