# TriggerMenu

> Suggestions at the caret, opened by typing a character such as @ or /.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/trigger-menu
```

- **Registry JSON**: `/r/trigger-menu.json`
- **Import Path**: `@/components/ui/trigger-menu`
- **Exports**: `TriggerMenu`, `TriggerMenuInput`, `TriggerMenuContent`, `TriggerMenuList`, `TriggerMenuItem`, `TriggerMenuEmpty`, `TriggerMenuStatus`, `TriggerMenuGroup`, `TriggerMenuLabel`, `TriggerMenuSeparator`, `TriggerMenuCollection`
- **Base UI Primitive**: `@base-ui/react/autocomplete` ([Base UI Docs](https://base-ui.com/react/components/autocomplete))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/autocomplete`, `@glaze/style`, `@glaze/textarea`

## When to Use & Alternatives

- Comments and chat where @ mentions people, # links an item, or / picks a command
- One input with several trigger characters, each with its own suggestions

| Alternative | When to Choose It Instead |
| --- | --- |
| [Autocomplete](/llms/components/autocomplete.md) | Suggestions for the whole input instead of a part of its text |
| [Command](/llms/components/command.md) | Global search, page navigation, or running commands |
| [Menu](/llms/components/menu.md) | A list of actions opened from a button |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move the highlight while focus stays in the input |
| `Enter / Tab` | Replace the trigger and the text after it with the highlighted suggestion |
| `Esc` | Close the suggestions and keep the typed text |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### TriggerMenu

Extends: `TriggerMenuProps<Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `triggers` | `readonly TriggerMenuTrigger<Item>[]` | — | Characters to watch for, each with its own suggestions |
| `value?` | `string` | — | Text of the input |
| `defaultValue?` | `string` | `''` | Initial text when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: TriggerMenuChangeEventDetails) => void` | — | Called when the text changes, by typing or by a pick |
| `onOpenChange?` | `(open: boolean) => void` | — | Called when the menu opens or closes |
| `onQueryChange?` | `(query: TriggerMenuQuery \| null) => void` | — | Called with the text after the trigger, and `null` when the menu closes; use it to load suggestions |
| `onItemSelect?` | `(item: Item, trigger: string) => void` | — | Called after a suggestion is picked, such as to run a command |
| `itemToStringValue?` | `(item: Item) => string` | — | Text used to match and insert an item; not needed for strings or `{ value, label }` items |
| `itemToInsertText?` | `(item: Item, trigger: string) => string` | — | Text that replaces the trigger and the query; the trigger, the item text and a space by default |
| `filter?` | `((item: Item, query: string) => boolean) \| null` | — | Custom match; `null` shows every item, for suggestions filtered on the server |
| `name?` | `string` | — | Identifies the input when a form is submitted |
| `disabled?` | `boolean` | — | — |
| `readOnly?` | `boolean` | — | — |
| `required?` | `boolean` | — | — |
| `children?` | `React.ReactNode` | — | — |

### TriggerMenuInput

Extends: `React.ComponentProps<typeof BaseAutocomplete.Input>`

Inherits standard Base UI / HTML element props.

### TriggerMenuContent

Inherits standard Base UI / HTML element props.

### TriggerMenuList

Extends: `React.ComponentProps<typeof AutocompleteList>`

Inherits standard Base UI / HTML element props.

### TriggerMenuItem

Extends: `React.ComponentProps<typeof AutocompleteItem>`

Inherits standard Base UI / HTML element props.

### TriggerMenuEmpty

Extends: `React.ComponentProps<typeof AutocompleteEmpty>`

Inherits standard Base UI / HTML element props.

### TriggerMenuStatus

Extends: `React.ComponentProps<typeof BaseAutocomplete.Status>`

Inherits standard Base UI / HTML element props.

### TriggerMenuGroup

Extends: `React.ComponentProps<typeof AutocompleteGroup>`

Inherits standard Base UI / HTML element props.

### TriggerMenuLabel

Extends: `React.ComponentProps<typeof AutocompleteLabel>`

Inherits standard Base UI / HTML element props.

### TriggerMenuSeparator

Extends: `React.ComponentProps<typeof AutocompleteSeparator>`

