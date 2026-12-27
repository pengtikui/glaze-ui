# Combobox

> Searchable dropdown select supporting single and multiple values.

- Install: `npx shadcn@latest add @glaze/combobox`
- Import from: `@/components/ui/combobox`
- Exports: `Combobox`, `ComboboxInput`, `ComboboxTrigger`, `ComboboxClear`, `ComboboxContent`, `ComboboxList`, `ComboboxEmpty`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxSeparator`, `ComboboxCollection`, `ComboboxValue`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxTagInput`, `useComboboxAnchor`
- Built on: `@base-ui/react/combobox` ([Base UI docs](https://base-ui.com/react/components/combobox.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/input`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/combobox.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/combobox-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

interface Team {
  value: string
  label: string
  meta: string
}

const TEAMS: Team[] = [
  { value: 'frontend', label: 'Frontend', meta: '12 people' },
  { value: 'backend', label: 'Backend', meta: '18 people' },
  { value: 'design', label: 'Design', meta: '5 people' },
]

export function Example() {
  const [team, setTeam] = React.useState<Team | null>(TEAMS[0])
  return (
    <Combobox items={TEAMS} value={team} onValueChange={setTeam}>
      <ComboboxInput placeholder="Select team" />
      <ComboboxContent>
        <ComboboxEmpty>No matching teams</ComboboxEmpty>
        <ComboboxList>
          {(item: Team) => (
            <ComboboxItem key={item.value} value={item}>
              <span className="truncate">{item.label}</span>
              <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

## Examples

### Multiple selection

Pass multiple and swap the input for ComboboxChips; useComboboxAnchor aligns the popup with the full chips container.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'

interface Team {
  value: string
  label: string
}

const TEAMS: Team[] = [
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'qa', label: 'QA' },
]

export function Example() {
  const anchor = useComboboxAnchor()
  const [teams, setTeams] = React.useState<Team[]>([TEAMS[0]])
  return (
    <div className="flex flex-col gap-3">
      <Combobox multiple items={TEAMS} value={teams} onValueChange={setTeams}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: Team[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
                ))}
                <ComboboxChipsInput aria-label="Add teams" placeholder={selected.length === 0 ? 'Add teams' : ''} />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No matching teams</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Button size="sm" variant="ghost" onClick={() => setTeams([])}>
        Clear
      </Button>
    </div>
  )
}
```

### Empty state

```tsx
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

const TEAMS = [{ value: 'frontend', label: 'Frontend' }]

export function Example() {
  return (
    <Combobox items={TEAMS}>
      <ComboboxInput surface="white" placeholder="Search teams" />
      <ComboboxContent>
        <ComboboxEmpty>No matching teams</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof TEAMS)[number]) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Free-form tag input

ComboboxTagInput needs no preset options. Text that fails validate stays in the input; use onReject to show why.

```tsx
import * as React from 'react'
import { ComboboxTagInput } from '@/components/ui/combobox'

export function Example() {
  const [emails, setEmails] = React.useState(['lin@acme.dev', 'ops@acme.dev'])
  const [error, setError] = React.useState('')
  return (
    <div className="flex flex-col gap-2">
      <ComboboxTagInput
        value={emails}
        onValueChange={setEmails}
        validate={(tag) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag)}
        onInput={() => setError('')}
        onReject={(rejections) => {
          const invalid = rejections.filter((r) => r.reason === 'invalid')
          setError(invalid.length > 0 ? `Invalid email addresses: ${invalid.length}` : '')
        }}
        placeholder="Type an email and press Enter, or paste a comma-separated list…"
      />
      <p role="alert" className="m-0 text-sm text-glaze-coral-700 empty:hidden">
        {error}
      </p>
    </div>
  )
}
```

### Grouped items

Render grouped options with ComboboxGroup, ComboboxLabel, ComboboxSeparator, and ComboboxCollection.

```tsx
import * as React from 'react'
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from '@/components/ui/combobox'

const GROUPS = [
  { value: 'Engineering', items: [{ value: 'frontend', label: 'Frontend' }, { value: 'backend', label: 'Backend' }] },
  { value: 'Design and operations', items: [{ value: 'design', label: 'Design' }, { value: 'ops', label: 'Ops' }] },
]

export function Example() {
  return (
    <Combobox items={GROUPS}>
      <ComboboxInput placeholder="Search teams by group" />
      <ComboboxContent>
        <ComboboxEmpty>No matching teams</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof GROUPS)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: (typeof GROUPS)[number]['items'][number]) => (
                    <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Sizes, icon toggles, and tag limits

ComboboxInput supports size="sm", showIcon, showClear, and disabled; ComboboxTagInput supports maxTags and surface="white".

```tsx
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTagInput,
} from '@/components/ui/combobox'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Combobox items={[{ value: 'frontend', label: 'Frontend' }]}>
        <ComboboxInput aria-label="Select team" size="sm" surface="white" showIcon={false} showClear={false} />
        <ComboboxContent>
          <ComboboxList>
            {(item: { value: string; label: string }) => (
              <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <ComboboxTagInput surface="white" defaultValue={['prod', 'edge']} maxTags={4} />
    </div>
  )
}
```

## When to Use & Alternatives

- Finding an option mainly by typing, where the input itself is the entry point and values stay constrained to the list
- Multi-select chip input (ComboboxTagInput)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | Opening a list first, with search only as an aid (SelectFilterProvider) |
| [Autocomplete](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/autocomplete.md) | Free-text entry where suggestions are optional hints |
| [Command](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/command.md) | Global search, page navigation, or command execution |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move the highlight through filtered results |
| `Enter` | Select the highlighted item or toggle it in multiple mode. ComboboxTagInput adds the typed text as a tag |
| `Backspace` | When the input is empty, remove the last chip. In ComboboxTagInput, press once to mark the last tag and again to remove it |
| `Esc` | Close the dropdown list |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Combobox

No props.

### ComboboxInput

Also takes the props of [Base UI Combobox.Input](https://base-ui.com/react/components/combobox.md). Narrowed as `Omit<React.ComponentProps<typeof BaseCombobox.Input>, 'className' \| 'size'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Goes on the input shell |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `showIcon?` | `boolean` | `true` | Search icon on the left |
| `showTrigger?` | `boolean` | `true` | Expand button on the right |
| `showClear?` | `boolean` | `true` | Clear button on the right when there is a value |

### ComboboxTrigger

Also takes the props of [Base UI Combobox.Trigger](https://base-ui.com/react/components/combobox.md).

### ComboboxClear

Also takes the props of [Base UI Combobox.Clear](https://base-ui.com/react/components/combobox.md).

### ComboboxContent

Also takes the props of [Base UI Combobox.Popup](https://base-ui.com/react/components/combobox.md), [Base UI Combobox.Positioner](https://base-ui.com/react/components/combobox.md). Narrowed as `React.ComponentProps<typeof BaseCombobox.Popup>, Pick< React.ComponentProps<typeof BaseCombobox.Positioner>, 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' >`.

### ComboboxList

Also takes the props of [Base UI Combobox.List](https://base-ui.com/react/components/combobox.md).

### ComboboxEmpty

Also takes the props of [Base UI Combobox.Empty](https://base-ui.com/react/components/combobox.md).

### ComboboxItem

Also takes the props of [Base UI Combobox.Item](https://base-ui.com/react/components/combobox.md).

### ComboboxGroup

Also takes the props of [Base UI Combobox.Group](https://base-ui.com/react/components/combobox.md).

### ComboboxLabel

Also takes the props of [Base UI Combobox.GroupLabel](https://base-ui.com/react/components/combobox.md).

### ComboboxSeparator

Also takes the props of [Base UI Combobox.Separator](https://base-ui.com/react/components/combobox.md).

### ComboboxCollection

Also takes the props of [Base UI Combobox.Collection](https://base-ui.com/react/components/combobox.md).

### ComboboxValue

Also takes the props of [Base UI Combobox.Value](https://base-ui.com/react/components/combobox.md).

### ComboboxChips

Also takes the props of [Base UI Combobox.Chips](https://base-ui.com/react/components/combobox.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |

### ComboboxChip

Also takes the props of [Base UI Combobox.Chip](https://base-ui.com/react/components/combobox.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showRemove?` | `boolean` | `true` | Remove button on the right of a chip |

### ComboboxChipsInput

Also takes the props of [Base UI Combobox.Input](https://base-ui.com/react/components/combobox.md).

### ComboboxTagInput

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string[]` | — | Entered chips (controlled) |
| `defaultValue?` | `string[]` | `[]` | Default chips (uncontrolled) |
| `onValueChange?` | `(tags: string[], eventDetails: ComboboxTagInputChangeEventDetails) => void` | — | Chips change callback |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `placeholder?` | `string` | `'Type and press Enter…'` | Input placeholder |
| `delimiters?` | `RegExp` | `/[,，;\n]+/` | Separators that split input on paste or typing; defaults to comma, semicolon and newline |
| `validate?` | `(tag: string) => boolean` | — | Custom validator; items returning false stay in the input, marked invalid |
| `onReject?` | `(rejections: TagRejection[]) => void` | — | Called with the items that were not added, and why |
| `maxTags?` | `number` | — | Max number of chips |
| `allowDuplicates?` | `boolean` | `false` | Allows duplicate values |
| `name?` | `string` | — | Identifies the field when a form is submitted; every chip is a value of its own |
| `disabled?` | `boolean` | `false` | Blocks typing, adding and removing chips |

### useComboboxAnchor

Hook; see the examples above.

### Types

**`TagRejection`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `reason` | `TagRejectReason` | Yes |

- `TagRejectReason` = `'invalid' \| 'duplicate' \| 'max-tags'`
- `ComboboxTagInputChangeEventDetails` = `ChangeEventDetails< 'keyboard' \| 'input-change' \| 'input-paste' \| 'input-blur' \| 'chip-remove-press' >` — `input-change` when a separator is typed

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the options popup is open |
| `data-highlighted` | Present on the highlighted option |
| `data-selected` | Present on a selected option |
| `data-invalid` | Present when ComboboxTagInput holds text that failed validation |

### CSS Variables

- `--transform-origin`
- `--anchor-width`
