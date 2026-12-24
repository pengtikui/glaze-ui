# DataTable

> Data table built on TanStack Table with sorting, search, filters, selection, and pagination.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/data-table
```

- **Registry JSON**: `/r/data-table.json`
- **Import Path**: `@/components/ui/data-table`
- **Exports**: `createGlazeColumnHelper`, `useDataTable`, `createDataTableSelectColumn`, `createDataTableExpandColumn`, `DataTable`, `DataTableColumnHeader`, `DataTableHeader`, `DataTableTitle`, `DataTableDescription`, `DataTableActions`, `DataTableToolbar`, `DataTableSearch`, `DataTableFacetFilter`, `DataTableResetFilters`, `DataTableDensityToggle`, `DataTableColumnToggle`, `DataTablePagination`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `@tanstack/react-table`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/checkbox`, `@glaze/controllable`, `@glaze/empty-state`, `@glaze/input`, `@glaze/pagination`, `@glaze/popover`, `@glaze/segmented-control`, `@glaze/select`, `@glaze/skeleton`, `@glaze/style`, `@glaze/table`

## When to Use & Alternatives

- Admin and operational tables powered by TanStack Table with sorting, search, column visibility, pagination, and ActionBar

| Alternative | When to Choose It Instead |
| --- | --- |
| [Table](/llms/components/table.md) | Simple static tables without TanStack Table overhead |
| [TreeView](/llms/components/tree-view.md) | Parent-child hierarchies of irregular depth |

## API Reference

### createGlazeColumnHelper

Inherits standard Base UI / HTML element props.

### useDataTable

Extends: `DataTableOptions<TData>`

Inherits standard Base UI / HTML element props.

### createDataTableSelectColumn

Inherits standard Base UI / HTML element props.

### createDataTableExpandColumn

Inherits standard Base UI / HTML element props.

### DataTable

Extends: `Omit<React.ComponentProps<'table'>, 'children'>`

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

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `column` | `Column<GlazeTableFeatures, TData, any>` | — | — |

### DataTableHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DataTableTitle

Extends: `React.ComponentProps<'h2'>`

Inherits standard Base UI / HTML element props.

### DataTableDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### DataTableActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DataTableToolbar

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### DataTableSearch

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |
| `placeholder?` | `string` | `'搜索…'` | — |

### DataTableFacetFilter

Extends: `Omit<
    SegmentedControlProps<string>,
    'value' | 'defaultValue' | 'onValueChange' | 'options'
  >`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |
| `columnId` | `string` | — | Column to filter |
| `options` | `SegmentedOption<string>[]` | — | — |
| `allLabel?` | `React.ReactNode` | `'全部'` | Label of the "All" option (Chinese by default) |

### DataTableResetFilters

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |

### DataTableDensityToggle

Extends: `Omit<ButtonProps, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TableDensity` | — | — |
| `onValueChange` | `(density: TableDensity, eventDetails: DataTableDensityChangeEventDetails) => void` | — | — |

### DataTableColumnToggle

Extends: `ButtonProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |

### DataTablePagination

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |
| `pageSizeOptions?` | `number[]` | `[5, 10, 20, 50]` | Page size options |

### Supporting Types

#### `GlazeColumnMeta`

| Property | Type | Required |
| --- | --- | --- |
| `align` | `'left' \| 'center' \| 'right'` | No |
| `label` | `string` | No |
| `headerClassName` | `string` | No |
| `cellClassName` | `string` | No |
| `numeric` | `boolean` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-density` | Table row density (compact | comfortable | spacious) |
| `data-state` | Set to selected on checked rows |

### CSS Variables

- `--radius-tile`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrIncludesSome,
  filterFn_equals,
  filterFn_equalsString,
  filterFn_includesString,
  filterFn_inNumberRange,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type ColumnDef,
  type ReactTable,
  type Row,
  type RowData,
  type TableOptions,
} from '@tanstack/react-table'
import {
  CaretDown,
  CaretRight,
  CaretUp,
  CaretUpDown,
  Columns,
  FadersHorizontal,
  MagnifyingGlass,
  Rows,
  X,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  SegmentedControl,
  type SegmentedControlProps,
  type SegmentedOption,
} from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableDensity,
} from '@/components/ui/table'
import { createChangeEventDetails, type ChangeEventDetails } from '@/lib/controllable'

