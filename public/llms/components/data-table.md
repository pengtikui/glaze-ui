# DataTable

> Data table built on TanStack Table with sorting, search, filters, selection, and pagination.

- Install: `npx shadcn@latest add @glaze/data-table`
- Import from: `@/components/ui/data-table`
- Exports: `createGlazeColumnHelper`, `useDataTable`, `createDataTableSelectColumn`, `createDataTableExpandColumn`, `DataTable`, `DataTableColumnHeader`, `DataTableHeader`, `DataTableTitle`, `DataTableDescription`, `DataTableActions`, `DataTableToolbar`, `DataTableSearch`, `DataTableFacetFilter`, `DataTableResetFilters`, `DataTableDensityToggle`, `DataTableColumnToggle`, `DataTablePagination`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `@tanstack/react-table`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/checkbox`, `@glaze/controllable`, `@glaze/empty-state`, `@glaze/input`, `@glaze/pagination`, `@glaze/popover`, `@glaze/segmented-control`, `@glaze/select`, `@glaze/skeleton`, `@glaze/style`, `@glaze/table`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/data-table.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/data-table-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'
import {
  createDataTableExpandColumn,
  createDataTableSelectColumn,
  createGlazeColumnHelper,
  DataTable,
  DataTableColumnToggle,
  DataTableDensityToggle,
  DataTableFacetFilter,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableToolbar,
  useDataTable,
} from '@/components/ui/data-table'
import { StatusPill } from '@/components/ui/status-pill'
import type { TableDensity } from '@/components/ui/table'

interface ServiceRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}

const rows: ServiceRow[] = [
  { id: 's1', service: 'API Gateway Edge', region: 'Shanghai', latency: 18, status: 'normal', statusLabel: 'Running', uptime: '99.99%', notes: 'HTTP/3 QUIC enabled; all 42 edge PoPs healthy.' },
  { id: 's2', service: 'Auth & SSO Core', region: 'Multi-region', latency: 24, status: 'normal', statusLabel: 'Running', uptime: '100.0%', notes: 'SAML 2.0 and OIDC sessions issued in 11ms on average.' },
  { id: 's3', service: 'Billing Reconciler', region: 'Beijing', latency: 86, status: 'warning', statusLabel: 'High load', uptime: '99.82%', notes: 'Month-end billing batch queue at peak; autoscaling triggered.' },
  { id: 's4', service: 'Realtime Telemetry', region: 'Singapore', latency: 31, status: 'info', statusLabel: 'Canary', uptime: '99.95%', notes: 'v4.12 compression pipeline in canary on 20% of traffic.' },
  { id: 's5', service: 'Search Indexer', region: 'Shenzhen', latency: 42, status: 'normal', statusLabel: 'Running', uptime: '99.94%', notes: 'Incremental index lag < 800ms; cache hit rate 94.6%.' },
  { id: 's6', service: 'AI Insight Worker', region: 'Shanghai', latency: 64, status: 'info', statusLabel: 'Canary', uptime: '99.91%', notes: '8 × H100 inference pool batch throughput is stable.' },
]

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = [
  createDataTableExpandColumn<ServiceRow>(),
  createDataTableSelectColumn<ServiceRow>(),
  ...helper.columns([
    helper.accessor('service', {
      header: 'Service',
      meta: { label: 'Service' },
      cell: (info) => <span className="font-medium text-glaze-n900">{info.getValue()}</span>,
    }),
    helper.accessor('region', {
      header: 'Region',
      meta: { label: 'Region' },
      cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
    }),
    helper.accessor('latency', {
      header: 'P99 latency',
      meta: { label: 'P99 latency', numeric: true },
      cell: (info) => <span>{info.getValue()} ms</span>,
    }),
    helper.accessor('status', {
      header: 'Status',
      meta: { label: 'Status' },
      cell: ({ row }) => <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>,
    }),
  ]),
]

export function Example() {
  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  const table = useDataTable({
    data: rows,
    columns,
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 4 },
      rowSelection: { s1: true, s2: true },
    },
  })
  const selectedCount = table.getFilteredSelectedRowModel().rows.length

  return (
    <div className="relative flex w-full flex-col gap-4 pb-16">
      <DataTableToolbar>
        <DataTableSearch table={table} placeholder="Search services or regions…" />
        <DataTableFacetFilter
          table={table}
          columnId="status"
          options={[
            { value: 'normal', label: 'Running' },
            { value: 'info', label: 'Canary' },
            { value: 'warning', label: 'High load' },
          ]}
        />
        <DataTableResetFilters table={table} />
        <div className="ml-auto flex items-center gap-2">
          <DataTableDensityToggle value={density} onValueChange={setDensity} />
          <DataTableColumnToggle table={table} />
        </div>
      </DataTableToolbar>
      <DataTable
        table={table}
        density={density}
        renderSubComponent={(row) => (
          <div className="text-sm leading-relaxed text-glaze-n700">
            <strong className="text-glaze-n900">Notes: </strong>
            {row.original.notes}
          </div>
        )}
      />
      <DataTablePagination table={table} pageSizeOptions={[4, 6]} />
      <ActionBar position="floating" scope="container" open={selectedCount > 0}>
        <ActionBarCount count={selectedCount}>{selectedCount} selected</ActionBarCount>
        <ActionBarActions>
          <Button size="sm" variant="dark-surface" onClick={() => table.setRowSelection({})}>
            Inspect
          </Button>
          <ActionBarDismiss onClick={() => table.setRowSelection({})}>Clear selection</ActionBarDismiss>
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}
```

