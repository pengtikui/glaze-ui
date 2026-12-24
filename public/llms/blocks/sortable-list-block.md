# SortableListBlock

> Sortable Priority List — Drag-to-prioritize backlog list with automatic capacity cutoff line.

- Drag-handle reordering with live rank updates
- Capacity utilization with committed vs. stretch cutoff line
- Sort by impact, reset, and save actions

- Install: `npx shadcn@latest add @glaze/sortable-list-block`
- Import: `import { SortableListBlock } from '@/components/blocks/sortable-list-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/sortable-list-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sortable-list-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SortableListBlock } from '@/components/blocks/sortable-list-block'

export function Example() {
  return <SortableListBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { SortableListBlock, type PriorityItem } from '@/components/blocks/sortable-list-block'

export function Example({ initialItems }: { initialItems: PriorityItem[] }) {
  const [items, setItems] = React.useState(initialItems)
  return (
    <SortableListBlock
      items={items}
      onItemsChange={setItems}
    />
  )
}
```

## Props

### SortableListBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Quarterly roadmap'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `items?` | `PriorityItem[]` | — | Items in priority order; pass it together with onItemsChange to control the list |
| `defaultItems?` | `PriorityItem[]` | `DEFAULT_ITEMS` | Items the block starts with when it manages the list itself |
| `onItemsChange?` | `(items: PriorityItem[], eventDetails: SortableListBlockChangeEventDetails) => void` | — | Called with the next list when items are dragged, sorted by impact or reset |
| `capacity?` | `number` | `48` | Total available capacity (person-days); items beyond it are marked as backlog |
| `onSave?` | `(orderedIds: string[]) => void` | — | Called on save with the sorted item IDs |

### Types

**`PriorityItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique item ID |
| `title` | `string` | Yes | Item title |
| `team` | `string` | Yes | Owning team name |
| `teamHue` | `Hue` | Yes | Team tag hue |
| `effort` | `number` | Yes | Estimated effort (person-days), deducted from total capacity in order |
| `impact` | `number` | Yes | Business impact score (1–10), used for quick sorting |

- `SortableListBlockChangeEventDetails` = `ChangeEventDetails<'item-press'> \| SortableListChangeEventDetails` — `item-press` from the sort and reset buttons; the rest comes from moving a row

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [sortable-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sortable-list.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
