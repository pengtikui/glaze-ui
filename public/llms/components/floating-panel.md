# FloatingPanel

> Window that can be dragged, resized, and folded while the page stays usable.

- Install: `npx shadcn@latest add @glaze/floating-panel`
- Import from: `@/components/ui/floating-panel`
- Exports: `FloatingPanel`, `FloatingPanelTrigger`, `FloatingPanelContent`, `FloatingPanelHeader`, `FloatingPanelHandle`, `FloatingPanelTitle`, `FloatingPanelDescription`, `FloatingPanelActions`, `FloatingPanelCollapse`, `FloatingPanelMaximize`, `FloatingPanelClose`, `FloatingPanelBody`, `FloatingPanelFooter`
- Built on: `@base-ui/react/dialog` ([Base UI docs](https://base-ui.com/react/components/dialog.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/floating-panel.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/floating-panel-demo.json

## Usage

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelMaximize,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from '@/components/ui/floating-panel'
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  const boundsRef = React.useRef<HTMLDivElement>(null)

  return (
    <div
      ref={boundsRef}
      className="relative flex h-100 w-full items-center justify-center overflow-hidden rounded-inner bg-glaze-n25"
    >
      <FloatingPanel defaultOpen defaultSize={{ width: 280, height: 220 }}>
        <FloatingPanelTrigger render={<Button variant="secondary" />}>Open note</FloatingPanelTrigger>
        <FloatingPanelContent
          container={boundsRef}
          placement="top-right"
          minSize={{ width: 220, height: 160 }}
        >
          <FloatingPanelHeader>
            <FloatingPanelHandle />
            <FloatingPanelTitle>Meeting note</FloatingPanelTitle>
            <FloatingPanelActions>
              <FloatingPanelCollapse />
              <FloatingPanelMaximize />
              <FloatingPanelClose />
            </FloatingPanelActions>
          </FloatingPanelHeader>
          <FloatingPanelBody>
            <Textarea
              aria-label="Note"
              defaultValue={'Confirm the venue by Friday\nAsk the office for a projector'}
              className="h-full max-h-none min-h-24 resize-none"
            />
          </FloatingPanelBody>
        </FloatingPanelContent>
      </FloatingPanel>
    </div>
  )
}
```

## Examples

### Over the whole page

Without a container it goes anywhere in the window; on phones it sits at the bottom.

```tsx
import { PhoneDisconnectIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from '@/components/ui/floating-panel'

export function Example() {
  return (
    <FloatingPanel defaultSize={{ width: 300, height: 260 }}>
      <FloatingPanelTrigger render={<Button />}>Answer call</FloatingPanelTrigger>
      <FloatingPanelContent placement="bottom-right" resizable={false}>
        <FloatingPanelHeader>
          <FloatingPanelHandle />
          <FloatingPanelTitle>On a call</FloatingPanelTitle>
          <FloatingPanelActions>
            <FloatingPanelCollapse />
            <FloatingPanelClose />
          </FloatingPanelActions>
        </FloatingPanelHeader>
        <FloatingPanelBody className="flex flex-col items-center justify-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>EC</AvatarFallback>
          </Avatar>
          <span className="text-base font-semibold text-glaze-n900">Emma Clark</span>
          <span className="text-sm text-glaze-n600 tabular-nums">02:14</span>
          <FloatingPanelClose render={<Button variant="danger" />}>
            <PhoneDisconnectIcon size={16} weight="fill" />
            Hang up
          </FloatingPanelClose>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}
```

## When to Use & Alternatives

- Notes, calls, assistants, and inspectors used next to the page
- People choose where the window sits and how big it is

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md) | It must be dealt with before going on |
| [Drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md) | It stays docked to one side of the screen |
| [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md) | It belongs to a button and closes after use |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← → ↑ ↓` | Move the panel while the handle has focus; hold Shift for bigger steps |
| `Home / End` | Dock to the left or right edge |
| `PageUp / PageDown` | Dock to the top or bottom edge |
| `Esc` | Close the panel |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### FloatingPanel

Also takes the props of [Base UI Dialog.Root](https://base-ui.com/react/components/dialog.md). Narrowed as `Omit< React.ComponentProps<typeof BaseDialog.Root>, 'modal' \| 'disablePointerDismissal' \| 'children' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position?` | `FloatingPanelPosition` | — | Position (controlled) |
| `defaultPosition?` | `FloatingPanelPosition` | — | Initial position; without it, FloatingPanelContent's `placement` decides |
| `onPositionChange?` | `( position: FloatingPanelPosition, eventDetails: FloatingPanelPositionChangeEventDetails, ) => void` | — | Called when a move or resize ends, not on every frame |
| `size?` | `FloatingPanelSize` | — | Size (controlled) |
| `defaultSize?` | `FloatingPanelSize` | `DEFAULT_SIZE` | Initial size |
| `onSizeChange?` | `(size: FloatingPanelSize, eventDetails: FloatingPanelSizeChangeEventDetails) => void` | — | Called when a resize ends |
| `collapsed?` | `boolean` | — | Folded to the header (controlled) |
| `defaultCollapsed?` | `boolean` | `false` | Whether it starts folded to the header (uncontrolled) |
| `onCollapsedChange?` | `(collapsed: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => void` | — | Called when the panel is folded or unfolded, with the new state |
| `maximized?` | `boolean` | — | Filling the bounds (controlled) |
| `defaultMaximized?` | `boolean` | `false` | Whether it starts filling the bounds (uncontrolled) |
| `onMaximizedChange?` | `(maximized: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => void` | — | Called when the panel is maximized or restored, with the new state |
| `children?` | `React.ReactNode` | — | FloatingPanelTrigger and FloatingPanelContent |

### FloatingPanelTrigger

Also takes the props of [Base UI Dialog.Trigger](https://base-ui.com/react/components/dialog.md).

### FloatingPanelContent

Also takes the props of [Base UI Dialog.Popup](https://base-ui.com/react/components/dialog.md). Narrowed as `Omit<React.ComponentProps<typeof BaseDialog.Popup>, 'className' \| 'style'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container?` | `HTMLElement \| React.RefObject<HTMLElement \| null>` | — | Element the panel lives in and can't leave; it needs `position: relative`. The window when omitted |
| `placement?` | `FloatingPanelPlacement` | — | Where the panel opens the first time |
| `inset?` | `number` | — | Gap kept from the edges (px) |
| `snapDistance?` | `number` | — | Sticks to an edge when dropped this close to it (px); 0 turns it off |
| `resizable?` | `boolean` | — | Shows handles on every edge and corner |
| `minSize?` | `FloatingPanelSize` | — | Smallest size when resizing |
| `maxSize?` | `FloatingPanelSize` | — | Largest size when resizing; the bounds always apply too |
| `className?` | `string` | — | Class names added to the panel window |
| `style?` | `React.CSSProperties` | — | Inline styles merged into the panel window |

### FloatingPanelHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FloatingPanelHandle

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### FloatingPanelTitle

Also takes the props of [Base UI Dialog.Title](https://base-ui.com/react/components/dialog.md).

### FloatingPanelDescription

Also takes the props of [Base UI Dialog.Description](https://base-ui.com/react/components/dialog.md).

### FloatingPanelActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FloatingPanelCollapse

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### FloatingPanelMaximize

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### FloatingPanelClose

Also takes the props of [Base UI Dialog.Close](https://base-ui.com/react/components/dialog.md).

### FloatingPanelBody

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FloatingPanelFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`FloatingPanelPosition`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `x` | `number` | Yes | Distance from the left edge of the bounds (px) |
| `y` | `number` | Yes | Distance from the top edge of the bounds (px) |

**`FloatingPanelSize`**

| Field | Type | Required |
| --- | --- | --- |
| `width` | `number` | Yes |
| `height` | `number` | Yes |

**`FloatingPanelContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `popupRef` | `React.RefObject<HTMLDivElement \| null>` | Yes | — |
| `headerRef` | `React.RefObject<HTMLDivElement \| null>` | Yes | — |
| `position` | `FloatingPanelPosition \| undefined` | Yes | — |
| `setPosition` | `( position: FloatingPanelPosition, eventDetails: FloatingPanelPositionChangeEventDetails, ) => boolean` | Yes | The setters return false when the change was canceled |
| `size` | `FloatingPanelSize` | Yes | — |
| `setSize` | `(size: FloatingPanelSize, eventDetails: FloatingPanelSizeChangeEventDetails) => boolean` | Yes | — |
| `collapsed` | `boolean` | Yes | — |
| `setCollapsed` | `(collapsed: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => boolean` | Yes | — |
| `maximized` | `boolean` | Yes | — |
| `setMaximized` | `(maximized: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => boolean` | Yes | — |

**`FloatingPanelMoveContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `startMove` | `(event: React.PointerEvent<HTMLElement>) => void` | Yes |
| `moveBy` | `(dx: number, dy: number, event: React.KeyboardEvent) => void` | Yes |
| `dock` | `(side: 'left' \| 'right' \| 'top' \| 'bottom', event: React.KeyboardEvent) => void` | Yes |

- `FloatingPanelPlacement` = `\| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right' \| 'center'`
- `FloatingPanelPositionChangeEventDetails` = `ChangeEventDetails< 'drag' \| 'keyboard' \| 'window-resize' \| 'none' >` — `window-resize` when the bounds change size, `none` when folding moves the panel
- `FloatingPanelSizeChangeEventDetails` = `ChangeEventDetails<'drag' \| 'keyboard'>`
- `FloatingPanelStateChangeEventDetails` = `ChangeEventDetails<'trigger-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-collapsed` | Present while folded to the header |
| `data-maximized` | Present while filling its bounds |
| `data-gesture` | Present while moving or resizing |
| `data-open` | Present while open |

### CSS Variables

- `--panel-x`
- `--panel-y`
- `--panel-width`
- `--panel-height`
