# Toast

> Corner notification overlay with automatic stacking.

- Install: `npx shadcn@latest add @glaze/toast`
- Import from: `@/components/ui/toast`
- Exports: `TOAST_POSITIONS`, `ToastProvider`, `AnchoredToastProvider`, `createToaster`, `useToast`, `useAnchoredToast`
- Built on: `@base-ui/react/toast` ([Base UI docs](https://base-ui.com/react/components/toast.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toast.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toast-demo.json

## Usage

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <div className="flex flex-wrap gap-2.5">
      <Button onClick={() => toast({ title: 'Deployed', description: 'Live on all nodes', status: 'normal' })}>
        Success
      </Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Maintenance mode on', status: 'info' })}>
        Info
      </Button>
      <Button variant="soft" hue="peach" onClick={() => toast({ title: 'Storage running high', status: 'warning' })}>
        Warning
      </Button>
      <Button variant="danger" onClick={() => toast({ title: 'Node connection timed out', status: 'error' })}>
        Error
      </Button>
      <Button variant="ghost" onClick={() => toast({ title: 'Autoscaling paused', status: 'disabled' })}>
        Disabled
      </Button>
    </div>
  )
}
```

## Examples

### Position

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { ToastProvider, useToast, type ToastPosition } from '@/components/ui/toast'

export function Example() {
  const [position, setPosition] = React.useState<ToastPosition>('top-center')
  return (
    <ToastProvider position={position}>
      <PositionButtons position={position} onChange={setPosition} />
    </ToastProvider>
  )
}

function PositionButtons({
  position,
  onChange,
}: {
  position: ToastPosition
  onChange: (pos: ToastPosition) => void
}) {
  const toast = useToast()
  return (
    <Button
      variant={position === 'top-center' ? 'primary' : 'secondary'}
      onClick={() => {
        onChange('top-center')
        toast({ title: 'Position: Top center', status: 'info' })
      }}
    >
      Top center
    </Button>
  )
}
```

### Anchored to trigger

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { useAnchoredToast } from '@/components/ui/toast'

export function Example() {
  const anchored = useAnchoredToast()
  const btnRef = React.useRef<HTMLButtonElement>(null)

  return (
    <Button
      ref={btnRef}
      onClick={() =>
        anchored({
          id: 'copy-link',
          anchor: btnRef.current,
          side: 'top',
          title: 'Link copied',
          status: 'normal',
        })
      }
    >
      Copy link
    </Button>
  )
}
```

### Promise states

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const sync = () => {
    toast.promise(fetch('/api/sync'), {
      loading: { title: 'Syncing config…', description: 'Pushing to all edge nodes' },
      success: { title: 'Config synced', description: '14 nodes updated' },
      error: (err) => ({
        title: 'Config sync failed',
        description: err instanceof Error ? err.message : 'Unknown error',
        actionLabel: 'Retry',
        onAction: () => sync(),
      }),
    })
  }
  return <Button onClick={sync}>Sync config</Button>
}
```

### Updating toast

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const upload = () => {
    const id = toast({ title: 'Uploading backup.tar.gz', description: 'Uploaded 0%', status: 'loading' })
    setTimeout(() => toast.update(id, { description: 'Uploaded 50%' }), 700)
    setTimeout(() => {
      toast.update(id, { title: 'Upload complete', description: '2.4 GB saved to object storage', status: 'normal' })
    }, 1400)
  }
  return <Button onClick={upload}>Upload</Button>
}
```

### Undo action

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Button
      variant="danger"
      onClick={() =>
        toast({
          title: 'Archived snapshot snap-2026-11',
          description: 'Restore from trash within 30 days',
          status: 'warning',
          actionLabel: 'Undo',
          onAction: () => toast({ title: 'Archive undone', status: 'normal' }),
        })
      }
    >
      Archive snapshot
    </Button>
  )
}
```

### Duration

timeout is in milliseconds; set to 0 to disable auto-dismiss.

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <div className="flex gap-2.5">
      <Button variant="secondary" onClick={() => toast({ title: 'Link copied', status: 'normal', timeout: 1500 })}>
        1.5s
      </Button>
      <Button variant="danger" onClick={() => toast({ title: 'Disk array degraded', status: 'error', timeout: 0 })}>
        Persistent
      </Button>
    </div>
  )
}
```

### Deduplicate and update

Passing an existing id updates the toast in place instead of adding a new one.

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Button
      variant="soft"
      hue="peach"
      onClick={() =>
        toast({
          id: 'network-unstable',
          title: 'Unstable network connection',
          description: 'Reconnecting',
          status: 'warning',
        })
      }
    >
      Retry
    </Button>
  )
}
```