Inherits standard Base UI / HTML element props.

### TriggerMenuCollection

Extends: `React.ComponentProps<typeof AutocompleteCollection>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `TriggerMenuTrigger`

| Property | Type | Required |
| --- | --- | --- |
| `char` | `string` | Yes |
| `items` | `readonly Item[] \| readonly { items: readonly Item[] }[]` | Yes |
| `position` | `'word' \| 'line'` | No |

#### `TriggerMenuQuery`

| Property | Type | Required |
| --- | --- | --- |
| `trigger` | `string` | Yes |
| `query` | `string` | Yes |

#### `TriggerMatch`

| Property | Type | Required |
| --- | --- | --- |
| `start` | `number` | Yes |

#### `TriggerMenuContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `open` | `boolean` | Yes |
| `inputRef` | `React.RefObject<HTMLTextAreaElement \| null>` | Yes |
| `pressedItemRef` | `React.RefObject<unknown>` | Yes |
| `anchor` | `AutocompleteContentProps['anchor']` | Yes |
| `onCaretMove` | `() => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present while the suggestions are open |
| `data-highlighted` | Present on the highlighted suggestion |
| `data-disabled` | Present on disabled suggestions or a disabled input |

### CSS Variables

- `--glaze-shadow-overlay`

## Source Code

```tsx
import * as React from 'react'
import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete'
import { cn } from 'cn'
import {
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
  type AutocompleteContentProps,
} from '@/components/ui/autocomplete'
import { Textarea } from '@/components/ui/textarea'

export type TriggerMenuChangeEventDetails = BaseAutocomplete.Root.ChangeEventDetails

export interface TriggerMenuTrigger<Item> {
  /** Character that opens the menu, such as `@` */
  char: string
  /** Suggestions, or groups shaped `{ value, items }`. With `{ value, label }` items, `label` is matched and inserted */
  items: readonly Item[] | readonly { items: readonly Item[] }[]
  /** Where the character counts: at the start of a `word`, or only at the start of a `line` */
  position?: 'word' | 'line'
}

export interface TriggerMenuQuery {
  /** Character that opened the menu */
  trigger: string
  /** Text typed after it */
  query: string
}

export interface TriggerMenuProps<Item> {
  /** Characters to watch for, each with its own suggestions */
  triggers: readonly TriggerMenuTrigger<Item>[]
  /** Text of the input */
  value?: string
  /** Initial text when uncontrolled */
  defaultValue?: string
  /** Called when the text changes, by typing or by a pick */
  onValueChange?: (value: string, eventDetails: TriggerMenuChangeEventDetails) => void
  /** Called when the menu opens or closes */
  onOpenChange?: (open: boolean) => void
  /** Called with the text after the trigger, and `null` when the menu closes; use it to load suggestions */
  onQueryChange?: (query: TriggerMenuQuery | null) => void
  /** Called after a suggestion is picked, such as to run a command */
  onItemSelect?: (item: Item, trigger: string) => void
  /** Text used to match and insert an item; not needed for strings or `{ value, label }` items */
  itemToStringValue?: (item: Item) => string
  /** Text that replaces the trigger and the query; the trigger, the item text and a space by default */
  itemToInsertText?: (item: Item, trigger: string) => string
  /** Custom match; `null` shows every item, for suggestions filtered on the server */
  filter?: ((item: Item, query: string) => boolean) | null
  /** Identifies the input when a form is submitted */
  name?: string
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  children?: React.ReactNode
}

interface TriggerMatch extends TriggerMenuQuery {
  /** Index of the trigger character in the text */
  start: number
}

interface TriggerMenuContextValue {
  open: boolean
  inputRef: React.RefObject<HTMLTextAreaElement | null>
  pressedItemRef: React.RefObject<unknown>
  anchor: AutocompleteContentProps['anchor']
  onCaretMove: () => void
}

const TriggerMenuContext = React.createContext<TriggerMenuContextValue | null>(null)

function useTriggerMenuContext() {
  const context = React.useContext(TriggerMenuContext)
  if (!context) throw new Error('TriggerMenu parts must be used inside <TriggerMenu>.')
  return context
}

