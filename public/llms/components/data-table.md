# DataTable (数据表格)

> 带排序、搜索、筛选、多选和分页的表格，基于 TanStack Table。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/data-table
```

- **Registry JSON**: `/r/data-table.json`
- **Import Path**: `@/components/ui/data-table`
- **Exports**: `createGlazeColumnHelper`, `useDataTable`, `createDataTableSelectColumn`, `createDataTableExpandColumn`, `DataTable`, `DataTableColumnHeader`, `DataTableEmpty`, `DataTableHeader`, `DataTableTitle`, `DataTableDescription`, `DataTableActions`, `DataTableToolbar`, `DataTableSearch`, `DataTableFacetFilter`, `DataTableResetFilters`, `DataTableDensityToggle`, `DataTableColumnToggle`, `DataTableSelectionBar`, `DataTablePagination`
- **NPM Dependencies**: `@phosphor-icons/react`, `@tanstack/react-table`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/checkbox`, `@glaze/input`, `@glaze/motion`, `@glaze/popover`, `@glaze/segmented-control`, `@glaze/select`, `@glaze/style`, `@glaze/table`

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
| `table` | `DataTableInstance<TData>` | — | useDataTable 返回的表格实例 |
| `density?` | `TableDensity` | `'comfortable'` | 行高 |
| `stickyHeader?` | `boolean` | `false` | 表头吸顶 |
| `striped?` | `boolean` | `false` | 隔行底色 |
| `loading?` | `boolean` | `false` | 显示骨架行 |
| `onRowClick?` | `(row: TData) => void` | — | 点击行（点到行内按钮、链接、复选框时不触发） |
| `renderSubComponent?` | `(row: DataTableRow<TData>) => React.ReactNode` | — | 行展开后的详情内容，配合 createDataTableExpandColumn 使用 |
| `empty?` | `React.ReactNode` | — | 没有数据时显示的内容，默认是 DataTableEmpty |

### DataTableColumnHeader

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `column` | `Column<GlazeTableFeatures, TData, any>` | — | — |

### DataTableEmpty

Extends: `Omit<React.ComponentProps<'div'>, 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `React.ReactNode` | `'没有匹配的数据'` | — |
| `description?` | `React.ReactNode` | `'换个关键字或筛选条件试试'` | — |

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
| `columnId` | `string` | — | 要筛选的列 |
| `options` | `SegmentedOption<string>[]` | — | — |
| `allLabel?` | `React.ReactNode` | `'全部'` | 「全部」选项的文字 |

### DataTableResetFilters

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |

### DataTableDensityToggle

Extends: `Omit<ButtonProps, 'value' | 'onClick'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `TableDensity` | — | — |
| `onValueChange` | `(density: TableDensity) => void` | — | — |

### DataTableColumnToggle

