# FloatingPanel

> Window that can be dragged, resized, and folded while the page stays usable.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/floating-panel
```

- **Registry JSON**: `/r/floating-panel.json`
- **Import Path**: `@/components/ui/floating-panel`
- **Exports**: `FloatingPanel`, `FloatingPanelTrigger`, `FloatingPanelContent`, `FloatingPanelHeader`, `FloatingPanelHandle`, `FloatingPanelTitle`, `FloatingPanelDescription`, `FloatingPanelActions`, `FloatingPanelCollapse`, `FloatingPanelMaximize`, `FloatingPanelClose`, `FloatingPanelBody`, `FloatingPanelFooter`
- **Base UI Primitive**: `@base-ui/react/dialog` ([Base UI Docs](https://base-ui.com/react/components/dialog))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Notes, calls, assistants, and inspectors used next to the page
- People choose where the window sits and how big it is

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog](/llms/components/dialog.md) | It must be dealt with before going on |
| [Drawer](/llms/components/drawer.md) | It stays docked to one side of the screen |
| [Popover](/llms/components/popover.md) | It belongs to a button and closes after use |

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

Extends: `Omit<
    React.ComponentProps<typeof BaseDialog.Root>,
    'modal' | 'disablePointerDismissal' | 'children'
  >`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position?` | `FloatingPanelPosition` | — | Position (controlled) |
| `defaultPosition?` | `FloatingPanelPosition` | — | Initial position; without it, FloatingPanelContent's `placement` decides |
| `onPositionChange?` | `( position: FloatingPanelPosition, eventDetails: FloatingPanelPositionChangeEventDetails, ) => void` | — | Called when a move or resize ends, not on every frame |
| `size?` | `FloatingPanelSize` | — | Size (controlled) |
| `defaultSize?` | `FloatingPanelSize` | `DEFAULT_SIZE` | Initial size |
| `onSizeChange?` | `(size: FloatingPanelSize, eventDetails: FloatingPanelSizeChangeEventDetails) => void` | — | Called when a resize ends |
| `collapsed?` | `boolean` | — | Folded to the header (controlled) |
| `defaultCollapsed?` | `boolean` | `false` | — |
| `onCollapsedChange?` | `(collapsed: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => void` | — | — |
| `maximized?` | `boolean` | — | Filling the bounds (controlled) |
| `defaultMaximized?` | `boolean` | `false` | — |
| `onMaximizedChange?` | `(maximized: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => void` | — | — |
| `children?` | `React.ReactNode` | — | — |

### FloatingPanelTrigger

Extends: `React.ComponentProps<typeof BaseDialog.Trigger>`

Inherits standard Base UI / HTML element props.

### FloatingPanelContent

Extends: `Omit<React.ComponentProps<typeof BaseDialog.Popup>, 'className' | 'style'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `container?` | `HTMLElement \| React.RefObject<HTMLElement \| null>` | — | Element the panel lives in and can't leave; it needs `position: relative`. The window when omitted |
| `placement?` | `FloatingPanelPlacement` | — | Where the panel opens the first time |
| `inset?` | `number` | — | Gap kept from the edges (px) |
| `snapDistance?` | `number` | — | Sticks to an edge when dropped this close to it (px); 0 turns it off |
| `resizable?` | `boolean` | — | Shows handles on every edge and corner |
| `minSize?` | `FloatingPanelSize` | — | Smallest size when resizing |
| `maxSize?` | `FloatingPanelSize` | — | Largest size when resizing; the bounds always apply too |
| `className?` | `string` | — | — |
| `style?` | `React.CSSProperties` | — | — |

### FloatingPanelHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FloatingPanelHandle

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### FloatingPanelTitle

Extends: `React.ComponentProps<typeof BaseDialog.Title>`

Inherits standard Base UI / HTML element props.

### FloatingPanelDescription

Extends: `React.ComponentProps<typeof BaseDialog.Description>`

Inherits standard Base UI / HTML element props.

### FloatingPanelActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FloatingPanelCollapse

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### FloatingPanelMaximize

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### FloatingPanelClose

Extends: `React.ComponentProps<typeof BaseDialog.Close>`

Inherits standard Base UI / HTML element props.

### FloatingPanelBody

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FloatingPanelFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `FloatingPanelPosition`

| Property | Type | Required |
| --- | --- | --- |
| `x` | `number` | Yes |
| `y` | `number` | Yes |

#### `FloatingPanelSize`

| Property | Type | Required |
| --- | --- | --- |
| `width` | `number` | Yes |
| `height` | `number` | Yes |

#### `FloatingPanelContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `popupRef` | `React.RefObject<HTMLDivElement \| null>` | Yes |
| `headerRef` | `React.RefObject<HTMLDivElement \| null>` | Yes |
| `position` | `FloatingPanelPosition \| undefined` | Yes |
| `setPosition` | `( position: FloatingPanelPosition, eventDetails: FloatingPanelPositionChangeEventDetails, ) => boolean` | Yes |
| `size` | `FloatingPanelSize` | Yes |
| `setSize` | `(size: FloatingPanelSize, eventDetails: FloatingPanelSizeChangeEventDetails) => boolean` | Yes |
| `collapsed` | `boolean` | Yes |
| `setCollapsed` | `(collapsed: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => boolean` | Yes |
| `maximized` | `boolean` | Yes |
| `setMaximized` | `(maximized: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => boolean` | Yes |