## Examples

### Table only

Omit the toolbar and pagination; set manualPagination to true to render all rows.

```tsx
import { createGlazeColumnHelper, DataTable, useDataTable } from '@/components/ui/data-table'
import { StatusPill } from '@/components/ui/status-pill'

interface ServiceRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}

const rows: ServiceRow[] = [
  { id: 's1', service: 'API Gateway Edge', region: 'Shanghai', latency: 18, status: 'normal', statusLabel: 'Running', uptime: '99.99%', notes: 'HTTP/3 QUIC enabled; all 42 edge PoPs healthy.' },
  { id: 's2', service: 'Auth & SSO Core', region: 'Multi-region', latency: 24, status: 'normal', statusLabel: 'Running', uptime: '100.0%', notes: 'SAML 2.0 and OIDC sessions issued in 11ms on average.' },
  { id: 's3', service: 'Billing Reconciler', region: 'Beijing', latency: 86, status: 'warning', statusLabel: 'High load', uptime: '99.82%', notes: 'Month-end billing batch queue at peak; autoscaling triggered.' },
  { id: 's4', service: 'Realtime Telemetry', region: 'Singapore', latency: 31, status: 'info', statusLabel: 'Canary', uptime: '99.95%', notes: 'v4.12 compression pipeline in canary on 20% of traffic.' },
  { id: 's5', service: 'Search Indexer', region: 'Shenzhen', latency: 42, status: 'normal', statusLabel: 'Running', uptime: '99.94%', notes: 'Incremental index lag < 800ms; cache hit rate 94.6%.' },
  { id: 's6', service: 'AI Insight Worker', region: 'Shanghai', latency: 64, status: 'info', statusLabel: 'Canary', uptime: '99.91%', notes: '8 × H100 inference pool batch throughput is stable.' },
]

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = helper.columns([
  helper.accessor('service', {
    header: 'Service',
    cell: (info) => <span className="font-medium text-glaze-n900">{info.getValue()}</span>,
  }),
  helper.accessor('region', {
    header: 'Region',
    cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
  }),
  helper.accessor('latency', {
    header: 'P99 latency',
    meta: { numeric: true },
    cell: (info) => <span>{info.getValue()} ms</span>,
  }),
  helper.accessor('status', {
    header: 'Status',
    cell: ({ row }) => <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>,
  }),
  helper.accessor('uptime', { header: 'Uptime', meta: { numeric: true } }),
])

export function Example() {
  const table = useDataTable({
    data: rows,
    columns,
    getRowId: (r) => r.id,
    manualPagination: true,
  })
  return <DataTable table={table} density="compact" striped />
}
```

### Header, sortable columns, sticky header, and row click

Compose DataTableHeader, DataTableTitle, DataTableDescription, and DataTableActions with DataTableColumnHeader sorting, stickyHeader, and onRowClick.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  createGlazeColumnHelper,
  DataTable,
  DataTableActions,
  DataTableColumnHeader,
  DataTableDescription,
  DataTableHeader,
  DataTableTitle,
  useDataTable,
} from '@/components/ui/data-table'
import { StatusPill } from '@/components/ui/status-pill'

