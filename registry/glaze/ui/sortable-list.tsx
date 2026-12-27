import * as React from 'react'
import { Accessibility } from '@dnd-kit/dom'
import { move } from '@dnd-kit/helpers'
import { DragDropProvider, PointerSensor } from '@dnd-kit/react'
import { useSortable } from '@dnd-kit/react/sortable'
import { mergeProps } from '@base-ui/react/merge-props'
import { ArrowsDownUpIcon, DotsSixVerticalIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import {
  createChangeEventDetails,
  createCommitEventDetails,
  useMergedRefs,
  type ChangeEventDetails,
  type CommitEventDetails,
} from '@/lib/controllable'

/** `escape-key` when Escape puts an item picked up from the keyboard back */
export type SortableListChangeEventDetails = ChangeEventDetails<'drag' | 'item-press' | 'keyboard' | 'escape-key'>
/** `focus-out` when focus leaves the list while an item is picked up */
export type SortableListCommitEventDetails = CommitEventDetails<'drag' | 'item-press' | 'keyboard' | 'focus-out'>

export interface SortableListProps<T>
  extends Omit<React.ComponentProps<'ul'>, 'defaultValue' | 'onChange'> {
  /** Items in their current order */
  items: readonly T[]
  /** Called with the new order while an item is moving */
  onItemsChange: (items: T[], eventDetails: SortableListChangeEventDetails) => void
  /** Called once with the final order after an item is dropped somewhere else */
  onItemsCommitted?: (items: T[], eventDetails: SortableListCommitEventDetails) => void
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
  moveTo: (id: string, position: number, event: React.MouseEvent) => void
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

  /** False when the owner canceled the move. */
  function reorder(nextIds: string[], eventDetails: SortableListChangeEventDetails) {
    const byId = new Map(latest.current.map((item) => [itemToStringValue(item), item]))
    const next = nextIds.map((id) => byId.get(id)!)
    onItemsChange(next, eventDetails)
    if (eventDetails.isCanceled) return false
    latest.current = next
    return true
  }

  function pickUp(id: string) {
    snapshot.current = latest.current
    setMessage(`已拿起「${getLabel(id)}」，用方向键移动，空格放下，Esc 取消`)
  }

  function putBack(id: string, eventDetails: SortableListChangeEventDetails) {
    setGrabbedId(null)
    onItemsChange([...snapshot.current], eventDetails)
    if (eventDetails.isCanceled) return
    latest.current = snapshot.current
    setMessage(`已放回「${getLabel(id)}」`)
  }

  function drop(id: string, eventDetails: SortableListCommitEventDetails) {
    setGrabbedId(null)
    const order = latest.current.map(itemToStringValue)
    setMessage(`「${getLabel(id)}」放在第 ${order.indexOf(id) + 1} 位，共 ${order.length} 项`)
    if (order.some((orderedId, index) => orderedId !== itemToStringValue(snapshot.current[index]))) {
      onItemsCommitted?.([...latest.current], eventDetails)
    }
  }

  const context: SortableListContextValue = {
    ids,
    disabled,
    grabbedId,
    getLabel,
    moveTo(id, position, event) {
      if (disabled || grabbedId !== null || ids.indexOf(id) === position) return
      const next = ids.filter((item) => item !== id)
      next.splice(position, 0, id)
      snapshot.current = latest.current
      if (reorder(next, createChangeEventDetails('item-press', event))) {
        drop(id, createCommitEventDetails('item-press', event))
      }
    },
    onHandleKeyDown(event, id) {
      if (event.defaultPrevented) return
      const grabbed = grabbedId === id
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault()
        if (event.repeat) return
        if (grabbed) drop(id, createCommitEventDetails('keyboard', event))
        else {
          pickUp(id)
          setGrabbedId(id)
          grabbedElement.current = event.currentTarget
        }
      } else if (grabbed && event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        putBack(id, createChangeEventDetails('escape-key', event))
      } else if (grabbed && event.key in STEPS) {
        event.preventDefault()
        const order = latest.current.map(itemToStringValue)
        const from = order.indexOf(id)
        const horizontal = event.key === 'ArrowLeft' || event.key === 'ArrowRight'
        const reverse = horizontal && event.currentTarget.matches(':dir(rtl)')
        const to = from + (reverse ? -STEPS[event.key] : STEPS[event.key])
        if (to < 0 || to >= order.length) return
        order.splice(to, 0, ...order.splice(from, 1))
        if (reorder(order, createChangeEventDetails('keyboard', event))) {
          setMessage(`「${getLabel(id)}」移到第 ${to + 1} 位，共 ${order.length} 项`)
        }
      }
    },
  }

  return (
    <SortableListContext.Provider value={context}>
      <DragDropProvider
        // The list writes its own announcements for both dragging and the keyboard
        plugins={(defaults) => defaults.filter((plugin) => plugin !== Accessibility)}
        onDragStart={({ operation: { source } }) => source && pickUp(String(source.id))}
        onDragOver={(event) => {
          const moved = reorder(move(latest.current.map(itemToStringValue), event), createChangeEventDetails('drag'))
          // Keeps dnd-kit from moving the row on its own
          if (!moved) event.preventDefault()
        }}
        onDragEnd={({ operation: { source }, canceled, nativeEvent }) => {
          if (!source) return
          const id = String(source.id)
          if (canceled) putBack(id, createChangeEventDetails('drag', nativeEvent))
          else drop(id, createCommitEventDetails('drag', nativeEvent))
        }}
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
          {...mergeProps<'ul'>(
            {
              onBlur(event) {
                // Reordering also blurs the row, but only leaving the list ends the move
                if (grabbedId && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                  drop(grabbedId, createCommitEventDetails('focus-out', event))
                }
              },
            },
            props,
          )}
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
          hasHandle && 'ps-2',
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
        {!disabled && list.ids.length > 1 && (
          <Menu>
            <MenuTrigger
              aria-label={`调整「${list.getLabel(value)}」的位置`}
              className="glaze-focus glaze-hit-area [--glaze-hit-size:32px] ms-auto inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n700 hover:bg-glaze-n100"
            >
              <ArrowsDownUpIcon size={16} />
            </MenuTrigger>
            <MenuContent>
              {list.ids.map((id, position) => (
                <MenuItem key={id} disabled={position === index} onClick={(event) => list.moveTo(value, position, event)}>
                  {`移到第 ${position + 1} 位`}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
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
      {children ?? <DotsSixVerticalIcon size={18} weight="bold" aria-hidden />}
    </button>
  )
}
