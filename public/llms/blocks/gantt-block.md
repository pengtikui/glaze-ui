# GanttBlock

> Gantt Chart — Project schedule with a task tree, dependency lines and milestones.

- Move and resize bars by dragging or with the arrow keys
- Day, week, month and quarter scales
- Conflicts between linked tasks turn red and can be pushed back in one click

- Install: `npx shadcn@latest add @glaze/gantt-block`
- Import: `import { GanttBlock } from '@/components/blocks/gantt-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/gantt-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/gantt-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { GanttBlock } from '@/components/blocks/gantt-block'

export function Example() {
  return <GanttBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { GanttBlock, type GanttTask } from '@/components/blocks/gantt-block'

export function Example({ initialTasks }: { initialTasks: GanttTask[] }) {
  const [tasks, setTasks] = React.useState(initialTasks)
  return (
    <GanttBlock
      tasks={tasks}
      onTasksChange={setTasks}
    />
  )
}
```

## Props

### GanttBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Store app redesign'` | Block title |
| `subtitle?` | `string` | — | Subtitle; a count of tasks, finished tasks and conflicts by default |
| `tasks?` | `GanttTask[]` | — | Tasks in the order of the rows; pass it together with onTasksChange to control the list |
| `defaultTasks?` | `GanttTask[]` | `DEFAULT_TASKS` | Tasks the chart starts with when it manages the list itself |
| `onTasksChange?` | `(tasks: GanttTask[], eventDetails: GanttBlockChangeEventDetails) => void` | — | Called with every task after one is moved, resized or edited, or a change is undone |
| `defaultScale?` | `GanttScale` | `'week'` | Initial time scale |
| `today?` | `Date` | — | Day marked as today; the current date by default |
| `offDays?` | `readonly number[]` | `[0, 6]` | Days shaded as time off, 0 for Sunday |
| `readOnly?` | `boolean` | `false` | Turns off moving, resizing and editing |

### Types

**`GanttTask`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique task ID |
| `name` | `string` | Yes | Task name |
| `start` | `Date` | Yes | First day |
| `end` | `Date` | Yes | Last day, included |
| `progress` | `number` | No | Completion, 0–100 |
| `type` | `'task' \| 'milestone'` | No | A milestone is a single day drawn as a diamond |
| `parentId` | `string` | No | ID of the group the task belongs to; a group takes its dates and progress from its tasks |
| `dependsOn` | `string[]` | No | IDs of the tasks that have to end before this one starts |
| `hue` | `Hue` | No | Bar color; tasks take the color of their group by default |
| `assignee` | `{ name: string; avatar?: string; hue?: Hue }` | No | Person in charge |

**`ScaleConfig`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `pixels` | `number` | Yes | Width of a day (px) |
| `snap` | `number` | Yes | Days a drag snaps to |
| `margin` | `number` | Yes | Empty days kept around the tasks |
| `upper` | `readonly [Unit, string]` | Yes | The two header rows, with their date-fns formats |
| `lower` | `readonly [Unit, string]` | Yes | — |
| `showOffDays` | `boolean` | Yes | — |

**`TaskChange`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `mode` | `ChangeMode` | Yes |
| `days` | `number` | Yes |

- `GanttScale` = `'day' \| 'week' \| 'month' \| 'quarter'`
- `GanttBlockChangeEventDetails` = `ChangeEventDetails< 'item-press' \| 'drag' \| 'track-press' \| 'keyboard' \| 'input-change' \| 'none' >`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md), [scrub-slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scrub-slider.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `date-fns`