### Multiple toasts

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const fireBatch = () => {
    toast({ title: '1/3 Backing up database', status: 'info' })
    setTimeout(() => toast({ title: '2/3 Backup uploaded', status: 'normal' }), 260)
    setTimeout(() => toast({ title: '3/3 Removed backups older than 7 days', status: 'normal' }), 520)
  }
  return <Button variant="secondary" onClick={fireBatch}>Back up</Button>
}
```

### Close and callbacks

toast.close(id) closes a single toast; omitting id closes all.

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const open = () => {
    const id = toast({
      title: 'Job running',
      timeout: 0,
      onClose: () => console.log('closing', id),
      onRemove: () => console.log('removed after animation', id),
    })
    return id
  }
  return (
    <div className="flex gap-2.5">
      <Button onClick={open}>Add toast</Button>
      <Button variant="danger" onClick={() => toast.close()}>Close all</Button>
    </div>
  )
}
```

### Priority and custom content

priority="high" announces immediately to screen readers; description accepts any ReactNode.

```tsx
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Button
      variant="danger"
      onClick={() =>
        toast({
          title: 'Payment gateway unavailable',
          description: (
            <span>
              <code>POST /v2/charge</code> returned 503. Switched to the backup route
            </span>
          ),
          status: 'error',
          priority: 'high',
        })
      }
    >
      Urgent
    </Button>
  )
}
```

### Trigger outside components

Pass a createToaster() instance to toastManager to trigger toasts from outside React components.

```tsx
import { Button } from '@/components/ui/button'
import { createToaster, ToastProvider } from '@/components/ui/toast'

// Export from any module so non-component code, like request interceptors, can call it
export const toaster = createToaster()

export function Example() {
  return (
    <ToastProvider toastManager={toaster} position="top-right">
      <Button
        onClick={() =>
          toaster({
            title: 'Session expired',
            description: 'Sign in again and retry',
            status: 'info',
          })
        }
      >
        Send request
      </Button>
    </ToastProvider>
  )
}
```

## When to Use & Alternatives

- Lightweight transient feedback after an action (saved, sent, copied, undo) that auto-dismisses

| Alternative | When to Choose It Instead |
| --- | --- |
| [Alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md) | Persistent page-level messages that stay visible until resolved |
| [AlertDialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md) | Blocking confirmation required before proceeding |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Esc` | Dismiss the focused toast |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### TOAST_POSITIONS

No props.

### ToastProvider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode` | — | App content that can show toasts |
| `position?` | `ToastPosition` | `'bottom-right'` | Docking position of the toast viewport; also sets the enter direction, stacking direction and default swipe-to-close direction. @default 'bottom-right' |
| `limit?` | `number` | `4` | Max number of visible toasts; older ones beyond that get `data-limited` and fade out. @default 4 |
| `timeout?` | `number` | `4200` | Default auto-close duration (ms); `0` disables auto-close. @default 4200 |
| `swipeDirection?` | `ToastSwipeDirection \| ToastSwipeDirection[]` | — | Custom swipe-to-close directions; derived from `position` by default (e.g. `top-right` → `['up', 'right']`). |
| `toastManager?` | `GlobalToaster` | — | Global toaster created by `createToaster()`, for triggering toasts outside components |
| `closeLabel?` | `string` | `'Dismiss notification'` | Accessible name of the close button |
| `className?` | `string` | — | Goes on the toast viewport |

### AnchoredToastProvider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode` | — | Content that shows toasts through this provider |
| `limit?` | `number` | `3` | Max number of visible anchored toasts. @default 3 |
| `timeout?` | `number` | `2600` | Default auto-close duration of anchored toasts (ms); `0` disables auto-close. @default 2600 |
| `toastManager?` | `GlobalToaster` | — | Standalone anchored toaster created by `createToaster()` |
| `className?` | `string` | — | Goes on the anchored toast viewport |

### createToaster

No props.

### useToast

Hook; see the examples above.

### useAnchoredToast

Hook; see the examples above.

### Types

**`ToastData`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | `ToastStatus` | No | — |
| `closeOnAction` | `boolean` | No | Whether clicking the action button closes the toast, `true` by default |
| `className` | `string` | No | Goes on this toast's root element |

**`ViewportRegistryEntry`**

| Field | Type | Required |
| --- | --- | --- |
| `owner` | `symbol \| null` | Yes |
| `listeners` | `Map<symbol, (isOwner: boolean) => void>` | Yes |

