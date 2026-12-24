# WorkspaceApprovalCenterBlock

> Approval Request Center — Pending approval queue with category filters, detail drawer, and batch approval.

- Switch between Pending, Processed, and All views
- Approve or reject directly on cards or open details
- One-click batch approval for the current pending queue

- Install: `npx shadcn@latest add @glaze/workspace-approval-center-block`
- Import: `import { WorkspaceApprovalCenterBlock } from '@/components/blocks/workspace-approval-center-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-approval-center-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-approval-center-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceApprovalCenterBlock } from '@/components/blocks/workspace-approval-center-block'

export function Example() {
  return <WorkspaceApprovalCenterBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { WorkspaceApprovalCenterBlock, type ApprovalCenterItem } from '@/components/blocks/workspace-approval-center-block'

export function Example({ initialItems }: { initialItems: ApprovalCenterItem[] }) {
  const [items, setItems] = React.useState(initialItems)
  return (
    <WorkspaceApprovalCenterBlock
      items={items}
      onItemsChange={setItems}
    />
  )
}
```

## Props

### WorkspaceApprovalCenterBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Approvals'` | Block title |
| `subtitle?` | `string` | — | Block subtitle |
| `items?` | `ApprovalCenterItem[]` | — | Approval requests; pass it together with onItemsChange to control the list |
| `defaultItems?` | `ApprovalCenterItem[]` | `DEFAULT_ITEMS` | Approval requests the block starts with when it manages the list itself |
| `onItemsChange?` | `(items: ApprovalCenterItem[], eventDetails: WorkspaceApprovalCenterBlockChangeEventDetails) => void` | — | Called with the next list when requests are approved or rejected |
| `onDecision?` | `(id: string, decision: 'approved' \| 'rejected') => void` | — | Called when a request is approved or rejected |

### Types

**`ApprovalCenterStep`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `approver` | `string` | Yes | Approver name |
| `role` | `string` | Yes | Step description |
| `status` | `'done' \| 'current' \| 'upcoming'` | Yes | Step status |
| `time` | `string` | No | Handled at |

**`ApprovalCenterItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique request ID |
| `code` | `string` | Yes | Request number |
| `title` | `string` | Yes | Request title |
| `category` | `string` | Yes | Request category |
| `requester` | `ApprovalRequester` | Yes | Requester info |
| `summary` | `string` | Yes | Request summary |
| `amountOrMeta` | `string` | Yes | Amount or key metric |
| `submittedAt` | `string` | Yes | Submitted at |
| `state` | `ApprovalState` | Yes | Current status |
| `project` | `string` | Yes | Cost center or related project |
| `attachments` | `string[]` | No | Attachment file names |
| `chain` | `ApprovalCenterStep[]` | Yes | Approval chain steps |
| `comment` | `string` | No | Approval comment |

- `WorkspaceApprovalCenterBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`
- `ApprovalFilterTab` = `'pending' \| 'processed' \| 'all'`

## Built from

- Cards: [approval-request-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/approval-request-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [separator](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/separator.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