interface ServiceRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}

const rows: ServiceRow[] = [
  { id: 's1', service: 'API Gateway Edge', region: 'Shanghai', latency: 18, status: 'normal', statusLabel: 'Running', uptime: '99.99%', notes: 'HTTP/3 QUIC enabled; all 42 edge PoPs healthy.' },
  { id: 's2', service: 'Auth & SSO Core', region: 'Multi-region', latency: 24, status: 'normal', statusLabel: 'Running', uptime: '100.0%', notes: 'SAML 2.0 and OIDC sessions issued in 11ms on average.' },
  { id: 's3', service: 'Billing Reconciler', region: 'Beijing', latency: 86, status: 'warning', statusLabel: 'High load', uptime: '99.82%', notes: 'Month-end billing batch queue at peak; autoscaling triggered.' },
  { id: 's4', service: 'Realtime Telemetry', region: 'Singapore', latency: 31, status: 'info', statusLabel: 'Canary', uptime: '99.95%', notes: 'v4.12 compression pipeline in canary on 20% of traffic.' },
  { id: 's5', service: 'Search Indexer', region: 'Shenzhen', latency: 42, status: 'normal', statusLabel: 'Running', uptime: '99.94%', notes: 'Incremental index lag < 800ms; cache hit rate 94.6%.' },
  { id: 's6', service: 'AI Insight Worker', region: 'Shanghai', latency: 64, status: 'info', statusLabel: 'Canary', uptime: '99.91%', notes: '8 × H100 inference pool batch throughput is stable.' },
]

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = helper.columns([
  helper.accessor('service', {
    header: ({ column }) => <DataTableColumnHeader column={column}>Service</DataTableColumnHeader>,
  }),
  helper.accessor('region', { header: 'Region' }),
  helper.accessor('latency', {
    header: ({ column }) => <DataTableColumnHeader column={column}>P99 latency</DataTableColumnHeader>,
    meta: { numeric: true },
    cell: (info) => `${info.getValue()} ms`,
  }),
  helper.accessor('status', {
    header: 'Status',
    cell: ({ row }) => (
      <StatusPill status={row.original.status} size="sm">{row.original.statusLabel}</StatusPill>
    ),
  }),
])

export function Example() {
  const [selectedRow, setSelectedRow] = React.useState<string | null>(null)
  const table = useDataTable({ data: rows, columns, manualPagination: true })

  return (
    <div className="flex w-full flex-col gap-3">
      <DataTableHeader>
        <div>
          <DataTableTitle>Core services</DataTableTitle>
          <DataTableDescription>
            {selectedRow ? `Clicked row: ${selectedRow}` : 'Click a row to see details'}
          </DataTableDescription>
        </div>
        <DataTableActions>
          <Button size="sm" variant="secondary" onClick={() => setSelectedRow(null)}>Clear</Button>
        </DataTableActions>
      </DataTableHeader>
      <DataTable
        table={table}
        stickyHeader
        className="[&_[data-slot=table-container]]:max-h-56"
        onRowClick={(row) => setSelectedRow(`${row.service} (${row.region})`)}
      />
    </div>
  )
}
```

### Loading skeleton and custom empty state

loading renders skeleton rows; empty customizes the placeholder when no data is present.

```tsx
import * as React from 'react'
import { createGlazeColumnHelper, DataTable, useDataTable } from '@/components/ui/data-table'
import { SegmentedControl } from '@/components/ui/segmented-control'

interface ServiceRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}

// Nothing to show: the table renders skeleton rows while loading, then the empty state
const rows: ServiceRow[] = []

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = helper.columns([
  helper.accessor('service', { header: 'Service' }),
  helper.accessor('region', { header: 'Region' }),
  helper.accessor('latency', { header: 'Latency', meta: { numeric: true } }),
])