**`NotifyOptions`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | Yes | Toast title |
| `className` | `string` | No | Goes on this toast's root element |
| `description` | `React.ReactNode` | No | Toast description; any ReactNode |
| `status` | `ToastStatus` | No | Semantic status; `loading` shows a spinner and pauses auto-close until it is `update`d to another status. @default 'info' |
| `id` | `string` | No | Custom ID: an existing ID updates that toast in place, resets its timer and plays a scale nudge (dedupe / upsert). |
| `timeout` | `number` | No | Auto-close duration of this toast (ms); `0` keeps it until closed manually; inherits `ToastProvider.timeout` by default. |
| `priority` | `'low' \| 'high'` | No | Screen reader priority: `low` announces politely (polite), `high` interrupts immediately (assertive). @default 'low' |
| `actionLabel` | `React.ReactNode` | No | Action button label (e.g. "Undo") |
| `onAction` | `() => void` | No | Called when the action button is clicked |
| `closeOnAction` | `boolean` | No | Whether clicking the action button closes this toast. @default true |
| `onClose` | `() => void` | No | Fired when the toast starts closing (auto timeout, manual close and swipe-to-close all fire it) |
| `onRemove` | `() => void` | No | Fired after the exit animation ends and the toast is removed from the list |
| `anchor` | `Element \| null` | No | Target DOM element of an anchored toast (used with `useAnchoredToast()`, maps to `positionerProps.anchor`) |
| `side` | `ToastAnchorSide` | No | Side of the anchored toast relative to the anchor (default `'top'`) |
| `align` | `ToastAnchorAlign` | No | Alignment of the anchored toast relative to the anchor (default `'center'`) |
| `sideOffset` | `number` | No | Pixel gap between the anchored toast and the anchor (default `8`) |
| `positionerProps` | `ToastManagerPositionerProps` | No | Full positioning props passed through to Base UI `Toast.Positioner` |

**`ToastPromiseOptions`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `loading` | `string \| ToastUpdateOptions` | Yes | Content shown while the promise is pending (uses the `loading` status) |
| `success` | `ToastPromiseStage<Value>` | Yes | Content shown after the promise resolves (`normal` status by default); pass a function to read the result |
| `error` | `ToastPromiseStage<unknown>` | Yes | Content shown after the promise rejects (`error` status by default); pass a function to read the error |

**`Toaster`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `update` | `(id: string, options: ToastUpdateOptions) => void` | Yes | Partially updates a toast (title, description, status, timer, etc.) |
| `close` | `(id?: string) => void` | Yes | Closes the given toast; closes all when no ID is passed |
| `promise` | `<Value>(promise: Promise<Value>, options: ToastPromiseOptions<Value>) => Promise<Value>` | Yes | Binds a promise: shows loading while pending, then switches to a success / failure toast |

**`GlobalToaster`**

| Field | Type | Required |
| --- | --- | --- |
| `manager` | `ToastManager<ToastData>` | Yes |

- `ToastPosition` = `\| 'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` — The 6 docking positions of the toast viewport on screen (follows Base UI's "Custom position" pattern, CSS driven by `data-position`).
- `ToastSwipeDirection` = `'up' \| 'down' \| 'left' \| 'right'`
- `ToastAnchorSide` = `'top' \| 'bottom' \| 'left' \| 'right'` — Side of the anchored toast relative to its anchor element
- `ToastAnchorAlign` = `'start' \| 'center' \| 'end'` — Alignment of the anchored toast relative to its anchor element
- `ToastStatus` = `Status \| 'loading'` — 5 semantic statuses + `loading` (shows a spinner and pauses the auto-close timer).
- `ToastUpdateOptions` = `Partial<Omit<NotifyOptions, 'id'>>` — Fields that `toast.update(id, options)` can partially update

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-position` | Viewport anchor position (top/bottom × left/center/right) |
| `data-status` | Semantic toast status (normal / warning / error / info / disabled / loading) |
| `data-bump` | Scale-pulse animation marker on repeated ID trigger or status update (a / b) |
| `data-expanded` | Present when the toast stack is expanded |
| `data-behind` | Present on collapsed items behind the front toast |
| `data-swiping` | Present while swiping to dismiss |
| `data-swipe-direction` | Swipe dismiss direction (up / down / left / right) |
| `data-limited` | Present when hidden beyond the visible stack limit |

### CSS Variables

- `--toast-index`
- `--toast-offset-y`
- `--toast-height`
- `--glaze-toast-dir`
- `--glaze-toast-inset`
- `--glaze-dur-toast`