export interface DataTableProps<TData extends RowData>
  extends Omit<React.ComponentProps<'table'>, 'children'> {
  /** Table instance returned by useDataTable */
  table: DataTableInstance<TData>
  /** Row height */
  density?: TableDensity
  /** Sticky header */
  stickyHeader?: boolean
  /** Striped rows */
  striped?: boolean
  /** Shows skeleton rows */
  loading?: boolean
  /** Row click (not fired when clicking buttons, links or checkboxes inside the row) */
  onRowClick?: (row: TData) => void
  /** Detail content of an expanded row; use with createDataTableExpandColumn */
  renderSubComponent?: (row: DataTableRow<TData>) => React.ReactNode
  /** Content shown when there is no data; defaults to EmptyState */
  empty?: React.ReactNode
}

// ============================================================================
// TanStack Table features and types
// ============================================================================

export interface GlazeColumnMeta {
  /** Alignment of header and cells */
  align?: 'left' | 'center' | 'right'
  /** Column name shown in column settings */
  label?: string
  /** Goes on the header <th> */
  headerClassName?: string
  /** Goes on every <td> */
  cellClassName?: string
  /** Numeric column: right-aligned, tabular figures */
  numeric?: boolean
}

/** TanStack Table features used by DataTable: sorting, global and column filters, pagination, row selection, expansion, column visibility. */
export const glazeTableFeatures = tableFeatures({
  columnVisibilityFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowExpandingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
    equalsString: filterFn_equalsString,
    equals: filterFn_equals,
    arrIncludesSome: filterFn_arrIncludesSome,
    inNumberRange: filterFn_inNumberRange,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    text: sortFn_text,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
  },
  columnMeta: {} as GlazeColumnMeta,
})

export type GlazeTableFeatures = typeof glazeTableFeatures

export type DataTableColumnDef<TData extends RowData, TValue = unknown> = ColumnDef<
  GlazeTableFeatures,
  TData,
  TValue
>

export type DataTableRow<TData extends RowData> = Row<GlazeTableFeatures, TData>

export type DataTableInstance<TData extends RowData> = ReactTable<GlazeTableFeatures, TData>

export type DataTableOptions<TData extends RowData> = Omit<
  TableOptions<GlazeTableFeatures, TData>,
  'features'
>

/** Column definition helper bound to glazeTableFeatures. */
export function createGlazeColumnHelper<TData extends RowData>() {
  return createColumnHelper<GlazeTableFeatures, TData>()
}

/** `useTable` with glazeTableFeatures; arguments and return value are TanStack Table's. */
export function useDataTable<TData extends RowData>(
  options: DataTableOptions<TData>,
): DataTableInstance<TData> {
  return useTable<GlazeTableFeatures, TData>({ features: glazeTableFeatures, ...options })
}

/** Selection column: the header selects all rows on the current page, each row has a checkbox. */
export function createDataTableSelectColumn<TData extends RowData>(): DataTableColumnDef<
  TData,
  unknown
> {
  return {
    id: 'select',
    enableSorting: false,
    enableHiding: false,
    meta: {
      align: 'center',
      label: '选择行',
      headerClassName: 'w-11 px-2.5',
      cellClassName: 'w-11 px-2.5',
    },
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          aria-label="全选当前页"
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()}
          onCheckedChange={(checked) => table.toggleAllPageRowsSelected(Boolean(checked))}
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          aria-label="选择当前行"
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          onCheckedChange={(checked) => row.toggleSelected(Boolean(checked))}
        />
      </div>
    ),
  }
}

/** Expand column: an expand button per row. Also pass `getRowCanExpand` in the table options. */
export function createDataTableExpandColumn<TData extends RowData>(): DataTableColumnDef<
  TData,
  unknown
