# ScheduleAssignBlock

> Drag-to-Assign Shift Schedule — Drag-to-assign shift roster mapping team members to time slots.

- Drag members from the pool directly onto shift slots
- Immediate validation against full shifts and duplicate assignments
- Auto-rotation fill and shift coverage stats

- Install: `npx shadcn@latest add @glaze/schedule-assign-block`
- Import: `import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/schedule-assign-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/schedule-assign-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'

export function Example() {
  return <ScheduleAssignBlock />
}
```

## Props

### ScheduleAssignBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'On-call schedule'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `members?` | `ScheduleMember[]` | `DEFAULT_MEMBERS` | Members available for scheduling |
| `days?` | `string[]` | `DEFAULT_DAYS` | Date column headers |
| `shifts?` | `ScheduleShift[]` | `DEFAULT_SHIFTS` | Daily shift definitions |
| `assignments?` | `ScheduleAssignments` | — | Members by slot; pass it together with onAssignmentsChange to control the schedule |
| `defaultAssignments?` | `ScheduleAssignments` | `DEFAULT_ASSIGNMENTS` | Assignments the schedule starts with when it manages them itself |
| `slotCapacity?` | `number` | `2` | Maximum members per shift |
| `onAssignmentsChange?` | `(assignments: ScheduleAssignments, eventDetails: ScheduleAssignBlockChangeEventDetails) => void` | — | Called with the next assignments after a drop, a removal, auto-fill or clear |

### Types

**`ScheduleMember`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique member ID |
| `name` | `string` | Yes | Member name |
| `initials` | `string` | Yes | Avatar initials |
| `role` | `string` | Yes | Job title or role |
| `hue` | `Hue` | Yes | Avatar hue |

**`ScheduleShift`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Shift ID |
| `label` | `string` | Yes | Shift name |
| `time` | `string` | Yes | Shift hours |

**`DragData`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `memberId` | `string` | Yes | — |
| `from` | `string \| null` | Yes | Slot the chip was picked up from; `null` when it comes from the member pool. |

- `ScheduleAssignments` = `Record<string, string[]>` — Member ID lists keyed by slot ID (`<day index>-<shift ID>`)
- `ScheduleAssignBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'drag'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@dnd-kit/react`, `@phosphor-icons/react`, `cn`
