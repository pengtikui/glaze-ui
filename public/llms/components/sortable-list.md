# SortableList

> List people reorder by dragging or from the keyboard.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/sortable-list
```

- **Registry JSON**: `/r/sortable-list.json`
- **Import Path**: `@/components/ui/sortable-list`
- **Exports**: `SortableList`, `SortableListItem`, `SortableListHandle`
- **NPM Dependencies**: `@base-ui/react`, `@dnd-kit/dom`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/style`

## When to Use & Alternatives

- Changing the order of priorities, steps, photos, or table columns

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable](/llms/components/data-table.md) | Rows are sorted by a column |
| [Listbox](/llms/components/listbox.md) | Items are picked, not reordered |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Pick up or drop the item |
| `← → ↑ ↓` | Move the item |
| `Esc` | Put it back |

## API Reference

### SortableList

Extends: `Omit<React.ComponentProps<'ul'>, 'defaultValue' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | — | Items in their current order |
| `onItemsChange` | `(items: T[]) => void` | — | Called with the new order while an item is moving |
| `onItemsCommitted?` | `(items: T[]) => void` | — | Called once with the final order after an item is dropped somewhere else |
| `itemToStringValue?` | `(item: T) => string` | `readId` | Unique ID of an item; reads `id`, or the item itself when it is text |
| `itemToStringLabel?` | `(item: T) => string` | — | Name read out while an item moves; the ID by default |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | Direction items are laid out in; use `className` for a grid |
| `disabled?` | `boolean` | `false` | Keeps the current order |

### SortableListItem

Extends: `Omit<React.ComponentProps<'li'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | ID of the item, as returned by `itemToStringValue` |
| `disabled?` | `boolean` | `false` | Can't be dragged; others can still move around it |

### SortableListHandle

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `SortableListContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `ids` | `string[]` | Yes |
| `disabled` | `boolean` | Yes |
| `grabbedId` | `string \| null` | Yes |
| `getLabel` | `(id: string) => string` | Yes |
| `onHandleKeyDown` | `(event: React.KeyboardEvent<HTMLElement>, id: string) => void` | Yes |

#### `SortableItemContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `active` | `boolean` | Yes |
| `disabled` | `boolean` | Yes |
| `handleRef` | `(element: Element \| null) => void` | Yes |
| `registerHandle` | `() => () => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present on the item being moved |
| `data-disabled` | Present on items that cannot be moved |
| `data-orientation` | vertical or horizontal |

## Source Code

```tsx
import * as React from 'react'
import { Accessibility } from '@dnd-kit/dom'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider, PointerSensor } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import { mergeProps } from '@base-ui/react/merge-props'
import { DotsSixVertical } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useMergedRefs } from '@/lib/controllable'

export interface SortableListProps<T>
  extends Omit<React.ComponentProps<'ul'>, 'defaultValue' | 'onChange'> {
  /** Items in their current order */
  items: readonly T[]
  /** Called with the new order while an item is moving */
  onItemsChange: (items: T[]) => void
  /** Called once with the final order after an item is dropped somewhere else */
  onItemsCommitted?: (items: T[]) => void
  /** Unique ID of an item; reads `id`, or the item itself when it is text */
  itemToStringValue?: (item: T) => string
  /** Name read out while an item moves; the ID by default */
  itemToStringLabel?: (item: T) => string
  /** Direction items are laid out in; use `className` for a grid */
  orientation?: 'vertical' | 'horizontal'
  /** Keeps the current order */
  disabled?: boolean
}

interface SortableListContextValue {
  ids: string[]
  disabled: boolean
  /** Item picked up from the keyboard */
  grabbedId: string | null
  getLabel: (id: string) => string
  onHandleKeyDown: (event: React.KeyboardEvent<HTMLElement>, id: string) => void
}

const SortableListContext = React.createContext<SortableListContextValue | null>(null)

interface SortableItemContextValue {
  id: string
  active: boolean
  disabled: boolean
  handleRef: (element: Element | null) => void
  /** Tells the item that a handle takes over dragging and keys */
  registerHandle: () => () => void
}

