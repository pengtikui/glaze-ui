# Lightbox

> Full-screen image viewer opened from thumbnails, with zoom and gallery navigation.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/lightbox
```

- **Registry JSON**: `/r/lightbox.json`
- **Import Path**: `@/components/ui/lightbox`
- **Exports**: `Lightbox`, `LightboxTrigger`, `LightboxActions`
- **NPM Dependencies**: `@base-ui/react`, `cn`, `lightbox3`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Enlarging photos from albums, product galleries, chat messages, or delivery records

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog](/llms/components/dialog.md) | The image sits next to a form or longer text |
| [PreviewCard](/llms/components/preview-card.md) | A small preview on hover is enough |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | Open the image from a focused thumbnail |
| `← / →` | Previous or next image |
| `Esc` | Close the image and return focus to the trigger |
| `Tab / Shift + Tab` | Cycle through the close, navigation, and extra buttons |

- **Reduced Motion**: Opens and closes without the expanding animation when reduced motion is on

## API Reference

### Lightbox

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Whether the lightbox is open (controlled) |
| `defaultOpen?` | `boolean` | `false` | Whether it starts open (uncontrolled) |
| `onOpenChange?` | `(open: boolean) => void` | — | Called when it opens or starts closing |
| `value?` | `number` | — | Current image in trigger order, starting at 0 (controlled) |
| `defaultValue?` | `number` | `0` | Image shown when opened without a trigger, starting at 0 (uncontrolled) |
| `onValueChange?` | `(value: number) => void` | — | Called when another image is shown |
| `loop?` | `boolean` | `false` | Wraps around at the first and last image |
| `upscale?` | `boolean \| number` | `false` | Enlarges images smaller than the screen; a number caps the scale |
| `children?` | `React.ReactNode` | — | — |

### LightboxTrigger

Extends: `useRender.ComponentProps<'a'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Full-size image |
| `caption?` | `string` | — | Text shown below the image |

### LightboxActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `LightboxContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `gallery` | `string` | Yes |
| `actionsSlot` | `HTMLElement \| null` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-width` | Set on LightboxTrigger: the full image's natural width |
| `data-height` | Set on LightboxTrigger: the full image's natural height |

### CSS Variables

- `--lb-backdrop-color`
- `--lb-image-padding`
- `--lb-image-border-radius`
- `--lb-z-index`

## Source Code

```tsx
import * as React from 'react'
import { createPortal } from 'react-dom'
import { useRender } from '@base-ui/react/use-render'
import { cn } from 'cn'
import { Lightbox as Viewer, type LightboxEventDetail } from 'lightbox3'
import 'lightbox3/style.css'

export interface LightboxProps {
  /** Whether the lightbox is open (controlled) */
  open?: boolean
  /** Whether it starts open (uncontrolled) */
  defaultOpen?: boolean
  /** Called when it opens or starts closing */
  onOpenChange?: (open: boolean) => void
  /** Current image in trigger order, starting at 0 (controlled) */
  value?: number
  /** Image shown when opened without a trigger, starting at 0 (uncontrolled) */
  defaultValue?: number
  /** Called when another image is shown */
  onValueChange?: (value: number) => void
  /** Wraps around at the first and last image */
  loop?: boolean
  /** Enlarges images smaller than the screen; a number caps the scale */
  upscale?: boolean | number
  children?: React.ReactNode
}

interface LightboxContextValue {
  /** Gallery name shared by the triggers of one `<Lightbox>` */
  gallery: string
  /** Where LightboxActions renders; null while closed */
  actionsSlot: HTMLElement | null
}

const LightboxContext = React.createContext<LightboxContextValue | null>(null)

function useLightboxContext() {
  const ctx = React.useContext(LightboxContext)
  if (!ctx) throw new Error('Lightbox parts must be used inside <Lightbox>.')
  return ctx
}

/**
 * lightbox3 starts itself on import when the page already has `[data-lightbox]` elements, so every
 * gallery shares that one instance; a second one would answer the same clicks.
 */
function getViewer() {
  // Off explicitly: the self-started instance shows a debug panel when the URL contains `?debug`
  return Viewer.init({ debug: false })
}

/** Labels the overlay lightbox3 just created and returns the place for LightboxActions. */
function setUpOverlay() {
  const overlay = document.querySelector<HTMLElement>('.lightbox3-overlay')
  const close = overlay?.querySelector('.lightbox3-close')
  if (!overlay || !close) return null

  overlay.classList.add('glaze-on-dark')
  overlay.dataset.slot = 'lightbox-content'
  overlay.setAttribute('aria-label', '图片预览')

  const controls: [Element | null, string][] = [
    [close, '关闭'],
    [overlay.querySelector('.lightbox3-arrow-prev'), '上一张'],
    [overlay.querySelector('.lightbox3-arrow-next'), '下一张'],
  ]
  for (const [control, label] of controls) {
    control?.setAttribute('aria-label', label)
    control?.classList.add('glaze-hit-area')
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      // Kept from `document`, where a Dialog or Drawer underneath would close as well
      event.stopPropagation()
      getViewer().close()
    } else if (event.key === 'Tab') {
      // Replaces lightbox3's focus trap, which skips links and counts arrows hidden on phones
      event.stopPropagation()
      const stops = [...overlay.querySelectorAll<HTMLElement>('a[href], button:enabled')].filter(
        (el) => el.getClientRects().length > 0,
      )
      const [from, to] = event.shiftKey ? [stops[0], stops.at(-1)] : [stops.at(-1), stops[0]]
      const active = document.activeElement
      if (active === from || (event.shiftKey && active === overlay)) {
        event.preventDefault()
        to?.focus()
      }
    }
  }
  overlay.addEventListener('keydown', handleKeyDown, true)

  const slot = document.createElement('div')
  slot.className = 'contents'
  close.before(slot)
  return slot
}