> {
  return {
    id: 'expand',
    enableSorting: false,
    enableHiding: false,
    meta: {
      align: 'center',
      label: '展开详情',
      headerClassName: 'w-10 px-2',
      cellClassName: 'w-10 px-2',
    },
    header: () => null,
    cell: ({ row }) => {
      if (!row.getCanExpand()) return null
      const isOpen = row.getIsExpanded()
      return (
        <button
          type="button"
          aria-label={isOpen ? '收起行详情' : '展开行详情'}
          aria-expanded={isOpen}
          onClick={() => row.toggleExpanded()}
          className={cn(
            'glaze-hit-area inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-glaze-n600 transition-colors hover:bg-glaze-n150 hover:text-glaze-n900',
            isOpen && 'bg-glaze-accent-50 text-glaze-accent-700',
          )}
        >
          <CaretRight
            size={14}
            weight="bold"
            className={cn(
              'transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isOpen && 'rotate-90',
            )}
          />
        </button>
      )
    },
  }
}

function getMeta(column: { columnDef: { meta?: unknown } }) {
  return column.columnDef.meta as GlazeColumnMeta | undefined
}

function getAlignClass(meta: GlazeColumnMeta | undefined) {
  const align = meta?.align ?? (meta?.numeric ? 'right' : 'left')
  return align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : undefined
}

function hasActiveFilters<TData extends RowData>(table: DataTableInstance<TData>) {
  return (
    Boolean(String(table.state.globalFilter ?? '').trim()) || table.state.columnFilters.length > 0
  )
}

function resetFilters<TData extends RowData>(table: DataTableInstance<TData>) {
  table.setGlobalFilter('')
  table.setColumnFilters([])
  table.setPageIndex(0)
}

// ============================================================================
// DataTable: header, body, empty state
// ============================================================================

/** Table body: renders the `table` header and the current page's rows with Table parts. */
export function DataTable<TData extends RowData>({
  table,
  density = 'comfortable',
  stickyHeader = false,
  striped = false,
  loading = false,
  onRowClick,
  renderSubComponent,
  empty,
  className,
  ...props
}: DataTableProps<TData>) {
  const rows = table.getRowModel().rows
  const columnCount = Math.max(1, table.getVisibleLeafColumns().length)

  return (
    <Table
      data-slot="data-table"
      density={density}
      stickyHeader={stickyHeader}
      className={cn('min-w-[680px]', className)}
      {...props}
    >
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              const meta = getMeta(header.column)
              // A header function owns its content and renders DataTableColumnHeader itself
              // when it wants a sort button; only plain headers get one added here.
              const customHeader = typeof header.column.columnDef.header === 'function'
              return (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  className={cn(getAlignClass(meta), meta?.headerClassName)}
                >
                  {header.isPlaceholder ? null : customHeader ? (
                    <table.FlexRender header={header} />
                  ) : (
                    <DataTableColumnHeader column={header.column}>
                      <table.FlexRender header={header} />
                    </DataTableColumnHeader>
                  )}
                </TableHead>
              )
            })}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {loading ? (
          Array.from({ length: Math.min(table.state.pagination.pageSize, 5) }).map((_, rowIdx) => (
            <TableRow key={`skeleton-${rowIdx}`} className="hover:bg-transparent">
              {table.getVisibleLeafColumns().map((col) => (
                <TableCell key={col.id}>
                  <Skeleton className="h-4 w-full max-w-36" />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : rows.length === 0 ? (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={columnCount} className="py-6 text-center">
              {empty ?? (
                <EmptyState size="sm">
                  <EmptyStateIcon hue="accent">
                    <FadersHorizontal weight="duotone" />
                  </EmptyStateIcon>
                  <EmptyStateTitle>没有匹配的数据</EmptyStateTitle>
                  <EmptyStateDescription>换个关键字或筛选条件试试</EmptyStateDescription>
                  {hasActiveFilters(table) && (
                    <EmptyStateActions>
                      <Button
                        type="button"
                        size="sm"
                        variant="soft"
                        hue="accent"
                        onClick={() => resetFilters(table)}
                      >
                        重置筛选
                      </Button>
                    </EmptyStateActions>
                  )}
                </EmptyState>
              )}
            </TableCell>
          </TableRow>
        ) : (
          rows.map((row, idx) => {
            const isSelected = row.getIsSelected()
            return (
              <React.Fragment key={row.id}>
                <TableRow
                  data-state={isSelected ? 'selected' : undefined}
                  className={cn(
                    onRowClick && 'cursor-pointer',
                    striped && idx % 2 === 1 && !isSelected && 'bg-glaze-n25/45',
                  )}
                  onClick={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement
                          if (
                            target.closest('button, a, input, [role="checkbox"], [role="menuitem"]')
                          ) {
                            return
                          }
                          onRowClick(row.original)
                        }
                      : undefined
                  }
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = getMeta(cell.column)
                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          getAlignClass(meta),
                          meta?.numeric && 'font-glaze-mono',
                          meta?.cellClassName,
                        )}
                      >
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    )
                  })}
                </TableRow>

                {row.getIsExpanded() && renderSubComponent && (
                  <TableRow
                    data-slot="data-table-sub-row"
                    className="bg-glaze-n25/65 hover:bg-glaze-n25/65"
                  >
                    <TableCell colSpan={row.getVisibleCells().length} className="px-4 py-3.5">
                      <div className="rounded-inner bg-glaze-n0 p-4">{renderSubComponent(row)}</div>
                    </TableCell>
                  </TableRow>
                )}
              </React.Fragment>
            )
          })
        )}
      </TableBody>
    </Table>
  )
}