#### `FloatingPanelMoveContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `startMove` | `(event: React.PointerEvent<HTMLElement>) => void` | Yes |
| `moveBy` | `(dx: number, dy: number, event: React.KeyboardEvent) => void` | Yes |
| `dock` | `(side: 'left' \| 'right' \| 'top' \| 'bottom', event: React.KeyboardEvent) => void` | Yes |

### Data Attributes (Base UI State)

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

## Source Code

```tsx
import * as React from 'react'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import { ArrowsIn, ArrowsOut, CaretDown, DotsSixVertical, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  createChangeEventDetails,
  useControllableState,
  useMergedRefs,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { PRESS_CLASS } from '@/lib/motion'

export interface FloatingPanelPosition {
  /** Distance from the left edge of the bounds (px) */
  x: number
  /** Distance from the top edge of the bounds (px) */
  y: number
}

export interface FloatingPanelSize {
  width: number
  height: number
}

export type FloatingPanelPlacement =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'center'

/** `window-resize` when the bounds change size, `none` when folding moves the panel */
export type FloatingPanelPositionChangeEventDetails = ChangeEventDetails<
  'drag' | 'keyboard' | 'window-resize' | 'none'
>
export type FloatingPanelSizeChangeEventDetails = ChangeEventDetails<'drag' | 'keyboard'>
export type FloatingPanelStateChangeEventDetails = ChangeEventDetails<'trigger-press'>

export interface FloatingPanelProps
  extends Omit<
    React.ComponentProps<typeof BaseDialog.Root>,
    'modal' | 'disablePointerDismissal' | 'children'
  > {
  /** Position (controlled) */
  position?: FloatingPanelPosition
  /** Initial position; without it, FloatingPanelContent's `placement` decides */
  defaultPosition?: FloatingPanelPosition
  /** Called when a move or resize ends, not on every frame */
  onPositionChange?: (
    position: FloatingPanelPosition,
    eventDetails: FloatingPanelPositionChangeEventDetails,
  ) => void
  /** Size (controlled) */
  size?: FloatingPanelSize
  /** Initial size */
  defaultSize?: FloatingPanelSize
  /** Called when a resize ends */
  onSizeChange?: (size: FloatingPanelSize, eventDetails: FloatingPanelSizeChangeEventDetails) => void
  /** Folded to the header (controlled) */
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => void
  /** Filling the bounds (controlled) */
  maximized?: boolean
  defaultMaximized?: boolean
  onMaximizedChange?: (maximized: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => void
  children?: React.ReactNode
}

interface FloatingPanelContextValue {
  popupRef: React.RefObject<HTMLDivElement | null>
  headerRef: React.RefObject<HTMLDivElement | null>
  position: FloatingPanelPosition | undefined
  /** The setters return false when the change was canceled */
  setPosition: (
    position: FloatingPanelPosition,
    eventDetails: FloatingPanelPositionChangeEventDetails,
  ) => boolean
  size: FloatingPanelSize
  setSize: (size: FloatingPanelSize, eventDetails: FloatingPanelSizeChangeEventDetails) => boolean
  collapsed: boolean
  setCollapsed: (collapsed: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => boolean
  maximized: boolean
  setMaximized: (maximized: boolean, eventDetails: FloatingPanelStateChangeEventDetails) => boolean
}

const FloatingPanelContext = React.createContext<FloatingPanelContextValue | null>(null)

function useFloatingPanelContext() {
  const context = React.useContext(FloatingPanelContext)
  if (!context) throw new Error('FloatingPanel parts must be used inside <FloatingPanel>.')
  return context
}

const DEFAULT_SIZE: FloatingPanelSize = { width: 320, height: 360 }

/**
 * A small window that stays open while people work on the page beneath it.
 * It can be moved, resized, folded to its header or maximized. Renders no DOM.
 */
export function FloatingPanel({
  position: positionProp,
  defaultPosition,
  onPositionChange,
  size: sizeProp,
  defaultSize = DEFAULT_SIZE,
  onSizeChange,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  maximized: maximizedProp,
  defaultMaximized = false,
  onMaximizedChange,
  onOpenChange,
  children,
  ...props
}: FloatingPanelProps) {
  const popupRef = React.useRef<HTMLDivElement>(null)
  const headerRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = useControllableState(
    positionProp,
    defaultPosition,
    onPositionChange as (
      position: FloatingPanelPosition | undefined,
      eventDetails: FloatingPanelPositionChangeEventDetails,
    ) => void,
  )
  const [size, setSize] = useControllableState(sizeProp, defaultSize, onSizeChange)
  const [collapsed, setCollapsed] = useControllableState(
    collapsedProp,
    defaultCollapsed,
    onCollapsedChange,
  )
  const [maximized, setMaximized] = useControllableState(
    maximizedProp,
    defaultMaximized,
    onMaximizedChange,
  )

  const context = React.useMemo<FloatingPanelContextValue>(
    () => ({
      popupRef,
      headerRef,
      position,
      setPosition,
      size,
      setSize,
      collapsed,
      setCollapsed,
      maximized,
      setMaximized,
    }),
    [position, setPosition, size, setSize, collapsed, setCollapsed, maximized, setMaximized],
  )

  return (
    <FloatingPanelContext.Provider value={context}>
      <BaseDialog.Root
        modal={false}
        disablePointerDismissal
        onOpenChange={(open, eventDetails) => {
          // The page stays usable, so Escape pressed there belongs to the page
          const focusInside = popupRef.current?.contains(document.activeElement)
          if (!open && eventDetails.reason === 'escape-key' && !focusInside) {
            eventDetails.cancel()
            return
          }
          onOpenChange?.(open, eventDetails)
        }}
        {...props}
      >
        {children}
      </BaseDialog.Root>
    </FloatingPanelContext.Provider>
  )
}

export function FloatingPanelTrigger(props: React.ComponentProps<typeof BaseDialog.Trigger>) {
  return <BaseDialog.Trigger data-slot="floating-panel-trigger" {...props} />
}

/* Panels opened together share one stacking order: the one used last is in front. */
let panelStack: readonly string[] = []
const stackListeners = new Set<() => void>()

function updateStack(next: readonly string[]) {
  panelStack = next
  for (const notify of stackListeners) notify()
}

function usePanelOrder() {
  const id = React.useId()
  const order = React.useSyncExternalStore(
    (notify) => {
      stackListeners.add(notify)
      return () => stackListeners.delete(notify)
    },
    () => panelStack.indexOf(id),
    () => -1,
  )
  const bringToFront = React.useCallback(() => {
    if (panelStack.at(-1) !== id) updateStack([...panelStack.filter((item) => item !== id), id])
  }, [id])
  React.useEffect(() => {
    bringToFront()
    return () => updateStack(panelStack.filter((item) => item !== id))
  }, [bringToFront, id])
  return [Math.max(order, 0), bringToFront] as const
}

type ResizeEdge = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'
type Rect = FloatingPanelPosition & FloatingPanelSize

interface FloatingPanelMoveContextValue {
  startMove: (event: React.PointerEvent<HTMLElement>) => void
  moveBy: (dx: number, dy: number, event: React.KeyboardEvent) => void
  dock: (side: 'left' | 'right' | 'top' | 'bottom', event: React.KeyboardEvent) => void
}

const FloatingPanelMoveContext = React.createContext<FloatingPanelMoveContextValue | null>(null)

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max))

export interface FloatingPanelContentProps
  extends Omit<React.ComponentProps<typeof BaseDialog.Popup>, 'className' | 'style'> {
  /** Element the panel lives in and can't leave; it needs `position: relative`. The window when omitted */
  container?: HTMLElement | React.RefObject<HTMLElement | null>
  /** Where the panel opens the first time */
  placement?: FloatingPanelPlacement
  /** Gap kept from the edges (px) */
  inset?: number
  /** Sticks to an edge when dropped this close to it (px); 0 turns it off */
  snapDistance?: number
  /** Shows handles on every edge and corner */
  resizable?: boolean
  /** Smallest size when resizing */
  minSize?: FloatingPanelSize
  /** Largest size when resizing; the bounds always apply too */
  maxSize?: FloatingPanelSize
  className?: string
  style?: React.CSSProperties
}

/** The window itself. Below 640px, a panel without a `container` sits at the bottom of the screen instead. */
export function FloatingPanelContent({ container, ...props }: FloatingPanelContentProps) {
  return (
    <BaseDialog.Portal data-slot="floating-panel-portal" container={container}>
      <FloatingPanelWindow container={container} {...props} />
    </BaseDialog.Portal>
  )
}

const DEFAULT_MIN_SIZE: FloatingPanelSize = { width: 220, height: 140 }

function FloatingPanelWindow({
  container,
  placement = 'bottom-right',
  inset = 16,
  snapDistance = 32,
  resizable = true,
  minSize = DEFAULT_MIN_SIZE,
  maxSize,
  className,
  style,
  children,
  ref,
  ...props
}: FloatingPanelContentProps) {
  const {
    popupRef,
    headerRef,
    position,
    setPosition,
    size,
    setSize,
    collapsed,
    maximized,
  } = useFloatingPanelContext()
  const mergedRef = useMergedRefs(popupRef, ref)
  const [order, bringToFront] = usePanelOrder()
  const [gesture, setGesture] = React.useState<'move' | 'resize' | null>(null)

  const getBounds = React.useCallback((): FloatingPanelSize => {
    const element = container && 'current' in container ? container.current : container
    return element
      ? { width: element.clientWidth, height: element.clientHeight }
      : { width: document.documentElement.clientWidth, height: window.innerHeight }
  }, [container])

  const [bounds, setBounds] = React.useState(getBounds)
  const width = Math.min(size.width, bounds.width - inset * 2)
  const fullHeight = Math.min(size.height, bounds.height - inset * 2)
  // The header is measured once it has rendered; 52 is its height with the default padding
  const height = collapsed ? (headerRef.current?.offsetHeight ?? 52) + 2 : fullHeight

  const keepInside = (rect: Rect): FloatingPanelPosition => ({
    x: clamp(rect.x, inset, bounds.width - rect.width - inset),
    y: clamp(rect.y, inset, bounds.height - rect.height - inset),
  })

  const placed = position ?? {
    x: { left: inset, right: bounds.width - width - inset, center: (bounds.width - width) / 2 }[
      placement === 'center' ? 'center' : placement.endsWith('left') ? 'left' : 'right'
    ],
    y: { top: inset, bottom: bounds.height - height - inset, center: (bounds.height - height) / 2 }[
      placement === 'center' ? 'center' : placement.startsWith('top') ? 'top' : 'bottom'
    ],
  }
  const rect: Rect = maximized
    ? { x: inset, y: inset, width: bounds.width - inset * 2, height: bounds.height - inset * 2 }
    : { ...keepInside({ ...placed, width, height }), width, height }

  // During a gesture the pointer owns this, not the state
  const rectRef = React.useRef(rect)
  if (!gesture) rectRef.current = rect

  // Panels resting against the right or bottom edge stay there when the bounds change.
  React.useEffect(() => {
    const element = container && 'current' in container ? container.current : container
    const update = () => {
      const next = getBounds()
      setBounds((previous) =>
        previous.width === next.width && previous.height === next.height ? previous : next,
      )
    }
    update()
    if (element) {
      const observer = new ResizeObserver(update)
      observer.observe(element)
      return () => observer.disconnect()
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [container, getBounds])

  const previousBounds = React.useRef(bounds)
  React.useEffect(() => {
    const previous = previousBounds.current
    previousBounds.current = bounds
    if (!position || previous === bounds) return
    const right = previous.width - position.x - width
    const bottom = previous.height - position.y - height
    setPosition(
      {
        x: right < position.x ? bounds.width - width - right : position.x,
        y: bottom < position.y ? bounds.height - height - bottom : position.y,
      },
      createChangeEventDetails('window-resize'),
    )
    // Only a change of the bounds moves the panel here
  }, [bounds])

  // Folding keeps the header under the pointer, except for a panel resting on the bottom edge.
  const previousCollapsed = React.useRef(collapsed)
  React.useLayoutEffect(() => {
    if (previousCollapsed.current === collapsed) return
    previousCollapsed.current = collapsed
    if (!position || maximized) return
    const header = (headerRef.current?.offsetHeight ?? 52) + 2
    const before = collapsed ? fullHeight : header
    const after = collapsed ? header : fullHeight
    const onBottomEdge = bounds.height - position.y - before <= inset + 1
    if (onBottomEdge) {
      setPosition({ x: position.x, y: position.y + before - after }, createChangeEventDetails('none'))
    }
  }, [collapsed])

  /** Writes straight to the element while dragging, so the content doesn't re-render on every frame */
  function paint(next: Rect) {
    rectRef.current = next
    const target = popupRef.current?.style
    target?.setProperty('--panel-x', `${next.x}px`)
    target?.setProperty('--panel-y', `${next.y}px`)
    target?.setProperty('--panel-width', `${next.width}px`)
    target?.setProperty('--panel-height', `${next.height}px`)
  }

  function snap(next: Rect): FloatingPanelPosition {
    const right = bounds.width - next.width - inset
    const bottom = bounds.height - next.height - inset
    return {
      x: next.x - inset < snapDistance ? inset : right - next.x < snapDistance ? right : next.x,
      y: next.y - inset < snapDistance ? inset : bottom - next.y < snapDistance ? bottom : next.y,
    }
  }

  function trackPointer(
    event: React.PointerEvent<HTMLElement>,
    onMove: (dx: number, dy: number) => void,
    onEnd: (event: PointerEvent) => void,
  ) {
    const target = event.currentTarget
    const { pointerId, clientX, clientY } = event
    target.setPointerCapture(pointerId)
    const move = (next: PointerEvent) => onMove(next.clientX - clientX, next.clientY - clientY)
    const end = (event: PointerEvent) => {
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerup', end)
      target.removeEventListener('pointercancel', end)
      setGesture(null)
      onEnd(event)
    }
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerup', end)
    target.addEventListener('pointercancel', end)
  }

  const isSheet = () => !container && window.matchMedia('(max-width: 639px)').matches

  function startMove(event: React.PointerEvent<HTMLElement>) {
    if (event.button !== 0 || maximized || isSheet()) return
    const start = rectRef.current
    setGesture('move')
    trackPointer(
      event,
      (dx, dy) => paint({ ...start, ...keepInside({ ...start, x: start.x + dx, y: start.y + dy }) }),
      (end) => {
        if (!setPosition(snap(rectRef.current), createChangeEventDetails('drag', end))) paint(start)
      },
    )
  }

  function resizeFrom(start: Rect, edge: ResizeEdge, dx: number, dy: number): Rect {
    const maxWidth = Math.min(maxSize?.width ?? Infinity, bounds.width - inset * 2)
    const maxHeight = Math.min(maxSize?.height ?? Infinity, bounds.height - inset * 2)
    const right = start.x + start.width
    const bottom = start.y + start.height
    const next = { ...start }
    if (edge.includes('e')) {
      next.width = clamp(start.width + dx, minSize.width, Math.min(maxWidth, bounds.width - inset - start.x))
    }
    if (edge.includes('w')) {
      next.width = clamp(start.width - dx, minSize.width, Math.min(maxWidth, right - inset))
      next.x = right - next.width
    }
    if (edge.includes('s')) {
      next.height = clamp(start.height + dy, minSize.height, Math.min(maxHeight, bounds.height - inset - start.y))
    }
    if (edge.includes('n')) {
      next.height = clamp(start.height - dy, minSize.height, Math.min(maxHeight, bottom - inset))
      next.y = bottom - next.height
    }
    return next
  }

  function commitResize(start: Rect, reason: 'drag' | 'keyboard', event: Event | React.SyntheticEvent) {
    const { x, y, width: nextWidth, height: nextHeight } = rectRef.current
    const resized = setSize(
      { width: nextWidth, height: nextHeight },
      createChangeEventDetails(reason, event),
    )
    if (resized) setPosition({ x, y }, createChangeEventDetails(reason, event))
    else paint(start)
  }

  function startResize(event: React.PointerEvent<HTMLElement>, edge: ResizeEdge) {
    if (event.button !== 0) return
    event.stopPropagation()
    const start = rectRef.current
    setGesture('resize')
    trackPointer(
      event,
      (dx, dy) => paint(resizeFrom(start, edge, dx, dy)),
      (end) => commitResize(start, 'drag', end),
    )
  }

  const moveContext: FloatingPanelMoveContextValue = {
    startMove,
    moveBy(dx, dy, event) {
      if (maximized || isSheet()) return
      const current = rectRef.current
      setPosition(
        keepInside({ ...current, x: current.x + dx, y: current.y + dy }),
        createChangeEventDetails('keyboard', event),
      )
    },
    dock(side, event) {
      if (maximized || isSheet()) return
      const { x, y, width: currentWidth, height: currentHeight } = rectRef.current
      setPosition(
        {
          x: side === 'left' ? inset : side === 'right' ? bounds.width - currentWidth - inset : x,
          y: side === 'top' ? inset : side === 'bottom' ? bounds.height - currentHeight - inset : y,
        },
        createChangeEventDetails('keyboard', event),
      )
    },
  }

  const canResize = resizable && !collapsed && !maximized

  return (
    <FloatingPanelMoveContext.Provider value={moveContext}>
      <BaseDialog.Popup
        ref={mergedRef}
        data-slot="floating-panel-content"
        data-collapsed={collapsed ? '' : undefined}
        data-maximized={maximized ? '' : undefined}
        data-gesture={gesture ?? undefined}
        className={cn(
          'glaze-floating-panel flex flex-col overflow-hidden rounded-overlay border border-glaze-n100 bg-glaze-n0 text-glaze-n900 shadow-glaze-overlay outline-none',
          container
            ? 'absolute top-(--panel-y) left-(--panel-x) h-(--panel-height) w-(--panel-width)'
            : 'fixed max-sm:inset-x-2 max-sm:bottom-2 max-sm:max-h-[70dvh] sm:top-(--panel-y) sm:left-(--panel-x) sm:h-(--panel-height) sm:w-(--panel-width)',
          className,
        )}
        style={
          {
            zIndex: 30 + Math.min(order, 9),
            '--panel-x': `${rect.x}px`,
            '--panel-y': `${rect.y}px`,
            '--panel-width': `${rect.width}px`,
            '--panel-height': `${rect.height}px`,
            ...style,
          } as React.CSSProperties
        }
        {...mergeProps<typeof BaseDialog.Popup>(
          { onPointerDownCapture: bringToFront, onFocusCapture: bringToFront },
          props,
        )}
      >
        {children}
        {canResize &&
          RESIZE_EDGES.map(([edge, edgeClass]) => (
            <div
              key={edge}
              data-slot="floating-panel-edge"
              data-edge={edge}
              aria-hidden="true"
              onPointerDown={(event) => startResize(event, edge)}
              className={cn('absolute touch-none', !container && 'max-sm:hidden', edgeClass)}
            />
          ))}
        {canResize && (
          <button
            type="button"
            data-slot="floating-panel-resize"
            aria-label="调整大小，按方向键"
            onPointerDown={(event) => startResize(event, 'se')}
            onKeyDown={(event) => {
              const delta = arrowDelta(event)
              if (!delta) return
              event.preventDefault()
              const start = rectRef.current
              paint(resizeFrom(start, 'se', delta[0], delta[1]))
              commitResize(start, 'keyboard', event)
            }}
            className={cn(
              'absolute right-0 bottom-0 flex size-5 cursor-nwse-resize touch-none items-end justify-end rounded-tl-item p-1.5 text-glaze-n400 outline-none hover:text-glaze-n700 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
              !container && 'max-sm:hidden',
            )}
          >
            <span aria-hidden="true" className="size-1.5 rounded-br-[3px] border-r-2 border-b-2 border-current" />
          </button>
        )}
      </BaseDialog.Popup>
    </FloatingPanelMoveContext.Provider>
  )
}

const RESIZE_EDGES: readonly (readonly [ResizeEdge, string])[] = [
  ['n', 'inset-x-3 top-0 h-1.5 cursor-ns-resize'],
  ['s', 'inset-x-3 bottom-0 h-1.5 cursor-ns-resize'],
  ['w', 'inset-y-3 left-0 w-1.5 cursor-ew-resize'],
  ['e', 'inset-y-3 right-0 w-1.5 cursor-ew-resize'],
  ['nw', 'top-0 left-0 size-3 cursor-nwse-resize'],
  ['ne', 'top-0 right-0 size-3 cursor-nesw-resize'],
  ['sw', 'bottom-0 left-0 size-3 cursor-nesw-resize'],
]

/** 10px per arrow key, 50px with Shift. */
function arrowDelta(event: React.KeyboardEvent): readonly [number, number] | null {
  const step = event.shiftKey ? 50 : 10
  switch (event.key) {
    case 'ArrowLeft':
      return [-step, 0]
    case 'ArrowRight':
      return [step, 0]
    case 'ArrowUp':
      return [0, -step]
    case 'ArrowDown':
      return [0, step]
    default:
      return null
  }
}

/** Title bar. Drag it to move the panel, double-click it to maximize. */
export function FloatingPanelHeader({
  className,
  ref,
  ...props
}: React.ComponentProps<'div'>) {
  const { headerRef, collapsed, maximized, setMaximized } = useFloatingPanelContext()
  const move = React.useContext(FloatingPanelMoveContext)
  const mergedRef = useMergedRefs(headerRef, ref)
  const isControl = (target: EventTarget) =>
    (target as Element).closest('button:not([data-slot=floating-panel-handle]), a, input, select, textarea')

  return (
    <div
      ref={mergedRef}
      data-slot="floating-panel-header"
      className={cn(
        'flex shrink-0 touch-none items-center gap-1.5 py-2.5 pr-2.5 pl-2 select-none',
        !maximized && 'cursor-grab active:cursor-grabbing',
        className,
      )}
      {...mergeProps<'div'>(
        {
          onPointerDown(event) {
            if (!isControl(event.target)) move?.startMove(event)
          },
          onDoubleClick(event) {
            if (collapsed || isControl(event.target)) return
            setMaximized(!maximized, createChangeEventDetails('trigger-press', event))
          },
        },
        props,
      )}
    />
  )
}

/** Grip in the header. With focus on it, the arrow keys move the panel. */
export function FloatingPanelHandle({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const move = React.useContext(FloatingPanelMoveContext)
  return (
    <button
      type="button"
      data-slot="floating-panel-handle"
      aria-label="移动面板，按方向键"
      className={cn(
        'inline-flex h-8 w-6 shrink-0 cursor-[inherit] items-center justify-center rounded-item text-glaze-n400 outline-none hover:text-glaze-n700 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        className,
      )}
      {...mergeProps<'button'>(
        {
          onKeyDown(event) {
            if (!move) return
            const delta = arrowDelta(event)
            if (delta) move.moveBy(delta[0], delta[1], event)
            else if (event.key === 'Home') move.dock('left', event)
            else if (event.key === 'End') move.dock('right', event)
            else if (event.key === 'PageUp') move.dock('top', event)
            else if (event.key === 'PageDown') move.dock('bottom', event)
            else return
            event.preventDefault()
          },
        },
        props,
      )}
    >
      {children ?? <DotsSixVertical size={16} weight="bold" />}
    </button>
  )
}

export function FloatingPanelTitle({
  className,
  ...props
}: React.ComponentProps<typeof BaseDialog.Title>) {
  return (
    <BaseDialog.Title
      data-slot="floating-panel-title"
      className={cn(
        'm-0 min-w-0 flex-1 truncate font-glaze-display text-sm font-semibold text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export function FloatingPanelDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description
      data-slot="floating-panel-description"
      className={cn('m-0 text-sm text-glaze-n600', className)}
      {...props}
    />
  )
}

/** Row of buttons at the end of the header. */
export function FloatingPanelActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="floating-panel-actions"
      className={cn('ml-auto flex shrink-0 items-center gap-0.5', className)}
      {...props}
    />
  )
}

const HEADER_BUTTON = cn(
  'glaze-hit-area [--glaze-hit-size:32px] inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n600 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
  PRESS_CLASS,
)

/** Folds the panel to its header, and back. */
export function FloatingPanelCollapse({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { collapsed, setCollapsed, maximized, setMaximized } = useFloatingPanelContext()
  return (
    <button
      type="button"
      data-slot="floating-panel-collapse"
      aria-expanded={!collapsed}
      aria-label={collapsed ? '展开面板' : '收起面板'}
      className={cn(HEADER_BUTTON, className)}
      {...mergeProps<'button'>(
        {
          onClick(event) {
            const folded = setCollapsed(!collapsed, createChangeEventDetails('trigger-press', event))
            if (folded && maximized) setMaximized(false, createChangeEventDetails('trigger-press', event))
          },
        },
        props,
      )}
    >
      {children ?? (
        <CaretDown
          size={14}
          weight="bold"
          className={cn('transition-transform duration-200', collapsed && 'rotate-180')}
        />
      )}
    </button>
  )
}

/** Fills the bounds, and goes back to the previous size and place. */
export function FloatingPanelMaximize({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { maximized, setMaximized, collapsed, setCollapsed } = useFloatingPanelContext()
  return (
    <button
      type="button"
      data-slot="floating-panel-maximize"
      aria-pressed={maximized}
      aria-label={maximized ? '还原面板' : '最大化面板'}
      className={cn(HEADER_BUTTON, 'max-sm:hidden', className)}
      {...mergeProps<'button'>(
        {
          onClick(event) {
            const filled = setMaximized(!maximized, createChangeEventDetails('trigger-press', event))
            if (filled && collapsed) setCollapsed(false, createChangeEventDetails('trigger-press', event))
          },
        },
        props,
      )}
    >
      {children ??
        (maximized ? <ArrowsIn size={14} weight="bold" /> : <ArrowsOut size={14} weight="bold" />)}
    </button>
  )
}

/** The X in the header. An element passed to `render`, such as a Button in the body or footer, keeps its own look and name. */
export function FloatingPanelClose(props: React.ComponentProps<typeof BaseDialog.Close>) {
  if (props.render) return <BaseDialog.Close data-slot="floating-panel-close" {...props} />

  const { className, children, ...rest } = props
  return (
    <BaseDialog.Close
      data-slot="floating-panel-close"
      aria-label="关闭"
      className={cn(HEADER_BUTTON, className)}
      {...rest}
    >
      {children ?? <X size={14} weight="bold" />}
    </BaseDialog.Close>
  )
}

/** Scrolls when the content is taller than the panel. */
export function FloatingPanelBody({ className, ...props }: React.ComponentProps<'div'>) {
  const { collapsed } = useFloatingPanelContext()
  return (
    <div
      data-slot="floating-panel-body"
      inert={collapsed}
      className={cn(
        'min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-1 pb-4',
        collapsed && 'max-sm:hidden',
        className,
      )}
      {...props}
    />
  )
}

export function FloatingPanelFooter({ className, ...props }: React.ComponentProps<'div'>) {
  const { collapsed } = useFloatingPanelContext()
  return (
    <div
      data-slot="floating-panel-footer"
      inert={collapsed}
      className={cn(
        'flex shrink-0 items-center justify-end gap-2 border-t border-glaze-n100 px-4 py-3',
        collapsed && 'max-sm:hidden',
        className,
      )}
      {...props}
    />
  )
}
```