/** Groups the triggers inside it into one gallery; renders no element of its own. */
export function Lightbox({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  loop = false,
  upscale = false,
  children,
}: LightboxProps) {
  const gallery = React.useId()
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const [actionsSlot, setActionsSlot] = React.useState<HTMLElement | null>(null)
  const open = controlledOpen ?? uncontrolledOpen
  const value = controlledValue ?? uncontrolledValue

  // The image lightbox3 is showing; null while closed or closing
  const shown = React.useRef<number | null>(null)
  // Bumped after every lightbox3 event, so the viewer returns when the owner keeps the old props
  const [eventCount, countEvent] = React.useReducer((count: number) => count + 1, 0)

  const latest = React.useRef({ open, value, loop, upscale, onOpenChange, onValueChange })
  React.useEffect(() => {
    latest.current = { open, value, loop, upscale, onOpenChange, onValueChange }
  })

  React.useEffect(() => {
    const viewer = getViewer()

    const report = (next: number | null) => {
      shown.current = next
      const props = latest.current
      if (next !== null && next !== props.value) {
        setUncontrolledValue(next)
        props.onValueChange?.(next)
      }
      if ((next !== null) !== props.open) {
        setUncontrolledOpen(next !== null)
        props.onOpenChange?.(next !== null)
      }
      countEvent()
    }
    const own = (handler: (detail: LightboxEventDetail) => void) => (detail: LightboxEventDetail) => {
      if (detail.triggerEl?.getAttribute('data-lightbox') === gallery) handler(detail)
    }

    const handleOpen = own(({ index }) => {
      // Read by lightbox3 right after this event
      viewer.configure({ loop: latest.current.loop, upscale: latest.current.upscale })
      report(index)
      // The overlay is created right after this event too, and is ready before the next paint
      queueMicrotask(() => setActionsSlot(setUpOverlay()))
    })
    const handleNavigate = own(({ index }) => report(index))
    const handleClose = own(() => report(null))
    const handleClosed = own(() => {
      setActionsSlot(null)
      // Closed without a `close` event: another gallery took over
      if (shown.current !== null) report(null)
    })

    viewer
      .on('open', handleOpen)
      .on('navigate', handleNavigate)
      .on('close', handleClose)
      .on('closed', handleClosed)
    return () => {
      viewer
        .off('open', handleOpen)
        .off('navigate', handleNavigate)
        .off('close', handleClose)
        .off('closed', handleClosed)
      if (shown.current !== null) {
        shown.current = null
        viewer.close()
      }
    }
  }, [gallery])

  React.useEffect(() => {
    if (!open) {
      if (shown.current !== null) getViewer().close()
      return
    }
    const triggers = document.querySelectorAll<HTMLElement>(
      `[data-lightbox="${CSS.escape(gallery)}"]`,
    )
    const target = Math.min(Math.max(value, 0), triggers.length - 1)
    if (shown.current === target || !triggers[target]) return
    // Opening again swaps the image in place; the old overlay's `closed` event is not a close
    shown.current = null
    getViewer().open(triggers[target])
  }, [gallery, open, value, eventCount])

  const ctx = React.useMemo(() => ({ gallery, actionsSlot }), [gallery, actionsSlot])
  return <LightboxContext.Provider value={ctx}>{children}</LightboxContext.Provider>
}

/** lightbox3 writes the caption as HTML, so text has to be escaped first. */
function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)
}

export interface LightboxTriggerProps extends useRender.ComponentProps<'a'> {
  /** Full-size image */
  href: string
  /** Text shown below the image */
  caption?: string
}

/**
 * Link around a thumbnail; the image grows out of it. Without an `<img>` inside, it works as a text link.
 * When the thumbnail is cropped, pass the full image's size as `data-width` and `data-height` to keep the opening steady.
 */
export function LightboxTrigger({
  caption,
  render,
  className,
  onClick,
  ...props
}: LightboxTriggerProps) {
  const { gallery } = useLightboxContext()

  return useRender({
    defaultTagName: 'a',
    render,
    props: {
      'data-slot': 'lightbox-trigger',
      'data-lightbox': gallery,
      'data-caption': caption ? escapeHtml(caption) : undefined,
      'aria-haspopup': 'dialog',
      className: render
        ? className
        : cn(
            'block cursor-zoom-in overflow-hidden rounded-inner outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
            className,
          ),
      onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event)
        // lightbox3 opens from a listener on `document`. Client-side routers listen there too and
        // would follow the link first; ⌘-click and the like still open the image in a new tab.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
      },
      ...props,
    },
  })
}

/** Extra buttons beside the close button. Place it anywhere inside `<Lightbox>`; it shows while open. */
export function LightboxActions({ className, ...props }: React.ComponentProps<'div'>) {
  const { actionsSlot } = useLightboxContext()
  if (!actionsSlot) return null

  return createPortal(
    <div
      data-slot="lightbox-actions"
      className={cn('pointer-events-auto -mr-2 flex shrink-0 items-center gap-1', className)}
      {...props}
    />,
    actionsSlot,
  )
}
```
