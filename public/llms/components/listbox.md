# Listbox

> Always-visible option list for single or multiple selection.

- Install: `npx shadcn@latest add @glaze/listbox`
- Import from: `@/components/ui/listbox`
- Exports: `Listbox`, `ListboxLabel`, `ListboxList`, `ListboxItem`, `ListboxGroup`, `ListboxGroupLabel`
- Built on: `@base-ui/react/listbox` ([Base UI docs](https://base-ui.com/react/components/listbox.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/listbox.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/listbox-demo.json

## Usage

```tsx
import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ROOMS = [
  { value: '301', label: 'Room 301', description: '8 seats · Display' },
  { value: '302', label: 'Room 302', description: '4 seats · Whiteboard' },
  { value: '501', label: 'Room 501', description: '20 seats · Video' },
  { value: '502', label: 'Room 502', description: 'Under repair', disabled: true },
]

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="301">
        <ListboxLabel>Meeting room</ListboxLabel>
        <ListboxList>
          {ROOMS.map((room) => (
            <ListboxItem
              key={room.value}
              value={room.value}
              description={room.description}
              disabled={room.disabled}
            >
              {room.label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}
```

## Examples

### Multiple selection

Shift-click selects a range.

```tsx
import * as React from 'react'
import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ISSUE_LABELS = ['Bug', 'Design', 'Docs', 'Feature', 'Performance', 'Security', 'Tests']

export function Example() {
  const [labels, setLabels] = React.useState(['Bug', 'Performance'])
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox multiple value={labels} onValueChange={setLabels}>
        <div className="flex items-center justify-between">
          <ListboxLabel>Labels</ListboxLabel>
          <span className="text-xs text-glaze-n600">{labels.length} selected</span>
        </div>
        <ListboxList className="max-h-56">
          {ISSUE_LABELS.map((label) => (
            <ListboxItem key={label} value={label}>
              {label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}
```

### File-list selection

With multiple="opt-in", a click selects one item; hold ⌘ or Ctrl to select more.

```tsx
import * as React from 'react'
import { Listbox, ListboxItem, ListboxList } from '@/components/ui/listbox'

const FILES = ['Final contract.pdf', 'Quote.xlsx', 'Product photos.zip', 'Meeting notes.docx', 'Invoice.pdf']

export function Example() {
  const [files, setFiles] = React.useState(['Final contract.pdf'])
  return (
    <div className="w-full max-w-xs">
      <Listbox multiple="opt-in" activateOnFocus value={files} onValueChange={setFiles}>
        <ListboxList aria-label="Files">
          {FILES.map((file) => (
            <ListboxItem key={file} value={file}>
              {file}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}
```

### Grouped

```tsx
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ASSIGNEES = [
  {
    team: 'Engineering',
    members: [
      { id: 'chen', name: 'Alex Chen' },
      { id: 'zhou', name: 'Sam Zhou' },
    ],
  },
  {
    team: 'Design',
    members: [
      { id: 'lin', name: 'Robin Lin' },
      { id: 'xu', name: 'Casey Xu' },
    ],
  },
]

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="zhou">
        <ListboxLabel>Assignee</ListboxLabel>
        <ListboxList>
          {ASSIGNEES.map((group) => (
            <ListboxGroup key={group.team}>
              <ListboxGroupLabel>{group.team}</ListboxGroupLabel>
              {group.members.map((member) => (
                <ListboxItem key={member.id} value={member.id}>
                  {member.name}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}
```

### Horizontal and disabled

```tsx
import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const TIME_SLOTS = ['09:00', '10:30', '14:00', '15:30']

export function Example() {
  return (
    <div className="flex flex-col gap-2">
      <Listbox orientation="horizontal" defaultValue="10:30">
        <ListboxLabel>Time slot</ListboxLabel>
        <ListboxList>
          {TIME_SLOTS.map((time) => (
            <ListboxItem key={time} value={time} disabled={time === '14:00'}>
              {time}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}
```

## When to Use & Alternatives

- Options that stay visible in a card, sidebar, or settings page and are picked with one click
- Range selection, modifier-key multi-select, or arrow-key switching like a file list

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | Values submitted with a form, or lists that should collapse to save space |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | 2–6 mutually exclusive options in a form |
| [CheckboxGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox-group.md) | Options in a form that can be checked together |
| [Menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md) | Items that run an action instead of selecting a value |
| [SortableList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sortable-list.md) | Changing the order of the items |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move focus. Use ← / → in a horizontal list |
| `Home / End` | Jump to the first or last option |
| `Space / Enter` | Select the focused option, or toggle it in multiple mode |
| `Shift + ↑ / Shift + ↓` | Grow or shrink the selected range in multiple mode |
| `A–Z` | Jump to the option starting with the typed text |

## API Reference

### Listbox

No props.

### ListboxLabel

Also takes the props of [Base UI ListboxPreview.Label](https://base-ui.com/react/components/listbox.md).

### ListboxList

Also takes the props of [Base UI ListboxPreview.List](https://base-ui.com/react/components/listbox.md). Narrowed as `Omit<React.ComponentProps<typeof BaseListbox.List>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Classes of the list |

### ListboxItem

Also takes the props of [Base UI ListboxPreview.Item](https://base-ui.com/react/components/listbox.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `description?` | `React.ReactNode` | — | Extra line of info below the option label |

### ListboxGroup

Also takes the props of [Base UI ListboxPreview.Group](https://base-ui.com/react/components/listbox.md).

### ListboxGroupLabel

Also takes the props of [Base UI ListboxPreview.GroupLabel](https://base-ui.com/react/components/listbox.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-selected` | Present on a selected option |
| `data-highlighted` | Present on the focused option |
| `data-disabled` | Present when the option or the whole list is disabled |
| `data-orientation` | List orientation (vertical | horizontal) |
