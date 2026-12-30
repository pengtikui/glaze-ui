# SortableList

> Reorder a list by dragging, choosing a position or using the keyboard.

- Install: `npx shadcn@latest add @glaze/sortable-list`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import from: `@/components/ui/sortable-list`
- Exports: `SortableList`, `SortableListItem`, `SortableListHandle`
- npm dependencies: `@base-ui/react`, `@dnd-kit/dom`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/menu`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sortable-list.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sortable-list-demo.json

## Usage

```tsx
import * as React from 'react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'

const STOPS = [
  { id: 'museum', name: 'City museum', time: '2 h' },
  { id: 'lunch', name: 'Lunch in the old town', time: '1 h' },
  { id: 'lake', name: 'Bike ride by the lake', time: '1.5 h' },
  { id: 'tower', name: 'Yellow Crane Tower', time: '1 h' },
]

export function Example() {
  const [stops, setStops] = React.useState(STOPS)

  return (
    <SortableList
      items={stops}
      onItemsChange={setStops}
      itemToStringLabel={(stop) => stop.name}
      className="w-full max-w-sm"
    >
      {stops.map((stop) => (
        <SortableListItem key={stop.id} value={stop.id}>
          <SortableListHandle />
          <span className="flex-1 font-medium">{stop.name}</span>
          <span className="text-xs text-glaze-n500">{stop.time}</span>
        </SortableListItem>
      ))}
    </SortableList>
  )
}
```

## Examples

### Drag the whole row

Without a SortableListHandle, the whole row can be dragged.

```tsx
import * as React from 'react'
import { SortableList, SortableListItem } from '@/components/ui/sortable-list'

export function Example() {
  const [columns, setColumns] = React.useState(['Name', 'Department', 'Start date', 'Email'])

  return (
    <SortableList items={columns} onItemsChange={setColumns} className="w-full max-w-xs gap-1.5">
      {columns.map((column) => (
        <SortableListItem key={column} value={column}>
          {column}
        </SortableListItem>
      ))}
    </SortableList>
  )
}
```

### Rows and grids

orientation lays items out in a row that wraps; use a grid class for fixed columns.

```tsx
import * as React from 'react'
import { SortableList, SortableListItem } from '@/components/ui/sortable-list'
import { SCENES } from '@/lib/scenes'

const PHOTOS = [
  { id: 'sunrise', src: SCENES.dawn, alt: 'Sunrise over mountains' },
  { id: 'lake', src: SCENES.lake, alt: 'Sailboat on a lake' },
  { id: 'forest', src: SCENES.forest, alt: 'Pine forest' },
  { id: 'camp', src: SCENES.night, alt: 'Tent under the stars' },
  { id: 'coast', src: SCENES.coast, alt: 'Lighthouse by the sea' },
  { id: 'dunes', src: SCENES.dunes, alt: 'Sand dunes' },
]

export function Example() {
  const [photos, setPhotos] = React.useState(PHOTOS)

  return (
    <SortableList
      orientation="horizontal"
      items={photos}
      onItemsChange={setPhotos}
      itemToStringLabel={(photo) => photo.alt}
      className="grid w-full max-w-md grid-cols-3"
    >
      {photos.map((photo) => (
        <SortableListItem key={photo.id} value={photo.id} className="overflow-hidden p-0">
          <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-4/3 w-full object-cover" />
        </SortableListItem>
      ))}
    </SortableList>
  )
}
```

### Pin an item

```tsx
import * as React from 'react'
import { LockSimpleIcon } from '@phosphor-icons/react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'

const STEPS = [
  { id: 'submit', name: 'Submit request', locked: true },
  { id: 'manager', name: 'Manager approval', locked: false },
  { id: 'finance', name: 'Finance review', locked: false },
  { id: 'legal', name: 'Legal review', locked: false },
]

export function Example() {
  const [steps, setSteps] = React.useState(STEPS)

  return (
    <SortableList
      items={steps}
      onItemsChange={(next, eventDetails) => (next[0].locked ? setSteps(next) : eventDetails.cancel())}
      itemToStringLabel={(step) => step.name}
      className="w-full max-w-sm"
    >
      {steps.map((step) => (
        <SortableListItem key={step.id} value={step.id} disabled={step.locked}>
          {step.locked ? (
            <LockSimpleIcon size={16} className="mx-1 text-glaze-n500" />
          ) : (
            <SortableListHandle />
          )}
          {step.name}
        </SortableListItem>
      ))}
    </SortableList>
  )
}
```

## When to Use & Alternatives

- Changing the order of priorities, steps, photos, or table columns

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md) | Rows are sorted by a column |
| [Listbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/listbox.md) | Items are picked, not reordered |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Pick up or drop the item |
| `← → ↑ ↓` | Move the item |
| `Esc` | Put it back |

## API Reference

### SortableList

Also takes the props of [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul). Narrowed as `Omit<React.ComponentProps<'ul'>, 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | — | Items in their current order |
| `onItemsChange` | `(items: T[], eventDetails: SortableListChangeEventDetails) => void` | — | Called with the new order while an item is moving |
| `onItemsCommitted?` | `(items: T[], eventDetails: SortableListCommitEventDetails) => void` | — | Called once with the final order after an item is dropped somewhere else |
| `itemToStringValue?` | `(item: T) => string` | `readId` | Unique ID of an item; reads `id`, or the item itself when it is text |
| `itemToStringLabel?` | `(item: T) => string` | — | Name read out while an item moves; the ID by default |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | Direction items are laid out in; use `className` for a grid |
| `disabled?` | `boolean` | `false` | Keeps the current order |

### SortableListItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li). Narrowed as `Omit<React.ComponentProps<'li'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | ID of the item, as returned by `itemToStringValue` |
| `disabled?` | `boolean` | `false` | Can't be dragged; others can still move around it |

### SortableListHandle

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

**`SortableListContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | `string[]` | Yes | — |
| `disabled` | `boolean` | Yes | — |
| `grabbedId` | `string \| null` | Yes | Item picked up from the keyboard |
| `getLabel` | `(id: string) => string` | Yes | — |
| `moveTo` | `(id: string, position: number, event: React.MouseEvent) => void` | Yes | — |
| `onHandleKeyDown` | `(event: React.KeyboardEvent<HTMLElement>, id: string) => void` | Yes | — |

**`SortableItemContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `active` | `boolean` | Yes | — |
| `disabled` | `boolean` | Yes | — |
| `handleRef` | `(element: Element \| null) => void` | Yes | — |
| `registerHandle` | `() => () => void` | Yes | Tells the item that a handle takes over dragging and keys |

- `SortableListChangeEventDetails` = `ChangeEventDetails<'drag' \| 'item-press' \| 'keyboard' \| 'escape-key'>` — `escape-key` when Escape puts an item picked up from the keyboard back
- `SortableListCommitEventDetails` = `CommitEventDetails<'drag' \| 'item-press' \| 'keyboard' \| 'focus-out'>` — `focus-out` when focus leaves the list while an item is picked up

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present on the item being moved |
| `data-disabled` | Present on items that cannot be moved |
| `data-orientation` | vertical or horizontal |