// Not after a Latin letter, digit or symbol, so `a@b.com` and `https://` stay plain text.
// Chinese and Japanese put no space before a mention, so any other script counts as a word start.
const WORD_START = /^$|[\s([{"'<]$|[^\x00-\x7f]$/

/** The trigger the caret is in, if any. */
function findMatch(
  text: string,
  caret: number,
  triggers: readonly TriggerMenuTrigger<unknown>[],
): TriggerMatch | null {
  const before = text.slice(0, caret)
  let match: TriggerMatch | null = null
  for (const { char, position = 'word' } of triggers) {
    const start = before.lastIndexOf(char)
    if (start < 0 || (match && start < match.start)) continue
    const query = before.slice(start + char.length)
    if (/\s/.test(query)) continue
    const lead = before.slice(0, start)
    const line = lead.slice(lead.lastIndexOf('\n') + 1)
    if (position === 'line' ? line.trim() !== '' : !WORD_START.test(line)) continue
    match = { trigger: char, query, start }
  }
  return match
}

const MIRRORED_STYLES = [
  'direction',
  'boxSizing',
  'borderTopWidth',
  'borderRightWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderStyle',
  'paddingTop',
  'paddingRight',
  'paddingBottom',
  'paddingLeft',
  'fontStyle',
  'fontVariant',
  'fontWeight',
  'fontStretch',
  'fontSize',
  'fontFamily',
  'lineHeight',
  'letterSpacing',
  'wordSpacing',
  'tabSize',
  'textAlign',
  'textIndent',
  'textTransform',
] as const

/** A textarea does not expose character positions, so lay the same text out in a hidden copy. */
function getCharacterRect(input: HTMLTextAreaElement | HTMLInputElement, index: number) {
  const computed = getComputedStyle(input)
  const isSingleLine = input.tagName === 'INPUT'
  const mirror = document.createElement('div')
  for (const property of MIRRORED_STYLES) mirror.style[property] = computed[property]
  Object.assign(mirror.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    visibility: 'hidden',
    // Leaves out the scrollbar, which also narrows the lines of the textarea
    width: `${input.clientWidth + parseFloat(computed.borderLeftWidth) + parseFloat(computed.borderRightWidth)}px`,
    boxSizing: 'border-box',
    whiteSpace: isSingleLine ? 'pre' : 'pre-wrap',
    overflowWrap: isSingleLine ? 'normal' : 'break-word',
  })
  mirror.textContent = input.value.slice(0, index)
  const marker = document.createElement('span')
  // The rest of the word decides where the line wraps
  marker.textContent = input.value.slice(index) || '.'
  mirror.append(marker)
  document.body.append(mirror)
  const left = marker.offsetLeft - input.scrollLeft
  const top = marker.offsetTop - input.scrollTop
  const height = parseFloat(computed.lineHeight) || parseFloat(computed.fontSize) * 1.4
  mirror.remove()

  const rect = input.getBoundingClientRect()
  return isSingleLine
    ? new DOMRect(rect.left + left, rect.top, 0, rect.height)
    : new DOMRect(rect.left + left, rect.top + top, 0, height)
}

/** Replaces a range the way typing does, which keeps undo working and fires a normal input event. */
function replaceText(input: HTMLTextAreaElement, start: number, end: number, text: string) {
  input.focus()
  input.setSelectionRange(start, end)
  const isReplaced = text
    ? document.execCommand('insertText', false, text)
    : document.execCommand('delete')
  if (isReplaced) return
  input.setRangeText(text, start, end, 'end')
  input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }))
}

/**
 * Suggestions that open while typing after a character such as `@` or `/`, next to the text.
 * Renders no DOM. Built on Base UI Autocomplete, so focus stays in the input.
 */
