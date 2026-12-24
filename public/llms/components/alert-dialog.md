# AlertDialog

> Confirmation dialog for irreversible actions; backdrop clicks do not dismiss it.

- Install: `npx shadcn@latest add @glaze/alert-dialog`
- Import from: `@/components/ui/alert-dialog`
- Exports: `AlertDialog`, `AlertDialogTrigger`, `AlertDialogPortal`, `AlertDialogOverlay`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`
- Built on: `@base-ui/react/alert-dialog` ([Base UI docs](https://base-ui.com/react/components/alert-dialog.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/alert-dialog.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/alert-dialog-demo.json

## Usage

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="danger">Destroy node</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Destroy this node?</AlertDialogTitle>
          <AlertDialogDescription>This can’t be undone. Temporary cache volumes on this node will be permanently erased.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="danger">Destroy</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

## Examples

### Standard confirmation

AlertDialogAction renders as a standard confirmation button when variant is omitted.

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="soft">Release</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Release v2.4.0 to production?</AlertDialogTitle>
          <AlertDialogDescription>14 edge nodes will be updated in batches. This takes about 2 minutes.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Not now</AlertDialogCancel>
          <AlertDialogAction onClick={() => console.log('deploy started')}>Release</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Shared dialog

Omit AlertDialogTrigger and control open programmatically so multiple rows share one dialog.

```tsx
import * as React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  const [target, setTarget] = React.useState<string | null>(null)
  return (
    <>
      <Button size="sm" variant="danger" onClick={() => setTarget('nas-volume-01')}>Unmount</Button>
      <AlertDialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{`Unmount volume ${target ?? ''}?`}</AlertDialogTitle>
            <AlertDialogDescription>Containers writing to this volume will lose access until it is remounted.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="danger" onClick={() => setTarget(null)}>
              Unmount
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
```

### Input-gated confirmation

AlertDialogAction extends ButtonProps, supporting disabled, variant, hue, and more.

```tsx
import * as React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Example() {
  const [confirmText, setConfirmText] = React.useState('')
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="soft" hue="peach">Reset staging</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Type the environment name to reset</AlertDialogTitle>
          <AlertDialogDescription>Type staging to enable the reset button.</AlertDialogDescription>
        </AlertDialogHeader>
        <Input value={confirmText} onChange={(e) => setConfirmText(e.target.value)} placeholder="staging" />
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="danger" disabled={confirmText !== 'staging'}>
            Reset
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

## When to Use & Alternatives

- Confirm before deleting data, disabling an account, or discarding unsaved changes
- Esc closes the dialog. Clicking the backdrop leaves it open

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md) | Standard forms or informational modals |
| [HoldButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hold-button.md) | In-place hold-to-confirm without opening a modal |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Cycle through focusable controls in the dialog |
| `Esc` | Dismiss the dialog without clicking the Cancel button |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### AlertDialog

Also takes the props of [Base UI AlertDialog.Root](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogTrigger

Also takes the props of [Base UI AlertDialog.Trigger](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogPortal

Also takes the props of [Base UI AlertDialog.Portal](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogOverlay

Also takes the props of [Base UI AlertDialog.Backdrop](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogContent

Also takes the props of [Base UI AlertDialog.Popup](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AlertDialogFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AlertDialogTitle

Also takes the props of [Base UI AlertDialog.Title](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogDescription

Also takes the props of [Base UI AlertDialog.Description](https://base-ui.com/react/components/alert-dialog.md).

### AlertDialogAction

No props.

### AlertDialogCancel

No props.

### Types

- `AlertDialogActionProps` = `React.ComponentProps<typeof Button>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the alert dialog is open |
| `data-starting-style` | Initial state of the enter animation |
| `data-ending-style` | Final state of the exit animation |

### CSS Variables

- `--glaze-dur-base`
- `--glaze-dur-modal-exit`
