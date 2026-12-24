# DataManagementBlock

> CRUD Data Management Block — Full CRUD interface with KPI summary, data table, detail drawer, create modal, and delete confirmation.

- Sorting, search, faceted filters, column toggles, and row selection
- Right-side Drawer inspection with one-click approval
- Validated creation form and two-step delete confirmation

- Install: `npx shadcn@latest add @glaze/data-management-block`
- Import: `import { DataManagementBlock } from '@/components/blocks/data-management-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/data-management-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/data-management-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { DataManagementBlock } from '@/components/blocks/data-management-block'

export function Example() {
  return <DataManagementBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { DataManagementBlock, type ManagedRecord } from '@/components/blocks/data-management-block'

export function Example({ initialRecords }: { initialRecords: ManagedRecord[] }) {
  const [records, setRecords] = React.useState(initialRecords)
  return (
    <DataManagementBlock
      records={records}
      onRecordsChange={setRecords}
    />
  )
}
```

## Props

### DataManagementBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Orders'` | Table section title |
| `subtitle?` | `string` | — | Table section subtitle (data stats or status) |
| `records?` | `ManagedRecord[]` | — | Orders shown in the table; pass it together with onRecordsChange to control the list |
| `defaultRecords?` | `ManagedRecord[]` | `DEFAULT_RECORDS` | Orders the table starts with when it manages the list itself |
| `onRecordsChange?` | `( records: ManagedRecord[], eventDetails: DataManagementBlockChangeEventDetails, ) => void` | — | Called with the next list when an order is created, approved or deleted |
| `teams?` | `ManagedTeam[]` | `DEFAULT_TEAMS` | Teams offered in the new order dialog |
| `metrics?` | `KpiStripCardProps['metrics']` | — | Metrics in the top bar; when omitted, counted from the orders with sample trends |
| `totalAmountLabel?` | `string` | `'$691.9K'` | Total contract value text in the metrics bar at the top |
| `onCreate?` | `(record: ManagedRecord) => void` | — | Called after an order is created |
| `onApprove?` | `(record: ManagedRecord) => void` | — | Called after an order is approved |
| `onDelete?` | `(record: ManagedRecord) => void` | — | Called after an order is deleted |
| `onInspect?` | `(record: ManagedRecord) => void` | — | Called when the order details drawer opens |

### Types

**`ManagedTeam`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Team name, stored as `team` on new orders |
| `hue` | `Hue` | Yes | Team label hue, stored as `teamHue` on new orders |

**`ManagedRecord`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Order number |
| `name` | `string` | Yes | Project name |
| `team` | `string` | Yes | Owning team name |
| `teamHue` | `Hue` | Yes | Team label hue |
| `owner` | `string` | Yes | Owner name |
| `ownerInitials` | `string` | Yes | Owner avatar initials |
| `ownerHue` | `Hue` | Yes | Owner avatar hue |
| `amount` | `string` | Yes | Contract amount text |
| `statusKey` | `'active' \| 'review' \| 'paused'` | Yes | Status key |
| `statusLabel` | `string` | Yes | Status display text |
| `status` | `Status` | Yes | Semantic status color |
| `updatedAt` | `string` | Yes | Last updated time |

- `DataManagementBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [kpi-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kpi-strip-card.md)
- UI components: [action-bar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md), [alert-dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert-dialog.md), [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [data-table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