export function TriggerMenu<Item>({
  triggers,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  onOpenChange,
  onQueryChange,
  onItemSelect,
  itemToStringValue,
  itemToInsertText,
  filter,
  children,
  ...props
}: TriggerMenuProps<Item>) {
  const inputRef = React.useRef<HTMLTextAreaElement | null>(null)
  const pressedItemRef = React.useRef<unknown>(undefined)
  const highlightedItemRef = React.useRef<Item | undefined>(undefined)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const value = valueProp ?? uncontrolledValue

  // Kept after closing, so the list doesn't change while it fades out
  const [match, setMatch] = React.useState<TriggerMatch | null>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  // Start of a trigger the user closed; it stays closed until they leave it
  const dismissedStartRef = React.useRef<number | null>(null)
  const queryRef = React.useRef<TriggerMatch | null>(null)

  // The text can change from outside, such as when a form is sent
  const isMatchInText =
    match !== null &&
    value.startsWith(match.trigger + match.query, match.start)
  const open = isOpen && isMatchInText && !props.disabled && !props.readOnly

  const { contains } = BaseAutocomplete.useFilter()
  const activeTrigger = triggers.find((trigger) => trigger.char === match?.trigger)
  const query = match?.query ?? ''

  function getItemText(item: Item): string {
    if (itemToStringValue) return itemToStringValue(item)
    if (item !== null && typeof item === 'object') {
      const { label, value: itemValue } = item as { label?: unknown; value?: unknown }
      return String(label ?? itemValue ?? '')
    }
    return String(item)
  }

  function updateMatch(next: TriggerMatch | null) {
    if (next?.start !== dismissedStartRef.current) dismissedStartRef.current = null
    const active = dismissedStartRef.current === null ? next : null
    const previous = queryRef.current
    queryRef.current = active
    if (active) setMatch(active)
    setIsOpen(active !== null)
    if (previous?.trigger !== active?.trigger || previous?.query !== active?.query) {
      onQueryChange?.(active && { trigger: active.trigger, query: active.query })
    }
    if ((previous === null) !== (active === null)) onOpenChange?.(active !== null)
  }

  function close() {
    dismissedStartRef.current = queryRef.current?.start ?? null
    updateMatch(queryRef.current)
  }

  function pickItem(item: Item) {
    const input = inputRef.current
    const active = queryRef.current
    if (!input || !active) return
    const end = active.start + active.trigger.length + active.query.length
    const text =
      itemToInsertText?.(item, active.trigger) ?? `${active.trigger}${getItemText(item)} `
    close()
    replaceText(input, active.start, end, text)
    onItemSelect?.(item, active.trigger)
  }

  const start = match?.start ?? 0
  const anchor = React.useCallback(() => {
    const input = inputRef.current
    if (!input) return null
    return {
      contextElement: input,
      getBoundingClientRect: () => getCharacterRect(input, start),
    }
  }, [start])

  const context: TriggerMenuContextValue = {
    open,
    inputRef,
    pressedItemRef,
    anchor,
    onCaretMove() {
      const input = inputRef.current
      // Moving the caret can leave a trigger but never opens one; only typing does
      if (!input || !queryRef.current) return
      const next =
        input.selectionStart === input.selectionEnd
          ? findMatch(input.value, input.selectionStart, triggers)
          : null
      updateMatch(next?.start === queryRef.current.start ? next : null)
    },
  }

  return (
    <TriggerMenuContext.Provider value={context}>
      <BaseAutocomplete.Root<Item>
        {...props}
        items={(activeTrigger?.items ?? []) as readonly Item[]}
        itemToStringValue={getItemText}
        filter={
          filter === null
            ? null
            : (item) => (filter ? filter(item, query) : contains(item, query, getItemText))
        }
        autoHighlight="always"
        value={value}
        onValueChange={(next, eventDetails) => {
          // Base UI would fill the whole input with the item; only the trigger is replaced here
          if (eventDetails.reason === 'item-press') {
            const item = (pressedItemRef.current ?? highlightedItemRef.current) as Item | undefined
            pressedItemRef.current = undefined
            if (item !== undefined) pickItem(item)
            return
          }
          onValueChange?.(next, eventDetails)
          if (eventDetails.isCanceled) return
          setUncontrolledValue(next)
          updateMatch(findMatch(next, inputRef.current?.selectionStart ?? next.length, triggers))
        }}
        open={open}
        onOpenChange={(nextOpen, eventDetails) => {
          // Base UI asks to open on any typing; the text before the caret decides instead
          if (nextOpen) {
            if (!queryRef.current) eventDetails.cancel()
          } else {
            close()
          }
        }}
        onItemHighlighted={(item) => {
          highlightedItemRef.current = item
        }}
      >
        {children}
      </BaseAutocomplete.Root>
    </TriggerMenuContext.Provider>
  )
}