Extends: `ButtonProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |

### DataTableSelectionBar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |

### DataTablePagination

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `DataTableInstance<TData>` | — | — |
| `pageSizeOptions?` | `number[]` | `[5, 10, 20, 50]` | 每页条数的选项 |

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
| `data-density` | 表格密度（compact | comfortable | spacious） |
| `data-state` | 勾选的行为 selected |

### CSS Variables

- `--radius-tile`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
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
  CaretDoubleLeft,
  CaretDoubleRight,
  CaretDown,
  CaretLeft,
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
import { Input } from '@/components/ui/input'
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableDensity,
} from '@/components/ui/table'
import { PRESS_CLASS } from '@/lib/motion'

export interface DataTableProps<TData extends RowData>
  extends Omit<React.ComponentProps<'table'>, 'children'> {
  /** useDataTable 返回的表格实例 */
  table: DataTableInstance<TData>
  /** 行高 */
  density?: TableDensity
  /** 表头吸顶 */
  stickyHeader?: boolean
  /** 隔行底色 */
  striped?: boolean
  /** 显示骨架行 */
  loading?: boolean
  /** 点击行（点到行内按钮、链接、复选框时不触发） */
  onRowClick?: (row: TData) => void
  /** 行展开后的详情内容，配合 createDataTableExpandColumn 使用 */
  renderSubComponent?: (row: DataTableRow<TData>) => React.ReactNode
  /** 没有数据时显示的内容，默认是 DataTableEmpty */
  empty?: React.ReactNode
}

// ============================================================================
// TanStack Table 功能集与类型
// ============================================================================

export interface GlazeColumnMeta {
  /** 表头和单元格的对齐方式 */
  align?: 'left' | 'center' | 'right'
  /** 列设置里显示的列名 */
  label?: string
  /** 加在表头 <th> 上 */
  headerClassName?: string
  /** 加在每个 <td> 上 */
  cellClassName?: string
  /** 数字列：右对齐、等宽数字 */
  numeric?: boolean
}

/** DataTable 用到的 TanStack Table 功能：排序、全局与列筛选、分页、多选、展开、列显隐。 */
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

/** 绑定了 glazeTableFeatures 的列定义工具。 */
export function createGlazeColumnHelper<TData extends RowData>() {
  return createColumnHelper<GlazeTableFeatures, TData>()
}

/** `useTable` 加上 glazeTableFeatures；参数和返回值都是 TanStack Table 的。 */
export function useDataTable<TData extends RowData>(
  options: DataTableOptions<TData>,
): DataTableInstance<TData> {
  return useTable<GlazeTableFeatures, TData>({ features: glazeTableFeatures, ...options })
}

/** 勾选列：表头全选当前页，每行一个复选框。 */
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

/** 展开列：每行一个展开按钮。表格选项里还要传 `getRowCanExpand`。 */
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
            'inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-glaze-n600 transition-colors hover:bg-glaze-n150 hover:text-glaze-n900',
            isOpen && 'bg-glaze-periwinkle-50 text-glaze-periwinkle-700',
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
// DataTable：表头、表体、空状态
// ============================================================================

/** 表格本体：用 Table 部件渲染 `table` 的表头和当前页的行。 */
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
              return (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  className={cn(getAlignClass(meta), meta?.headerClassName)}
                >
                  {header.isPlaceholder ? null : (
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
                  <div className="h-4 w-full max-w-36 animate-pulse rounded-full bg-glaze-n150" />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : rows.length === 0 ? (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={columnCount} className="py-12 text-center">
              {empty ?? (
                <DataTableEmpty>
                  {hasActiveFilters(table) && (
                    <Button
                      type="button"
                      size="sm"
                      variant="soft"
                      hue="periwinkle"
                      onClick={() => resetFilters(table)}
                    >
                      重置筛选
                    </Button>
                  )}
                </DataTableEmpty>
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

/** 表头文字；列可排序时是一个切换排序的按钮。 */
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
      onClick={column.getToggleSortingHandler()}
      className={cn(
        'group inline-flex cursor-pointer items-center gap-1 rounded-full py-0.5 text-[12px] font-semibold transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        alignRight && 'flex-row-reverse',
        sorted ? 'text-glaze-periwinkle-900' : 'text-glaze-n600 hover:text-glaze-n900',
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <span
        className={cn(
          'inline-flex shrink-0 transition-colors',
          sorted ? 'text-glaze-periwinkle-700' : 'text-glaze-n300 group-hover:text-glaze-n500',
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

export interface DataTableEmptyProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  title?: React.ReactNode
  description?: React.ReactNode
}

/** 空状态，children 放操作按钮。 */
export function DataTableEmpty({
  title = '没有匹配的数据',
  description = '换个关键字或筛选条件试试',
  className,
  children,
  ...props
}: DataTableEmptyProps) {
  return (
    <div
      data-slot="data-table-empty"
      className={cn('mx-auto flex max-w-sm flex-col items-center gap-2 text-center', className)}
      {...props}
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-glaze-n25 text-glaze-n500">
        <FadersHorizontal size={18} weight="duotone" />
      </span>
      <span className="font-glaze-display text-[15px] font-semibold text-glaze-n900">{title}</span>
      {description && <span className="text-[12px] text-glaze-n600">{description}</span>}
      <div className="mt-1 flex items-center gap-2 empty:hidden">{children}</div>
    </div>
  )
}

// ============================================================================
// 标题区
// ============================================================================

/** 标题区。DataTableActions 放在右侧。 */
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
        'm-0 font-glaze-display text-[22px] leading-7 font-semibold text-glaze-n900',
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
      className={cn('m-0 text-[14px] text-glaze-n600', className)}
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
// 工具栏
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

/** 全局搜索框。 */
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
          className="absolute top-1/2 right-2.5 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-glaze-n500 hover:bg-glaze-n100 hover:text-glaze-n900"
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
  /** 要筛选的列 */
  columnId: string
  options: SegmentedOption<string>[]
  /** 「全部」选项的文字 */
  allLabel?: React.ReactNode
}

const FACET_ALL = '__all__'

/** 按某一列筛选的分段选择，第一项是「全部」。 */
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

/** 有筛选条件时出现的「重置筛选」按钮。 */
export function DataTableResetFilters<TData extends RowData>({
  table,
  className,
  children,
  onClick,
  ...props
}: DataTableResetFiltersProps<TData>) {
  if (!hasActiveFilters(table)) return null
  return (
    <button
      type="button"
      data-slot="data-table-reset-filters"
      onClick={(e) => {
        onClick?.(e)
        resetFilters(table)
      }}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-glaze-n50 px-3 text-[12px] font-semibold text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      {...props}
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

export interface DataTableDensityToggleProps extends Omit<ButtonProps, 'value' | 'onClick'> {
  value: TableDensity
  onValueChange: (density: TableDensity) => void
}

/** 在标准、紧凑、宽松之间轮换行高。 */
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
      onClick={() =>
        onValueChange(DENSITY_CYCLE[(DENSITY_CYCLE.indexOf(value) + 1) % DENSITY_CYCLE.length])
      }
      {...props}
    >
      <Rows size={14} weight="duotone" />
      <span>密度：{DENSITY_LABEL[value]}</span>
    </Button>
  )
}

export interface DataTableColumnToggleProps<TData extends RowData> extends ButtonProps {
  table: DataTableInstance<TData>
}

/** 「列设置」按钮，弹出可隐藏列的勾选列表。`className` 加在按钮上。 */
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
          <span className="rounded-full bg-glaze-periwinkle-100 px-1.5 py-0.5 font-glaze-mono text-[12px] font-semibold text-glaze-periwinkle-700">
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
              className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-glaze-n900 select-none"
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
                className="cursor-pointer text-[12px] font-semibold text-glaze-periwinkle-700 hover:underline"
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

export interface DataTableSelectionBarProps<TData extends RowData> extends React.ComponentProps<'div'> {
  table: DataTableInstance<TData>
}

/** 勾选了行时出现的批量操作条，children 放操作按钮。 */
export function DataTableSelectionBar<TData extends RowData>({
  table,
  className,
  children,
  ...props
}: DataTableSelectionBarProps<TData>) {
  const count = table.getFilteredSelectedRowModel().rows.length
  if (count === 0) return null
  return (
    <div
      data-slot="data-table-selection-bar"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2.5 rounded-inner bg-glaze-periwinkle-50 px-4 py-2.5',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-glaze-periwinkle-700 px-2 font-glaze-mono text-[12px] font-semibold text-glaze-on-inverse">
          {count}
        </span>
        <span className="text-[14px] font-bold text-glaze-periwinkle-900">已选 {count} 条</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {children}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => table.setRowSelection({})}
          className="text-glaze-periwinkle-700 hover:bg-glaze-periwinkle-100 hover:text-glaze-periwinkle-900"
        >
          取消选择
        </Button>
      </div>
    </div>
  )
}

// ============================================================================
// 分页
// ============================================================================

function getVisiblePageNumbers(pageIndex: number, pageCount: number): (number | 'ellipsis')[] {
  if (pageCount <= 5) {
    return Array.from({ length: pageCount }, (_, i) => i)
  }
  const pages: (number | 'ellipsis')[] = [0]
  if (pageIndex > 2) pages.push('ellipsis')
  const start = Math.max(1, pageIndex - 1)
  const end = Math.min(pageCount - 2, pageIndex + 1)
  for (let i = start; i <= end; i++) pages.push(i)
  if (pageIndex < pageCount - 3) pages.push('ellipsis')
  pages.push(pageCount - 1)
  return pages
}

const PAGE_BUTTON_CLASS = cn(
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900 disabled:pointer-events-none disabled:opacity-40',
  PRESS_CLASS,
)

export interface DataTablePaginationProps<TData extends RowData> extends React.ComponentProps<'div'> {
  table: DataTableInstance<TData>
  /** 每页条数的选项 */
  pageSizeOptions?: number[]
}

/** 分页栏：条数、每页条数、页码。 */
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
  const sizeItems = pageSizeOptions.map((n) => ({ value: String(n), label: `${n} 条` }))

  return (
    <div
      data-slot="data-table-pagination"
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-t border-glaze-n50 pt-3.5 text-[12px] text-glaze-n600',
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
          第 <strong className="font-bold text-glaze-n900">{pageIndex + 1}</strong> / {pageCount} 页
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5">
          <span className="hidden text-[12px] text-glaze-n600 sm:inline">每页</span>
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

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="首页"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.setPageIndex(0)}
            className={PAGE_BUTTON_CLASS}
          >
            <CaretDoubleLeft size={14} weight="bold" />
          </button>
          <button
            type="button"
            aria-label="上一页"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
            className={PAGE_BUTTON_CLASS}
          >
            <CaretLeft size={14} weight="bold" />
          </button>

          {getVisiblePageNumbers(pageIndex, pageCount).map((p, i) =>
            p === 'ellipsis' ? (
              <span key={`el-${i}`} className="px-1.5 text-[12px] text-glaze-n600">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-current={p === pageIndex ? 'page' : undefined}
                onClick={() => table.setPageIndex(p)}
                className={cn(
                  'inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-full px-2 font-glaze-mono text-[12px] font-semibold transition-colors',
                  p === pageIndex
                    ? 'bg-glaze-inverse text-glaze-on-inverse'
                    : 'bg-transparent text-glaze-n700 hover:bg-glaze-n50 hover:text-glaze-n900',
                )}
              >
                {p + 1}
              </button>
            ),
          )}

          <button
            type="button"
            aria-label="下一页"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
            className={PAGE_BUTTON_CLASS}
          >
            <CaretRight size={14} weight="bold" />
          </button>
          <button
            type="button"
            aria-label="末页"
            disabled={!table.getCanNextPage()}
            onClick={() => table.setPageIndex(pageCount - 1)}
            className={PAGE_BUTTON_CLASS}
          >
            <CaretDoubleRight size={14} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  )
}
```
