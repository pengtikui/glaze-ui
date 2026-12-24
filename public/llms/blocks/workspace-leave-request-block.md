# WorkspaceLeaveRequestBlock

> Leave Request — Pick a type and dates to request leave.

- Counts working days only
- Blocks requests over the balance
- Lists teammates away at the same time

- Install: `npx shadcn@latest add @glaze/workspace-leave-request-block`
- Import: `import { WorkspaceLeaveRequestBlock } from '@/components/blocks/workspace-leave-request-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-leave-request-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-leave-request-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceLeaveRequestBlock } from '@/components/blocks/workspace-leave-request-block'

export function Example() {
  return <WorkspaceLeaveRequestBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { WorkspaceLeaveRequestBlock, type LeaveRecord } from '@/components/blocks/workspace-leave-request-block'

export function Example({ initialHistory }: { initialHistory: LeaveRecord[] }) {
  const [history, setHistory] = React.useState(initialHistory)
  return (
    <WorkspaceLeaveRequestBlock
      history={history}
      onHistoryChange={setHistory}
    />
  )
}
```

## Props

### WorkspaceLeaveRequestBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Time off'` | Heading of the request form |
| `types?` | `LeaveType[]` | `DEFAULT_TYPES` | Leave types with the days left in each |
| `history?` | `LeaveRecord[]` | — | Earlier requests, newest first; pass it together with onHistoryChange to control the list |
| `defaultHistory?` | `LeaveRecord[]` | `DEFAULT_HISTORY` | Requests the list starts with when it manages them itself |
| `onHistoryChange?` | `(history: LeaveRecord[], eventDetails: WorkspaceLeaveRequestBlockChangeEventDetails) => void` | — | Called with the next list when a submitted request is added on top |
| `teamLeaves?` | `TeamLeave[]` | `DEFAULT_TEAM` | Teammates who are away; those overlapping the chosen dates are listed |
| `defaultRange?` | `DateRange` | `DEFAULT_RANGE` | Dates chosen at first |
| `onRequestSubmit?` | `(request: LeaveRequest) => void` | — | Called when the request is submitted |

### Types

**`LeaveType`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Color of the balance bar |
| `remaining` | `number` | Yes | Days left |
| `total` | `number` | Yes | Days granted for the year |

**`LeaveRecord`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | Leave type and length as shown in the list |
| `dates` | `string` | Yes | Formatted dates |
| `status` | `Status` | Yes | Color of the approval pill |
| `statusLabel` | `string` | Yes | Text of the approval pill |

**`TeamLeave`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Avatar color |
| `from` | `Date` | Yes | First day away |
| `to` | `Date` | Yes | Last day away |

**`LeaveRequest`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | `string` | Yes | ID of the chosen leave type |
| `from` | `Date` | Yes | — |
| `to` | `Date` | Yes | — |
| `days` | `number` | Yes | Working days in the range |
| `reason` | `string` | Yes | — |

- `WorkspaceLeaveRequestBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [calendar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/calendar.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`, `date-fns`
