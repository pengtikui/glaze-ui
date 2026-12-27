# SwipeToConfirm

> Track whose thumb must be dragged to the end to run an action.

- Install: `npx shadcn@latest add @glaze/swipe-to-confirm`
- Import from: `@/components/ui/swipe-to-confirm`
- Exports: `SwipeToConfirm`, `SwipeToConfirmLabel`, `SwipeToConfirmThumb`
- Built on: `@base-ui/react/button` ([Base UI docs](https://base-ui.com/react/components/button.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/alert-dialog`, `@glaze/controllable`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/swipe-to-confirm.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/swipe-to-confirm-demo.json

## Usage

```tsx
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

const pay = () => new Promise((resolve) => setTimeout(resolve, 1200))

export function Example() {
  return (
    <SwipeToConfirm onConfirm={pay} resetAfter={2400} className="max-w-xs">
      <SwipeToConfirmLabel>Swipe to pay ¥128.00</SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}
```

## Examples

### Retry after a failure

When the promise from onConfirm fails, the thumb goes back to the start. SwipeToConfirmLabel takes a function that returns the text for a status.

```tsx
import * as React from 'react'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  const attempts = React.useRef(0)

  async function transfer() {
    await new Promise((resolve) => setTimeout(resolve, 900))
    attempts.current += 1
    if (attempts.current === 1) throw new Error('timeout')
  }

  return (
    <SwipeToConfirm variant="secondary" onConfirm={transfer} className="max-w-xs">
      <SwipeToConfirmLabel>
        {(status) =>
          ({
            idle: 'Swipe to send ¥5,000',
            pending: 'Sending',
            confirmed: 'Sent',
            error: 'Timed out, swipe again',
          })[status]
        }
      </SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}
```

### Dangerous actions

Put the icon shown at rest in SwipeToConfirmThumb.

```tsx
import { PowerIcon } from '@phosphor-icons/react'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  return (
    <SwipeToConfirm variant="danger" size="lg" resetAfter={2000} className="max-w-sm">
      <SwipeToConfirmLabel>Swipe to shut down the server</SwipeToConfirmLabel>
      <SwipeToConfirmThumb>
        <PowerIcon size={20} weight="bold" />
      </SwipeToConfirmThumb>
    </SwipeToConfirm>
  )
}
```

### Disabled

```tsx
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  return (
    <SwipeToConfirm disabled className="max-w-xs">
      <SwipeToConfirmLabel>Not enough balance</SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}
```

## When to Use & Alternatives

- For payments, transfers and orders, slide to confirm or tap the thumb to review and confirm in a dialog
- Actions that wait for a server and show pending, done, or failed in place

| Alternative | When to Choose It Instead |
| --- | --- |
| [HoldButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hold-button.md) | On desktop, or where only a button fits |
| [AlertDialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md) | The consequences need explaining first |
| [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md) | The action can be undone |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Confirm |

- **Reduced Motion**: The knob jumps into place instead of gliding

## API Reference

### SwipeToConfirm

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onConfirm?` | `() => void \| Promise<unknown>` | — | Runs when the thumb reaches the end. Return a promise to stay pending until it settles; a rejection shows the error state |
| `status?` | `SwipeToConfirmStatus` | — | Status (controlled) |
| `defaultStatus?` | `SwipeToConfirmStatus` | `'idle'` | Initial status (uncontrolled) |
| `onStatusChange?` | `(status: SwipeToConfirmStatus, eventDetails: SwipeToConfirmChangeEventDetails) => void` | — | Called when the status changes |
| `threshold?` | `number` | `0.9` | Share of the track (0.5 to 1) the thumb must pass before letting go confirms |
| `resetAfter?` | `number` | — | Milliseconds from confirmed back to idle, for actions that can repeat |
| `variant?` | `SwipeToConfirmVariant` | `'primary'` | Color of the track and the fill |
| `size?` | `SwipeToConfirmSize` | `'md'` | Height: md 48px, lg 56px |
| `disabled?` | `boolean` | `false` | Stops the thumb from being dragged or pressed |

### SwipeToConfirmLabel

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `StatusContent` | — | Text at rest, or a function that gets the status and returns the text; `undefined` keeps the default |

### SwipeToConfirmThumb

Also takes the props of [Base UI Button](https://base-ui.com/react/components/button.md). Narrowed as `Omit<React.ComponentProps<typeof BaseButton>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `StatusContent` | — | Icon at rest, or a function that gets the status and returns the icon; `undefined` keeps the default |

### Types

**`SwipeToConfirmContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | `SwipeToConfirmStatus` | Yes | — |
| `variant` | `SwipeToConfirmVariant` | Yes | — |
| `disabled` | `boolean` | Yes | — |
| `locked` | `boolean` | Yes | Waiting for a result, or done |
| `dragging` | `boolean` | Yes | — |
| `rtl` | `boolean` | Yes | — |
| `labelId` | `string` | Yes | — |
| `thumbRef` | `React.RefObject<HTMLElement \| null>` | Yes | — |
| `position` | `number \| 'end'` | Yes | Where the thumb rests at the start edge, moves with the pointer, or stays at the end edge |
| `startDrag` | `(clientX: number) => void` | Yes | — |
| `drag` | `(clientX: number) => void` | Yes | — |
| `endDrag` | `(event: React.PointerEvent, cancelled: boolean) => void` | Yes | — |
| `confirm` | `(event: React.MouseEvent) => void` | Yes | — |

- `SwipeToConfirmStatus` = `'idle' \| 'pending' \| 'confirmed' \| 'error'`
- `SwipeToConfirmVariant` = `'primary' \| 'danger' \| 'secondary'`
- `SwipeToConfirmSize` = `'md' \| 'lg'`
- `SwipeToConfirmChangeEventDetails` = `ChangeEventDetails<'drag' \| 'item-press' \| 'keyboard' \| 'none'>` — `none` when the status goes back to idle by itself

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | idle, pending, confirmed, or error |
| `data-dragging` | Present while dragging |
| `data-variant` | primary, danger, or secondary |
| `data-disabled` | Present when disabled |

### CSS Variables

- `--swipe-thumb`