export function Example() {
  const [mode, setMode] = React.useState<'loading' | 'empty'>('loading')
  const table = useDataTable({ data: rows, columns, manualPagination: true })

  return (
    <div className="flex w-full flex-col gap-3">
      <SegmentedControl
        size="sm"
        value={mode}
        onValueChange={setMode}
        options={[
          { value: 'loading', label: 'Loading skeleton' },
          { value: 'empty', label: 'Custom empty state' },
        ]}
      />
      <DataTable
        table={table}
        loading={mode === 'loading'}
        empty={
          <div className="flex flex-col items-center gap-1 py-6 text-center">
            <span className="text-sm font-semibold text-glaze-n900">No services with alerts</span>
            <span className="text-xs text-glaze-n600">No instances need attention with these filters</span>
          </div>
        }
      />
    </div>
  )
}
```

## When to Use & Alternatives

- Admin and operational tables powered by TanStack Table with sorting, search, column visibility, pagination, and ActionBar

| Alternative | When to Choose It Instead |
| --- | --- |
| [Table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md) | Simple static tables without TanStack Table overhead |
| [TreeView](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md) | Parent-child hierarchies of irregular depth |

## API Reference

### createGlazeColumnHelper

No props.

### useDataTable

Also takes the props of `DataTableOptions` (this page).

### createDataTableSelectColumn

No props.

### createDataTableExpandColumn

No props.

### DataTable

Also takes the props of [`<table>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table). Narrowed as `Omit<React.ComponentProps<'table'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | Table instance returned by useDataTable |
| `density?` | `TableDensity` | `'comfortable'` | Row height |
| `stickyHeader?` | `boolean` | `false` | Sticky header |
| `striped?` | `boolean` | `false` | Striped rows |
| `loading?` | `boolean` | `false` | Shows skeleton rows |
| `onRowClick?` | `(row: TData) => void` | — | Row click (not fired when clicking buttons, links or checkboxes inside the row) |
| `renderSubComponent?` | `(row: DataTableRow<TData>) => React.ReactNode` | — | Detail content of an expanded row; use with createDataTableExpandColumn |
| `empty?` | `React.ReactNode` | — | Content shown when there is no data; defaults to EmptyState |

### DataTableColumnHeader

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `column` | `Column<GlazeTableFeatures, TData, any>` | — | Table column this header sorts |

### DataTableHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DataTableTitle

Also takes the props of [`<h2>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements).

### DataTableDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### DataTableActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DataTableToolbar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### DataTableSearch

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | Table instance from useDataTable |
| `placeholder?` | `string` | `'Search…'` | Placeholder of the search input |

### DataTableFacetFilter

Also takes the props of [SegmentedControl](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md). Narrowed as `Omit< SegmentedControlProps<string>, 'value' \| 'defaultValue' \| 'onValueChange' \| 'options' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | Table instance from useDataTable |
| `columnId` | `string` | — | Column to filter |
| `options` | `SegmentedOption<string>[]` | — | Filter choices, listed after the "All" option |
| `allLabel?` | `React.ReactNode` | `'All'` | Label of the "All" option (Chinese by default) |

### DataTableResetFilters

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | Table instance from useDataTable |

### DataTableDensityToggle

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md). Narrowed as `Omit<ButtonProps, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TableDensity` | — | Current row density |
| `onValueChange` | `(density: TableDensity, eventDetails: DataTableDensityChangeEventDetails) => void` | — | Called on click with the next density |

### DataTableColumnToggle

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | Table instance from useDataTable |

### DataTablePagination

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | Table instance from useDataTable |
| `pageSizeOptions?` | `number[]` | `[5, 10, 20, 50]` | Page size options |

### Types

**`GlazeColumnMeta`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `align` | `'left' \| 'center' \| 'right'` | No | Alignment of header and cells |
| `label` | `string` | No | Column name shown in column settings |
| `headerClassName` | `string` | No | Goes on the header <th> |
| `cellClassName` | `string` | No | Goes on every <td> |
| `numeric` | `boolean` | No | Numeric column: right-aligned, tabular figures |

- `GlazeTableFeatures` = `typeof glazeTableFeatures`
- `DataTableColumnDef` = `ColumnDef< GlazeTableFeatures, TData, TValue >`
- `DataTableRow` = `Row<GlazeTableFeatures, TData>`
- `DataTableInstance` = `ReactTable<GlazeTableFeatures, TData>`
- `DataTableOptions` = `Omit< TableOptions<GlazeTableFeatures, TData>, 'features' >`
- `DataTableDensityChangeEventDetails` = `ChangeEventDetails<'trigger-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-density` | Table row density (compact | comfortable | spacious) |
| `data-state` | Set to selected on checked rows |

### CSS Variables

- `--radius-tile`
- `--radius-inner`