const SortableItemContext = React.createContext<SortableItemContextValue | null>(null)

function useSortableList() {
  const context = React.useContext(SortableListContext)
  if (!context) throw new Error('SortableListItem must be used inside <SortableList>.')
  return context
}

const readId = (item: unknown) => String(typeof item === 'object' && item ? (item as { id: unknown }).id : item)

const STEPS: Record<string, number> = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }

/**
 * List people reorder by dragging or from the keyboard: Space picks an item up, arrow keys move it,
 * Space drops it and Escape puts it back.
 */
export function SortableList<T>({
  items,
  onItemsChange,
  onItemsCommitted,
  itemToStringValue = readId,
  itemToStringLabel,
  orientation = 'vertical',
  disabled = false,
  className,
  children,
  onBlur,
  ...props
}: SortableListProps<T>) {
  const [grabbedId, setGrabbedId] = React.useState<string | null>(null)
  const [message, setMessage] = React.useState('')
  // Several moves can arrive before the parent renders again
  const latest = React.useRef(items)
  latest.current = items
  const snapshot = React.useRef(items)
  const grabbedElement = React.useRef<HTMLElement | null>(null)

  // Moving a row in the DOM takes the focus off it
  React.useLayoutEffect(() => {
    if (grabbedId) grabbedElement.current?.focus()
  }, [items, grabbedId])

  const ids = items.map(itemToStringValue)
  const getLabel = (id: string) => {
    const item = latest.current.find((candidate) => itemToStringValue(candidate) === id)
    return item === undefined ? id : (itemToStringLabel?.(item) ?? id)
  }

  function reorder(nextIds: string[]) {
    const byId = new Map(latest.current.map((item) => [itemToStringValue(item), item]))
    const next = nextIds.map((id) => byId.get(id)!)
    latest.current = next
    onItemsChange(next)
  }

  function pickUp(id: string) {
    snapshot.current = latest.current
    setMessage(`已拿起「${getLabel(id)}」，用方向键移动，空格放下，Esc 取消`)
  }

  function drop(id: string, canceled = false) {
    setGrabbedId(null)
    if (canceled) {
      latest.current = snapshot.current
      onItemsChange([...snapshot.current])
      setMessage(`已放回「${getLabel(id)}」`)
      return
    }
    const order = latest.current.map(itemToStringValue)
    setMessage(`「${getLabel(id)}」放在第 ${order.indexOf(id) + 1} 位，共 ${order.length} 项`)
    if (order.some((orderedId, index) => orderedId !== itemToStringValue(snapshot.current[index]))) {
      onItemsCommitted?.([...latest.current])
    }
  }

  const context: SortableListContextValue = {
    ids,
    disabled,
    grabbedId,
    getLabel,
    onHandleKeyDown(event, id) {
      if (event.defaultPrevented) return
      const grabbed = grabbedId === id
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        if (event.repeat) return
        if (grabbed) drop(id)
        else {
          pickUp(id)
          setGrabbedId(id)
          grabbedElement.current = event.currentTarget
        }
      } else if (grabbed && event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        drop(id, true)
      } else if (grabbed && event.key in STEPS) {
        event.preventDefault()
        const order = latest.current.map(itemToStringValue)
        const from = order.indexOf(id)
        const to = from + STEPS[event.key]
        if (to < 0 || to >= order.length) return
        order.splice(to, 0, ...order.splice(from, 1))
        reorder(order)
        setMessage(`「${getLabel(id)}」移到第 ${to + 1} 位，共 ${order.length} 项`)
      }
    },
  }

  return (
    <SortableListContext.Provider value={context}>
      <DragDropProvider
        // The list writes its own announcements for both dragging and the keyboard
        plugins={(defaults) => defaults.filter((plugin) => plugin !== Accessibility)}
        onDragStart={({ operation: { source } }) => source && pickUp(String(source.id))}
        onDragOver={(event) => reorder(move(latest.current.map(itemToStringValue), event))}
        onDragEnd={({ operation: { source }, canceled }) => source && drop(String(source.id), canceled)}
      >
        <span className="sr-only" aria-live="assertive" aria-atomic="true">
          {message}
        </span>
        <ul
          data-slot="sortable-list"
          data-orientation={orientation}
          className={cn(
            'm-0 flex list-none gap-2 p-0',
            orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap',
            className,
          )}
          onBlur={(event) => {
            onBlur?.(event)
            // Reordering also blurs the row, but only leaving the list ends the move
            if (grabbedId && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              drop(grabbedId)
            }
          }}
          {...props}
        >
          {children}
        </ul>
      </DragDropProvider>
    </SortableListContext.Provider>
  )
}