export interface DataTableColumnHeaderProps<TData extends RowData>
  extends React.ComponentProps<'button'> {
  column: Column<GlazeTableFeatures, TData, any>
}

/**
 * Header text; a sort toggle button when the column is sortable. DataTable adds it to string
 * headers; a `header` function returns it itself when it renders custom content.
 */
export function DataTableColumnHeader<TData extends RowData>({
  column,
  className,
  children,
  ...props
}: DataTableColumnHeaderProps<TData>) {
  if (!column.getCanSort()) {
    return (
      <span data-slot="data-table-column-header" className={className}>
        {children}
      </span>
    )
  }

  const sorted = column.getIsSorted()
  const alignRight = getAlignClass(getMeta(column)) === 'text-right'

  return (
    <button
      type="button"
      data-slot="data-table-column-header"
      className={cn(
        'group inline-flex cursor-pointer items-center gap-1 rounded-full py-0.5 text-xs font-medium transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        alignRight && 'flex-row-reverse',
        sorted ? 'text-glaze-accent-900' : 'text-glaze-n600 hover:text-glaze-n900',
        className,
      )}
      {...mergeProps<'button'>({ onClick: column.getToggleSortingHandler() }, props)}
    >
      <span>{children}</span>
      <span
        className={cn(
          'inline-flex shrink-0 transition-colors',
          sorted ? 'text-glaze-accent-700' : 'text-glaze-n300 group-hover:text-glaze-n500',
        )}
      >
        {sorted === 'asc' ? (
          <CaretUp size={14} weight="bold" />
        ) : sorted === 'desc' ? (
          <CaretDown size={14} weight="bold" />
        ) : (
          <CaretUpDown size={14} weight="bold" />
        )}
      </span>
    </button>
  )
}

// ============================================================================
// Header area
// ============================================================================

/** Header area. DataTableActions goes on the right. */
export function DataTableHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="data-table-header"
      className={cn(
        'grid auto-rows-min grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-0.5',
        className,
      )}
      {...props}
    />
  )
}

export function DataTableTitle({ className, ...props }: React.ComponentProps<'h2'>) {
  return (
    <h2
      data-slot="data-table-title"
      className={cn(
        'm-0 font-glaze-display text-xl font-semibold text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export function DataTableDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="data-table-description"
      className={cn('m-0 text-sm text-glaze-n600', className)}
      {...props}
    />
  )
}

export function DataTableActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="data-table-actions"
      className={cn(
        'col-start-2 row-span-2 row-start-1 flex flex-wrap items-center justify-end gap-2',
        className,
      )}
      {...props}
    />
  )
}

// ============================================================================
// Toolbar
// ============================================================================

export function DataTableToolbar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="data-table-toolbar"
      className={cn('flex flex-wrap items-center gap-2.5', className)}
      {...props}
    />
  )
}

export interface DataTableSearchProps<TData extends RowData> extends React.ComponentProps<'div'> {
  table: DataTableInstance<TData>
  placeholder?: string
}

