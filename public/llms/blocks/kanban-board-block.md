# KanbanBoardBlock

> Drag-and-Drop Kanban Board — Drag-and-drop multi-column task board.

- Cross-column card dragging and whole-lane reordering
- WIP limit warnings and story point totals
- Keyboard-accessible drag with cancel and rollback

- Install: `npx shadcn@latest add @glaze/kanban-board-block`
- Import: `import { KanbanBoardBlock } from '@/components/blocks/kanban-board-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/kanban-board-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/kanban-board-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { KanbanBoardBlock } from '@/components/blocks/kanban-board-block'

export function Example() {
  return <KanbanBoardBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { KanbanBoardBlock } from '@/components/blocks/kanban-board-block'

type Props = React.ComponentProps<typeof KanbanBoardBlock>

export function Example({ initialColumnOrder }: { initialColumnOrder: NonNullable<Props['columnOrder']> }) {
  const [columnOrder, setColumnOrder] = React.useState(initialColumnOrder)
  return (
    <KanbanBoardBlock
      columnOrder={columnOrder}
      onColumnOrderChange={setColumnOrder}
    />
  )
}
```

## Props

### KanbanBoardBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Sprint board'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `columns?` | `KanbanColumn[]` | `DEFAULT_COLUMNS` | Board column definitions |
| `columnOrder?` | `string[]` | — | Column IDs in display order; pass it together with onColumnOrderChange to control the order |
| `defaultColumnOrder?` | `string[]` | `[]` | Column order the board starts with; columns left out follow in the order of columns |
| `onColumnOrderChange?` | `(columnOrder: string[], eventDetails: KanbanBoardBlockChangeEventDetails) => void` | — | Called with the next column IDs when a column is dropped in a new place |
| `tasks?` | `KanbanBoardState` | — | Task lists by column ID; pass it together with onTasksChange to control the board |
| `defaultTasks?` | `KanbanBoardState` | `DEFAULT_TASKS` | Task lists the board starts with when it manages them itself |
| `itemName?` | `string` | `'task'` | What a card is called in the create button, column buttons and placeholders |
| `pointsUnit?` | `string` | `'pt'` | Unit after the column totals |
| `onTasksChange?` | `(tasks: KanbanBoardState, eventDetails: KanbanBoardBlockChangeEventDetails) => void` | — | Called with the next task lists after a task is dropped or quick-created |
| `onTaskOpen?` | `(task: KanbanTask, columnId: string) => void` | — | Called when a task card or its open button is clicked |

### Types

**`KanbanTask`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Task ID |
| `title` | `string` | Yes | Task title |
| `tag` | `string` | Yes | Category tag text |
| `tagHue` | `Hue` | Yes | Category tag hue |
| `priority` | `KanbanPriority` | Yes | Priority |
| `assignee` | `string` | Yes | Assignee avatar initials |
| `assigneeHue` | `Hue` | Yes | Assignee avatar hue |
| `due` | `string` | Yes | Due date |
| `comments` | `number` | Yes | Comment count |
| `points` | `number` | Yes | Story points, summed in the column header |

**`KanbanColumn`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique column ID |
| `title` | `string` | Yes | Column title |
| `hue` | `Hue` | Yes | Column tag hue |
| `limit` | `number` | No | WIP limit; exceeding it shows a warning |

- `KanbanPriority` = `'high' \| 'medium' \| 'low'`
- `KanbanBoardState` = `Record<string, KanbanTask[]>` — Task lists keyed by column ID (in display order)
- `KanbanBoardBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'keyboard' \| 'drag' \| 'none'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@dnd-kit/dom`, `@dnd-kit/helpers`, `@dnd-kit/react`, `@phosphor-icons/react`, `cn`
