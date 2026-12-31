import * as React from 'react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  createGlazeColumnHelper,
  DataTable,
  DataTableActions,
  DataTableColumnToggle,
  DataTableDensityToggle,
  DataTableFacetFilter,
  DataTableHeader,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableTitle,
  DataTableToolbar,
  useDataTable,
  type DataTableColumnDef,
} from '@/components/ui/data-table'
import { HueTag } from '@/components/ui/hue-tag'
import { Progress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import type { TableDensity } from '@/components/ui/table'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, Status, TileTone } from '@/lib/tokens'

export type TaskFilterState = 'all' | 'doing' | 'done' | 'risk' | 'todo'

export interface DataTableRow {
  id: string
  name: string
  group: string
  groupHue: Hue
  owner: string
  ownerAvatar: string
  ownerHue: Hue
  progress: number
  stateKey: Exclude<TaskFilterState, 'all'>
  stateLabel: string
  status: Status
  updatedAt: string
}

export interface DataTableCardProps extends CardTileProps<'l' | 'f'> {
  /** Table heading, also used in the search placeholder */
  title: string
  /** Rows of the table: 6 per page, 4 in `l`, where the group and update time columns start hidden */
  rows: DataTableRow[]
  /** Choices of the state filter, the 'all' entry labels the unfiltered state */
  filterOptions?: { value: TaskFilterState; label: string }[]
  /** Card background */
  tone?: TileTone
  /** Content on the right side of the header, omit to hide */
  headerAction?: React.ReactNode
}

const columnHelper = createGlazeColumnHelper<DataTableRow>()

export function DataTableCard({
  title,
  rows,
  filterOptions = [
    { value: 'all', label: '全部' },
    { value: 'doing', label: '进行中' },
    { value: 'done', label: '已完成' },
  ],
  tone = 'white',
  headerAction,
  size = 'f',
  className,
  ...props
}: DataTableCardProps) {
  const columns = React.useMemo(
    () =>
      [
        columnHelper.accessor('name', {
          header: '名称',
          meta: { label: '名称' },
          cell: (ctx) => <span className="font-semibold text-(--tile-ink)">{ctx.getValue()}</span>,
        }),
        columnHelper.accessor('group', {
          header: '分组',
          meta: { label: '分组' },
          cell: (ctx) => (
            <HueTag hue={ctx.row.original.groupHue}>{ctx.getValue()}</HueTag>
          ),
        }),
        columnHelper.accessor('owner', {
          header: '负责人',
          meta: { label: '负责人' },
          cell: (ctx) => (
            <span className="inline-flex items-center gap-2">
              <Avatar hue={ctx.row.original.ownerHue} size="xs"><AvatarFallback>{ctx.row.original.ownerAvatar}</AvatarFallback></Avatar>
              <span>{ctx.getValue()}</span>
            </span>
          ),
        }),
        columnHelper.accessor('progress', {
          header: '进度',
          meta: { label: '进度', numeric: true },
          cell: (ctx) => (
            <span className={cn('flex items-center gap-2.5', size === 'l' ? 'min-w-24' : 'min-w-36')}>
              <Progress
                aria-label={ctx.row.original.name}
                value={ctx.getValue()}
                hue="periwinkle"
                size="sm"
                className="flex-1"
              />
              <span className="w-9 text-end text-sm tabular-nums text-(--tile-soft)">
                {ctx.getValue()}%
              </span>
            </span>
          ),
        }),
        columnHelper.accessor('stateKey', {
          header: '状态',
          meta: { label: '状态' },
          filterFn: 'equalsString',
          cell: (ctx) => (
            <StatusPill status={ctx.row.original.status}>
              {ctx.row.original.stateLabel}
            </StatusPill>
          ),
        }),
        columnHelper.accessor('updatedAt', {
          header: '更新时间',
          meta: { label: '更新时间', align: 'right' },
          cell: (ctx) => <span className="text-(--tile-soft)">{ctx.getValue()}</span>,
        }),
      ] as DataTableColumnDef<DataTableRow, unknown>[],
    [size],
  )

  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  const pageSize = size === 'l' ? 4 : 6
  const table = useDataTable({
    data: rows,
    columns,
    initialState: {
      pagination: { pageIndex: 0, pageSize },
      // `l` is half as wide: the group and the update time start hidden and stay in the column menu
      columnVisibility: size === 'l' ? { group: false, updatedAt: false } : {},
    },
  })

  return (
    <Tile size={size} tone={tone} className={cn('min-w-0 justify-start gap-4 sm:px-7', className)} data-slot="data-table-card" {...props}>
      <DataTableHeader>
        <DataTableTitle>{title}</DataTableTitle>
        {headerAction && <DataTableActions>{headerAction}</DataTableActions>}
      </DataTableHeader>
      <DataTableToolbar>
        <DataTableSearch table={table} placeholder={`搜索 ${title}…`} className={size === 'l' ? 'max-w-40' : undefined} />
        <DataTableFacetFilter
          table={table}
          columnId="stateKey"
          allLabel={filterOptions.find((o) => o.value === 'all')?.label ?? '全部'}
          options={filterOptions
            .filter((o) => o.value !== 'all')
            .map((o) => ({ value: o.value, label: o.label }))}
        />
        <DataTableResetFilters table={table} />
        <div className="ms-auto flex flex-wrap items-center gap-2">
          {size !== 'l' && <DataTableDensityToggle value={density} onValueChange={setDensity} />}
          <DataTableColumnToggle table={table} />
        </div>
      </DataTableToolbar>
      <DataTable table={table} density={density} className={size === 'l' ? 'min-w-120' : undefined} />
      {rows.length > pageSize && <DataTablePagination table={table} />}
    </Tile>
  )
}