/** Global search input. */
export function DataTableSearch<TData extends RowData>({
  table,
  placeholder = '搜索…',
  className,
  ...props
}: DataTableSearchProps<TData>) {
  const value = String(table.state.globalFilter ?? '')
  return (
    <div
      data-slot="data-table-search"
      className={cn('relative w-full sm:w-64', className)}
      {...props}
    >
      <MagnifyingGlass
        size={14}
        weight="bold"
        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-glaze-n500"
      />
      <Input
        size="sm"
        surface="soft"
        value={value}
        onChange={(e) => {
          table.setGlobalFilter(e.target.value)
          table.setPageIndex(0)
        }}
        placeholder={placeholder}
        className="pr-9 pl-9"
      />
      {value && (
        <button
          type="button"
          onClick={() => table.setGlobalFilter('')}
          aria-label="清空搜索"
          className="glaze-hit-area absolute top-1/2 right-2.5 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-glaze-n500 hover:bg-glaze-n100 hover:text-glaze-n900"
        >
          <X size={14} weight="bold" />
        </button>
      )}
    </div>
  )
}

export interface DataTableFacetFilterProps<TData extends RowData>
  extends Omit<
    SegmentedControlProps<string>,
    'value' | 'defaultValue' | 'onValueChange' | 'options'
  > {
  table: DataTableInstance<TData>
  /** Column to filter */
  columnId: string
  options: SegmentedOption<string>[]
  /** Label of the "All" option (Chinese by default) */
  allLabel?: React.ReactNode
}

const FACET_ALL = '__all__'

/** Segmented filter on one column; the first item is "All". */
export function DataTableFacetFilter<TData extends RowData>({
  table,
  columnId,
  options,
  allLabel = '全部',
  size = 'sm',
  'aria-label': ariaLabel = '表格筛选',
  ...props
}: DataTableFacetFilterProps<TData>) {
  const found = table.state.columnFilters.find((f) => f.id === columnId)
  const value = found && typeof found.value === 'string' ? found.value : FACET_ALL
  return (
    <SegmentedControl
      size={size}
      aria-label={ariaLabel}
      value={value}
      onValueChange={(next) => {
        table.setColumnFilters((prev) => {
          const rest = prev.filter((f) => f.id !== columnId)
          return next === FACET_ALL ? rest : [...rest, { id: columnId, value: next }]
        })
        table.setPageIndex(0)
      }}
      options={[{ value: FACET_ALL, label: allLabel }, ...options]}
      {...props}
    />
  )
}

export interface DataTableResetFiltersProps<TData extends RowData> extends React.ComponentProps<'button'> {
  table: DataTableInstance<TData>
}

/** "Reset filters" button shown when filters are active. */
export function DataTableResetFilters<TData extends RowData>({
  table,
  className,
  children,
  ...props
}: DataTableResetFiltersProps<TData>) {
  if (!hasActiveFilters(table)) return null
  return (
    <button
      type="button"
      data-slot="data-table-reset-filters"
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-glaze-n50 px-3 text-xs font-medium text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      {...mergeProps<'button'>({ onClick: () => resetFilters(table) }, props)}
    >
      {children ?? (
        <>
          <X size={14} weight="bold" />
          <span>重置筛选</span>
        </>
      )}
    </button>
  )
}

const DENSITY_CYCLE: TableDensity[] = ['comfortable', 'compact', 'spacious']
const DENSITY_LABEL: Record<TableDensity, string> = {
  compact: '紧凑',
  comfortable: '标准',
  spacious: '宽松',
}

export type DataTableDensityChangeEventDetails = ChangeEventDetails<'trigger-press'>

export interface DataTableDensityToggleProps extends Omit<ButtonProps, 'value'> {
  value: TableDensity
  onValueChange: (density: TableDensity, eventDetails: DataTableDensityChangeEventDetails) => void
}

/** Cycles row height between default, compact and relaxed. */
export function DataTableDensityToggle({
  value,
  onValueChange,
  variant = 'secondary',
  size = 'sm',
  ...props
}: DataTableDensityToggleProps) {
  return (
    <Button
      type="button"
      data-slot="data-table-density-toggle"
      variant={variant}
      size={size}
      {...mergeProps<typeof Button>(
        {
          onClick(event) {
            const next = DENSITY_CYCLE[(DENSITY_CYCLE.indexOf(value) + 1) % DENSITY_CYCLE.length]
            onValueChange(next, createChangeEventDetails('trigger-press', event))
          },
        },
        props,
      )}
    >
      <Rows size={14} weight="duotone" />
      <span>密度：{DENSITY_LABEL[value]}</span>
    </Button>
  )
}

