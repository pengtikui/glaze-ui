# Autocomplete

> Text input that shows matching suggestions as you type.

- Install: `npx shadcn@latest add @glaze/autocomplete`
- Import from: `@/components/ui/autocomplete`
- Exports: `Autocomplete`, `AutocompleteInput`, `AutocompleteClear`, `AutocompleteContent`, `AutocompleteList`, `AutocompleteEmpty`, `AutocompleteItem`, `AutocompleteGroup`, `AutocompleteLabel`, `AutocompleteSeparator`, `AutocompleteCollection`
- Built on: `@base-ui/react/autocomplete` ([Base UI docs](https://base-ui.com/react/components/autocomplete.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/input`, `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/autocomplete.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/autocomplete-demo.json

## Usage

```tsx
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

const COMMANDS = ['deploy --env=production', 'backup --target=nas-raid', 'restart --service=gateway']

export function Example() {
  return (
    <Autocomplete items={COMMANDS}>
      <AutocompleteInput placeholder="Enter a command" />
      <AutocompleteContent>
        <AutocompleteEmpty>No matching commands</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
```

## Examples

### Email autocomplete

```tsx
import * as React from 'react'
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

const EMAILS = ['ops@example.com', 'security@example.com', 'release@example.com']

export function Example() {
  const [val, setVal] = React.useState('ops@')
  return (
    <Autocomplete items={EMAILS} value={val} onValueChange={setVal}>
      <AutocompleteInput placeholder="Recipient email" showClear />
      <AutocompleteContent>
        <AutocompleteEmpty>No matching emails</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
```

### White surface

```tsx
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

export function Example() {
  return (
    <Autocomplete items={['cn-shanghai-edge', 'ap-singapore-01']}>
      <AutocompleteInput surface="white" placeholder="Search nodes" />
      <AutocompleteContent>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
```

### Grouped suggestions, compact size, and disabled

Group items with AutocompleteGroup, AutocompleteLabel, AutocompleteSeparator, and AutocompleteCollection; supports size="sm", showIcon={false}, and disabled.

```tsx
import * as React from 'react'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
} from '@/components/ui/autocomplete'

const GROUPS = [
  { value: 'Deploy and restart', items: ['deploy --env=production', 'restart --service=gateway'] },
  { value: 'Checks and maintenance', items: ['backup --target=nas-raid', 'inspect --cluster=k3s-edge'] },
]

export function Example() {
  return (
    <Autocomplete items={GROUPS}>
      <AutocompleteInput size="sm" showIcon={false} showClear placeholder="Enter an ops command…" />
      <AutocompleteContent>
        <AutocompleteEmpty>No matching commands</AutocompleteEmpty>
        <AutocompleteList>
          {(group: (typeof GROUPS)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <AutocompleteSeparator />}
              <AutocompleteGroup items={group.items}>
                <AutocompleteLabel>{group.value}</AutocompleteLabel>
                <AutocompleteCollection>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
                  )}
                </AutocompleteCollection>
              </AutocompleteGroup>
            </React.Fragment>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}
```

## When to Use & Alternatives

- Search boxes, email inputs, or custom tags where users can keep any typed text
- Dropdown suggestions assist typing without restricting the final value

| Alternative | When to Choose It Instead |
| --- | --- |
| [Combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md) | Values must come from a predefined set, disallowing arbitrary text |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | Few options where keyboard filtering is unnecessary |
| [TriggerMenu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/trigger-menu.md) | Suggestions only for the part typed after @ or / inside longer text |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | Move the highlight through suggestions |
| `Enter` | Fill the input with the highlighted suggestion |
| `Esc` | Dismiss the suggestion list |

## API Reference

### Autocomplete

No props.

### AutocompleteInput

Also takes the props of [Base UI Autocomplete.Input](https://base-ui.com/react/components/autocomplete.md). Narrowed as `Omit<React.ComponentProps<typeof BaseAutocomplete.Input>, 'className' \| 'size'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Goes on the input shell |
| `surface?` | `InputSurface` | `'soft'` | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | `'md'` | Height: sm 32px, md 40px |
| `showIcon?` | `boolean` | `true` | Search icon on the left |
| `showClear?` | `boolean` | `false` | Clear button on the right when there is input |

### AutocompleteClear

Also takes the props of [Base UI Autocomplete.Clear](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteContent

Also takes the props of [Base UI Autocomplete.Popup](https://base-ui.com/react/components/autocomplete.md), [Base UI Autocomplete.Positioner](https://base-ui.com/react/components/autocomplete.md). Narrowed as `React.ComponentProps<typeof BaseAutocomplete.Popup>, Pick< React.ComponentProps<typeof BaseAutocomplete.Positioner>, 'side' \| 'sideOffset' \| 'align' \| 'alignOffset' \| 'anchor' >`.

### AutocompleteList

Also takes the props of [Base UI Autocomplete.List](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteEmpty

Also takes the props of [Base UI Autocomplete.Empty](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteItem

Also takes the props of [Base UI Autocomplete.Item](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteGroup

Also takes the props of [Base UI Autocomplete.Group](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteLabel

Also takes the props of [Base UI Autocomplete.GroupLabel](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteSeparator

Also takes the props of [Base UI Autocomplete.Separator](https://base-ui.com/react/components/autocomplete.md).

### AutocompleteCollection

Also takes the props of [Base UI Autocomplete.Collection](https://base-ui.com/react/components/autocomplete.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-popup-open` | Present when the suggestion list is open |
| `data-highlighted` | Present on the highlighted suggestion |

### CSS Variables

- `--transform-origin`
- `--anchor-width`