/** The text field, a Textarea by default. Use another one with `render={<AiPromptInputTextarea />}`. */
export function TriggerMenuInput({
  render = <Textarea />,
  ref,
  onKeyDown,
  onSelect,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Input>) {
  const { open, inputRef, onCaretMove } = useTriggerMenuContext()
  return (
    <BaseAutocomplete.Input
      data-slot="trigger-menu-input"
      render={render}
      ref={(node) => {
        inputRef.current = node as HTMLTextAreaElement | null
        if (typeof ref === 'function') return ref(node)
        if (ref) ref.current = node
      }}
      onSelect={(event) => {
        onSelect?.(event)
        onCaretMove()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        const { key, nativeEvent, currentTarget } = event
        // Without a menu this is a plain text field, where Escape must not clear the text and
        // Home and End go to the ends of the line. An IME also uses these keys itself.
        if (!open || nativeEvent.isComposing || key === 'Home' || key === 'End') {
          event.preventBaseUIHandler()
          return
        }
        if (key === 'Tab' && !event.shiftKey) {
          const highlighted = currentTarget.getAttribute('aria-activedescendant')
          const item = highlighted && document.getElementById(highlighted)
          if (item) {
            event.preventDefault()
            event.preventBaseUIHandler()
            item.click()
          }
        }
      }}
      {...props}
    />
  )
}

/** Suggestion panel at the trigger character; positioning props (`side`, `align`, ...) go here directly. */
export function TriggerMenuContent({ className, ...props }: AutocompleteContentProps) {
  const { anchor } = useTriggerMenuContext()
  return (
    <AutocompleteContent
      data-slot="trigger-menu-content"
      align="start"
      anchor={anchor}
      className={cn('w-64', className)}
      {...props}
    />
  )
}

export function TriggerMenuList(props: React.ComponentProps<typeof AutocompleteList>) {
  return <AutocompleteList data-slot="trigger-menu-list" {...props} />
}

export function TriggerMenuItem({
  value,
  onClick,
  className,
  ...props
}: React.ComponentProps<typeof AutocompleteItem>) {
  const { pressedItemRef } = useTriggerMenuContext()
  return (
    <AutocompleteItem
      data-slot="trigger-menu-item"
      value={value}
      onClick={(event) => {
        onClick?.(event)
        pressedItemRef.current = value
      }}
      className={cn('flex items-center gap-2 [&>svg]:shrink-0 [&>svg]:opacity-75', className)}
      {...props}
    />
  )
}

/** Message shown when nothing matches. */
export function TriggerMenuEmpty(props: React.ComponentProps<typeof AutocompleteEmpty>) {
  return <AutocompleteEmpty data-slot="trigger-menu-empty" {...props} />
}

/** Message announced to screen readers, such as while suggestions load. */
export function TriggerMenuStatus({
  className,
  ...props
}: React.ComponentProps<typeof BaseAutocomplete.Status>) {
  return (
    <BaseAutocomplete.Status
      data-slot="trigger-menu-status"
      className={cn('px-3 py-2 text-sm text-glaze-n600 empty:hidden', className)}
      {...props}
    />
  )
}

export function TriggerMenuGroup(props: React.ComponentProps<typeof AutocompleteGroup>) {
  return <AutocompleteGroup data-slot="trigger-menu-group" {...props} />
}

export function TriggerMenuLabel(props: React.ComponentProps<typeof AutocompleteLabel>) {
  return <AutocompleteLabel data-slot="trigger-menu-label" {...props} />
}

export function TriggerMenuSeparator(props: React.ComponentProps<typeof AutocompleteSeparator>) {
  return <AutocompleteSeparator data-slot="trigger-menu-separator" {...props} />
}

/** Renders the items of a group. */
export function TriggerMenuCollection(props: React.ComponentProps<typeof AutocompleteCollection>) {
  return <AutocompleteCollection {...props} />
}
```
