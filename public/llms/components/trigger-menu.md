# TriggerMenu

> Suggestions at the caret, opened by typing a character such as @ or /.

- Install: `npx shadcn@latest add @glaze/trigger-menu`
- Import from: `@/components/ui/trigger-menu`
- Exports: `TriggerMenu`, `TriggerMenuInput`, `TriggerMenuContent`, `TriggerMenuList`, `TriggerMenuItem`, `TriggerMenuEmpty`, `TriggerMenuStatus`, `TriggerMenuGroup`, `TriggerMenuLabel`, `TriggerMenuSeparator`, `TriggerMenuCollection`
- Built on: `@base-ui/react/autocomplete` ([Base UI docs](https://base-ui.com/react/components/autocomplete.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/autocomplete`, `@glaze/controllable`, `@glaze/style`, `@glaze/textarea`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/trigger-menu.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/trigger-menu-demo.json

## Usage

```tsx
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const MEMBERS = [
  { value: 'lin', label: 'Lena', role: 'Product' },
  { value: 'chen', label: 'Joe', role: 'Design' },
  { value: 'zhou', label: 'Sam Zhou', role: 'Backend' },
  { value: 'xu', label: 'Ryan', role: 'QA' },
]

const ISSUES = [
  { value: '1042', label: '1042', role: 'Report export times out' },
  { value: '1038', label: '1038', role: 'Wrong refund amount' },
  { value: '1025', label: '1025', role: 'Duplicate search results' },
]

export function Example() {
  return (
    <TriggerMenu
      triggers={[
        { char: '@', items: MEMBERS },
        { char: '#', items: ISSUES },
      ]}
    >
      <TriggerMenuInput aria-label="Comment" placeholder="Type @ to mention someone, # to link a ticket" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>No matching results</TriggerMenuEmpty>
        <TriggerMenuList>
          {(item: (typeof MEMBERS)[number]) => (
            <TriggerMenuItem key={item.value} value={item}>
              <span className="font-medium">{item.label}</span>
              <span className="ml-auto truncate text-glaze-n600">{item.role}</span>
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}
```

## Examples

### Pick a command

position: "line" only counts at the start of a line. Return an empty string from itemToInsertText to leave no text.

```tsx
import * as React from 'react'
import { ListBulletsIcon, TranslateIcon, TrashIcon } from '@phosphor-icons/react'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const COMMANDS = [
  { value: 'summary', label: 'Summarize', icon: <ListBulletsIcon size={16} /> },
  { value: 'translate', label: 'Translate', icon: <TranslateIcon size={16} /> },
  { value: 'clear', label: 'Clear chat', icon: <TrashIcon size={16} /> },
]

export function Example() {
  const [text, setText] = React.useState('')
  const [command, setCommand] = React.useState<string | null>(null)

  return (
    <AiPromptInput
      surface="soft"
      className="max-w-md"
      onSubmit={() => {
        setText('')
        setCommand(null)
      }}
    >
      <TriggerMenu
        triggers={[{ char: '/', items: COMMANDS, position: 'line' }]}
        value={text}
        onValueChange={setText}
        itemToInsertText={() => ''}
        onItemSelect={(item) => setCommand(item.label)}
      >
        <TriggerMenuInput
          aria-label="Message"
          placeholder="Type / to pick a command"
          render={<AiPromptInputTextarea />}
        />
        <TriggerMenuContent>
          <TriggerMenuEmpty>No such command</TriggerMenuEmpty>
          <TriggerMenuList>
            {(item: (typeof COMMANDS)[number]) => (
              <TriggerMenuItem key={item.value} value={item}>
                {item.icon}
                {item.label}
              </TriggerMenuItem>
            )}
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          {command && <HueTag size="sm">{command}</HueTag>}
        </AiPromptInputTools>
        <AiPromptInputSubmit disabled={!text.trim() && !command} />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}
```

### Grouped

```tsx
import {
  TriggerMenu,
  TriggerMenuCollection,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuLabel,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const TEAMS = [
  { value: 'Design', items: ['Joe', 'Sue'] },
  { value: 'Engineering', items: ['Sam Zhou', 'Ryan', 'Henry'] },
]

export function Example() {
  return (
    <TriggerMenu triggers={[{ char: '@', items: TEAMS }]}>
      <TriggerMenuInput aria-label="Note" placeholder="Type @ to pick a member" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>No matching members</TriggerMenuEmpty>
        <TriggerMenuList>
          {(team: (typeof TEAMS)[number]) => (
            <TriggerMenuGroup key={team.value} items={team.items}>
              <TriggerMenuLabel>{team.value}</TriggerMenuLabel>
              <TriggerMenuCollection>
                {(name: string) => (
                  <TriggerMenuItem key={name} value={name}>
                    {name}
                  </TriggerMenuItem>
                )}
              </TriggerMenuCollection>
            </TriggerMenuGroup>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}
```

### Search on the server

onQueryChange gives the text after the trigger. filter={null} turns off local matching.

```tsx
import * as React from 'react'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/ui/trigger-menu'

const CUSTOMERS = ['Greenfield Market', 'Hillside Books', 'South Wind Coffee', 'South Lane Noodles', 'North Shore Flowers']

/** Stands in for a request to the server. */
function searchCustomers(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    const matches = CUSTOMERS.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
    setTimeout(() => resolve(matches), 500)
  })
}

export function Example() {
  const [query, setQuery] = React.useState<string | null>(null)
  const [items, setItems] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (query === null) return
    let isCurrent = true
    setIsLoading(true)
    searchCustomers(query).then((result) => {
      if (!isCurrent) return
      setItems(result)
      setIsLoading(false)
    })
    return () => {
      isCurrent = false
    }
  }, [query])

  return (
    <TriggerMenu
      triggers={[{ char: '@', items: isLoading ? [] : items }]}
      filter={null}
      onQueryChange={(next) => setQuery(next && next.query)}
    >
      <TriggerMenuInput aria-label="Follow-up notes" placeholder="Type @ to find a customer" />
      <TriggerMenuContent>
        <TriggerMenuStatus>{isLoading && 'Searching…'}</TriggerMenuStatus>
        <TriggerMenuEmpty>{!isLoading && 'No such customer'}</TriggerMenuEmpty>
        <TriggerMenuList>
          {(name: string) => (
            <TriggerMenuItem key={name} value={name}>
              {name}
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}
```

## When to Use & Alternatives

- Comments and chat where @ mentions people, # links an item, or / picks a command
- One input with several trigger characters, each with its own suggestions

| Alternative | When to Choose It Instead |
| --- | --- |
| [Autocomplete](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md) | Suggestions for the whole input instead of a part of its text |
| [Command](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/command.md) | Global search, page navigation, or running commands |
| [Menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md) | A list of actions opened from a button |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move the highlight while focus stays in the input |
| `Enter / Tab` | Replace the trigger and the text after it with the highlighted suggestion |
| `Esc` | Close the suggestions and keep the typed text |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### TriggerMenu

Also takes the props of `TriggerMenu` (this page).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `triggers` | `readonly TriggerMenuTrigger<Item>[]` | — | Characters to watch for, each with its own suggestions |
| `value?` | `string` | — | Text of the input |
| `defaultValue?` | `string` | `''` | Initial text when uncontrolled |
| `onValueChange?` | `(value: string, eventDetails: TriggerMenuChangeEventDetails) => void` | — | Called when the text changes, by typing or by a pick |
| `onOpenChange?` | `(open: boolean, eventDetails: TriggerMenuChangeEventDetails) => void` | — | Called when the menu opens or closes; a close cannot be canceled once the caret has left the trigger |
| `onQueryChange?` | `(query: TriggerMenuQuery \| null) => void` | — | Called with the text after the trigger, and `null` when the menu closes; use it to load suggestions |
| `onItemSelect?` | `(item: Item, trigger: string) => void` | — | Called after a suggestion is picked, such as to run a command |
| `itemToStringValue?` | `(item: Item) => string` | — | Text used to match and insert an item; not needed for strings or `{ value, label }` items |
| `itemToInsertText?` | `(item: Item, trigger: string) => string` | — | Text that replaces the trigger and the query; the trigger, the item text and a space by default |
| `filter?` | `((item: Item, query: string) => boolean) \| null` | — | Custom match; `null` shows every item, for suggestions filtered on the server |
| `name?` | `string` | — | Identifies the input when a form is submitted |
| `disabled?` | `boolean` | — | Disables the menu and its input |
| `readOnly?` | `boolean` | — | Keeps the text from being edited and the menu closed |
| `required?` | `boolean` | — | Requires text before a form can be submitted |
| `children?` | `React.ReactNode` | — | TriggerMenuInput and TriggerMenuContent |

### TriggerMenuInput

Also takes the props of [Base UI Autocomplete.Input](https://base-ui.com/react/components/autocomplete.md).

### TriggerMenuContent

No props.

### TriggerMenuList

Also takes the props of [AutocompleteList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### TriggerMenuItem

Also takes the props of [AutocompleteItem](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### TriggerMenuEmpty

Also takes the props of [AutocompleteEmpty](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### TriggerMenuStatus

Also takes the props of [Base UI Autocomplete.Status](https://base-ui.com/react/components/autocomplete.md).

### TriggerMenuGroup

Also takes the props of [AutocompleteGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### TriggerMenuLabel

Also takes the props of [AutocompleteLabel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### TriggerMenuSeparator

Also takes the props of [AutocompleteSeparator](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### TriggerMenuCollection

Also takes the props of [AutocompleteCollection](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md).

### Types

**`TriggerMenuTrigger`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `char` | `string` | Yes | Character that opens the menu, such as `@` |
| `items` | `readonly Item[] \| readonly { items: readonly Item[] }[]` | Yes | Suggestions, or groups shaped `{ value, items }`. With `{ value, label }` items, `label` is matched and inserted |
| `position` | `'word' \| 'line'` | No | Where the character counts: at the start of a `word`, or only at the start of a `line` |

**`TriggerMenuQuery`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `trigger` | `string` | Yes | Character that opened the menu |
| `query` | `string` | Yes | Text typed after it |

**`TriggerMatch`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `start` | `number` | Yes | Index of the trigger character in the text |

**`TriggerMenuContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `open` | `boolean` | Yes |
| `inputRef` | `React.RefObject<HTMLTextAreaElement \| null>` | Yes |
| `pressedItemRef` | `React.RefObject<unknown>` | Yes |
| `anchor` | `AutocompleteContentProps['anchor']` | Yes |
| `onCaretMove` | `(event: React.SyntheticEvent) => void` | Yes |

- `TriggerMenuChangeEventDetails` = `BaseAutocomplete.Root.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present while the suggestions are open |
| `data-highlighted` | Present on the highlighted suggestion |
| `data-disabled` | Present on disabled suggestions or a disabled input |

### CSS Variables

- `--glaze-shadow-overlay`