export interface DataTableColumnToggleProps<TData extends RowData> extends ButtonProps {
  table: DataTableInstance<TData>
}

/** "Columns" button that opens a checklist for hiding columns. `className` goes on the button. */
export function DataTableColumnToggle<TData extends RowData>({
  table,
  variant = 'secondary',
  size = 'sm',
  ...props
}: DataTableColumnToggleProps<TData>) {
  const columns = table.getAllLeafColumns().filter((c) => c.getCanHide())
  if (columns.length === 0) return null
  const hiddenCount = columns.filter((c) => !c.getIsVisible()).length

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            data-slot="data-table-column-toggle"
            variant={variant}
            size={size}
            {...props}
          />
        }
      >
        <Columns size={14} weight="duotone" />
        <span>列设置</span>
        {hiddenCount > 0 && (
          <span className="rounded-full bg-glaze-accent-100 px-1.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-accent-700">
            -{hiddenCount}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent side="bottom" align="end" className="w-60 p-4">
        <PopoverHeader>
          <PopoverTitle>显示的列</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-2.5">
          {columns.map((col) => (
            <label
              key={col.id}
              className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
            >
              <Checkbox
                checked={col.getIsVisible()}
                onCheckedChange={(checked) => col.toggleVisibility(Boolean(checked))}
              />
              {getMeta(col)?.label ??
                (typeof col.columnDef.header === 'string' ? col.columnDef.header : col.id)}
            </label>
          ))}
          {hiddenCount > 0 && (
            <div className="border-t border-glaze-n50 pt-2">
              <button
                type="button"
                onClick={() => table.resetColumnVisibility()}
                className="cursor-pointer text-xs font-medium text-glaze-accent-700 hover:underline"
              >
                显示全部列
              </button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}

// ============================================================================
// Pagination
// ============================================================================

export interface DataTablePaginationProps<TData extends RowData> extends React.ComponentProps<'div'> {
  table: DataTableInstance<TData>
  /** Page size options */
  pageSizeOptions?: number[]
}

/** Pagination bar: row count, page size, page numbers. */
export function DataTablePagination<TData extends RowData>({
  table,
  pageSizeOptions = [5, 10, 20, 50],
  className,
  ...props
}: DataTablePaginationProps<TData>) {
  const total = table.getCoreRowModel().rows.length
  const filtered = table.getFilteredRowModel().rows.length
  const pageCount = Math.max(1, table.getPageCount())
  const { pageIndex, pageSize } = table.state.pagination
  const currentPage = pageIndex + 1
  const sizeItems = pageSizeOptions.map((n) => ({ value: String(n), label: `${n} 条` }))

  return (
    <div
      data-slot="data-table-pagination"
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-t border-glaze-n50 pt-3.5 text-xs text-glaze-n600',
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span>
          共 <strong className="font-bold text-glaze-n900">{filtered}</strong> 条
          {filtered !== total && <span className="text-glaze-n500">（总计 {total} 条）</span>}
        </span>
        <span className="text-glaze-n300">·</span>
        <span>
          第 <strong className="font-bold text-glaze-n900">{currentPage}</strong> / {pageCount} 页
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5">
          <span className="hidden text-xs text-glaze-n600 sm:inline">每页</span>
          <Select
            items={sizeItems}
            value={String(pageSize)}
            onValueChange={(v) => {
              const next = Number(v)
              if (!Number.isNaN(next)) table.setPagination({ pageIndex: 0, pageSize: next })
            }}
          >
            <SelectTrigger size="sm" aria-label="每页条数" className="w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sizeItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Pagination size="sm">
          <PaginationContent>
            <PaginationItem>
              <PaginationFirst
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.setPageIndex(0)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.previousPage()}
              />
            </PaginationItem>

            {getPaginationRange(currentPage, pageCount).map((p, i) => (
              <PaginationItem key={p === 'ellipsis' ? `el-${i}` : p}>
                {p === 'ellipsis' ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    isActive={p === currentPage}
                    onClick={() => table.setPageIndex(p - 1)}
                  >
                    {p}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}

            <PaginationItem>
              <PaginationNext
                disabled={!table.getCanNextPage()}
                onClick={() => table.nextPage()}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast
                disabled={!table.getCanNextPage()}
                onClick={() => table.setPageIndex(pageCount - 1)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}
```