export interface SortableListItemProps extends Omit<React.ComponentProps<'li'>, 'value'> {
  /** ID of the item, as returned by `itemToStringValue` */
  value: string
  /** Can't be dragged; others can still move around it */
  disabled?: boolean
}

/** One row. Without a SortableListHandle inside, the whole row is the handle. */
export function SortableListItem({
  value,
  disabled: disabledProp = false,
  className,
  children,
  ref: refProp,
  ...props
}: SortableListItemProps) {
  const list = useSortableList()
  const index = list.ids.indexOf(value)
  const disabled = disabledProp || list.disabled
  const [hasHandle, setHasHandle] = React.useState(false)
  // Keys are handled here, so the pointer is all dnd-kit needs to listen to
  const { ref, handleRef, isDragging } = useSortable({
    id: value,
    index,
    disabled,
    sensors: [PointerSensor],
  })
  const mergedRef = useMergedRefs<HTMLLIElement>(ref, refProp)
  const active = isDragging || list.grabbedId === value

  const registerHandle = React.useCallback(() => {
    setHasHandle(true)
    return () => setHasHandle(false)
  }, [])

  return (
    <SortableItemContext.Provider value={{ id: value, active, disabled, handleRef, registerHandle }}>
      <li
        ref={mergedRef}
        data-slot="sortable-list-item"
        data-dragging={active ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        tabIndex={hasHandle || disabled ? undefined : 0}
        aria-roledescription={hasHandle || disabled ? undefined : '可排序项'}
        className={cn(
          'flex items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-2.5 text-sm text-glaze-n900 outline-none transition-shadow duration-150 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
          !hasHandle && !disabled && 'cursor-grab active:cursor-grabbing',
          hasHandle && 'pl-2',
          'data-dragging:bg-glaze-n0 data-dragging:shadow-glaze-overlay data-dragging:ring-2 data-dragging:ring-glaze-accent-300',
          className,
        )}
        {...mergeProps<'li'>(
          {
            onKeyDown(event) {
              if (!hasHandle && !disabled && event.target === event.currentTarget) {
                list.onHandleKeyDown(event, value)
              }
            },
          },
          props,
        )}
      >
        {children}
      </li>
    </SortableItemContext.Provider>
  )
}

/** Grip that drags its row and takes the keyboard. */
export function SortableListHandle({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<'button'>) {
  const list = useSortableList()
  const item = React.useContext(SortableItemContext)
  if (!item) throw new Error('SortableListHandle must be used inside <SortableListItem>.')
  const { id, active, disabled, handleRef, registerHandle } = item

  const mergedRef = useMergedRefs<HTMLButtonElement>(handleRef, ref)

  React.useLayoutEffect(registerHandle, [registerHandle])

  return (
    <button
      ref={mergedRef}
      type="button"
      data-slot="sortable-list-handle"
      aria-pressed={active}
      aria-label={`移动「${list.getLabel(id)}」，第 ${list.ids.indexOf(id) + 1} 位，共 ${list.ids.length} 项`}
      disabled={disabled}
      className={cn(
        'glaze-hit-area inline-flex h-8 w-6 shrink-0 cursor-grab touch-none items-center justify-center rounded-icon text-glaze-n500 outline-none transition-colors duration-150 [--glaze-hit-size:32px] hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 active:cursor-grabbing disabled:cursor-default disabled:opacity-40',
        className,
      )}
      {...mergeProps<'button'>({ onKeyDown: (event) => list.onHandleKeyDown(event, id) }, props)}
    >
      {children ?? <DotsSixVertical size={18} weight="bold" aria-hidden />}
    </button>
  )
}
```
