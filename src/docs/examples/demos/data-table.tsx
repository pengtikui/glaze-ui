import * as React from 'react'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import {
  createDataTableExpandColumn,
  createDataTableSelectColumn,
  createGlazeColumnHelper,
  DataTable,
  DataTableActions,
  DataTableColumnHeader,
  DataTableColumnToggle,
  DataTableDensityToggle,
  DataTableDescription,
  DataTableFacetFilter,
  DataTableHeader,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableTitle,
  DataTableToolbar,
  useDataTable,
} from '@/components/ui/data-table'
import type { TableDensity } from '@/components/ui/table'
import type { ComponentDemoGroup } from '@/docs/examples/types'

interface TableDemoRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}

const TABLE_DEMO_HELPER = createGlazeColumnHelper<TableDemoRow>()

const TABLE_DEMO_DATA: TableDemoRow[] = [
  { id: 's1', service: 'API Gateway Edge', region: '华东 · 上海', latency: 18, status: 'normal' as const, statusLabel: '运行中', uptime: '99.99%', notes: 'HTTP/3 QUIC 已开启，42 个边缘接入点全部健康。' },
  { id: 's2', service: 'Auth & SSO Core', region: '多活集群', latency: 24, status: 'normal' as const, statusLabel: '运行中', uptime: '100.0%', notes: 'SAML 2.0 与 OIDC 会话平均签发耗时 11ms。' },
  { id: 's3', service: 'Billing Reconciler', region: '华北 · 北京', latency: 86, status: 'warning' as const, statusLabel: '高负载', uptime: '99.82%', notes: '月末出账批处理队列峰值，已触发自动扩容。' },
  { id: 's4', service: 'Realtime Telemetry', region: '新加坡', latency: 31, status: 'info' as const, statusLabel: '灰度中', uptime: '99.95%', notes: 'v4.12 压缩管道正在 20% 流量金丝雀验证。' },
  { id: 's5', service: 'Search Indexer', region: '华南 · 深圳', latency: 42, status: 'normal' as const, statusLabel: '运行中', uptime: '99.94%', notes: '增量索引延迟 < 800ms，缓存命中率 94.6%。' },
  { id: 's6', service: 'AI Insight Worker', region: '华东 · 上海', latency: 64, status: 'info' as const, statusLabel: '灰度中', uptime: '99.91%', notes: '8 × H100 推理池批处理吞吐稳定。' },
]

const TABLE_DEMO_COLUMNS = TABLE_DEMO_HELPER.columns([
  TABLE_DEMO_HELPER.accessor('service', {
    header: '服务名称',
    meta: { label: '服务名称' },
    cell: (info) => <span className="font-medium text-glaze-n900">{info.getValue()}</span>,
  }),
  TABLE_DEMO_HELPER.accessor('region', {
    header: '区域',
    meta: { label: '区域' },
    cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
  }),
  TABLE_DEMO_HELPER.accessor('latency', {
    header: 'P99 延迟',
    meta: { label: 'P99 延迟', numeric: true },
    cell: (info) => <span>{info.getValue()} ms</span>,
  }),
  TABLE_DEMO_HELPER.accessor('status', {
    header: '状态',
    meta: { label: '状态' },
    cell: ({ row }) => <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>,
  }),
  TABLE_DEMO_HELPER.accessor('uptime', {
    header: '可用率',
    meta: { label: '可用率', numeric: true },
  }),
])

const TABLE_DEMO_SHOWCASE_COLUMNS = [
  createDataTableExpandColumn<TableDemoRow>(),
  createDataTableSelectColumn<TableDemoRow>(),
  ...TABLE_DEMO_COLUMNS.slice(0, 4),
]

function DataTableShowcaseDemo() {
  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  const table = useDataTable({
    data: TABLE_DEMO_DATA,
    columns: TABLE_DEMO_SHOWCASE_COLUMNS,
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
        <DataTableSearch table={table} placeholder="搜索服务或区域…" />
        <DataTableFacetFilter
          table={table}
          columnId="status"
          options={[
            { value: 'normal', label: '运行中' },
            { value: 'info', label: '灰度中' },
            { value: 'warning', label: '高负载' },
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
            <strong className="text-glaze-n900">运行备注：</strong>
            {row.original.notes}
          </div>
        )}
      />
      <DataTablePagination table={table} pageSizeOptions={[4, 6]} />
      <ActionBar position="floating" scope="container" open={selectedCount > 0}>
        <ActionBarCount count={selectedCount}>已选 {selectedCount} 条</ActionBarCount>
        <ActionBarActions>
          <Button size="sm" variant="dark-surface" onClick={() => table.setRowSelection({})}>
            巡检
          </Button>
          <ActionBarDismiss onClick={() => table.setRowSelection({})}>取消选择</ActionBarDismiss>
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}

const TABLE_DEMO_COMPACT_DATA = TABLE_DEMO_DATA.slice(0, 4)

function DataTableCompactDemo() {
  const table = useDataTable({
    data: TABLE_DEMO_COMPACT_DATA,
    columns: TABLE_DEMO_COLUMNS,
    getRowId: (r) => r.id,
    manualPagination: true,
  })
  return (
    <div className="w-full">
      <DataTable table={table} density="compact" striped />
    </div>
  )
}

function DataTableHeaderRowClickDemo() {
  const [selectedRow, setSelectedRow] = React.useState<string | null>(null)
  const columns = React.useMemo(
    () =>
      TABLE_DEMO_HELPER.columns([
        TABLE_DEMO_HELPER.accessor('service', {
          header: ({ column }) => <DataTableColumnHeader column={column}>服务名称</DataTableColumnHeader>,
        }),
        TABLE_DEMO_HELPER.accessor('region', { header: '区域' }),
        TABLE_DEMO_HELPER.accessor('latency', {
          header: ({ column }) => <DataTableColumnHeader column={column}>P99 延迟</DataTableColumnHeader>,
          meta: { numeric: true },
          cell: (info) => `${info.getValue()} ms`,
        }),
        TABLE_DEMO_HELPER.accessor('status', {
          header: '状态',
          cell: ({ row }) => (
            <StatusPill status={row.original.status} size="sm">{row.original.statusLabel}</StatusPill>
          ),
        }),
      ]),
    [],
  )
  const table = useDataTable({ data: TABLE_DEMO_DATA, columns, manualPagination: true })

  return (
    <div className="flex w-full flex-col gap-3">
      <DataTableHeader>
        <div>
          <DataTableTitle>核心服务列表</DataTableTitle>
          <DataTableDescription>
            {selectedRow ? `当前点击行：${selectedRow}` : '点击任意行查看详情'}
          </DataTableDescription>
        </div>
        <DataTableActions>
          <Button size="sm" variant="secondary" onClick={() => setSelectedRow(null)}>重置选中</Button>
        </DataTableActions>
      </DataTableHeader>
      <DataTable
        table={table}
        stickyHeader
        className="[&_[data-slot=table-container]]:max-h-56"
        onRowClick={(row) => setSelectedRow(`${row.service}（${row.region}）`)}
      />
    </div>
  )
}

function DataTableLoadingEmptyDemo() {
  const [mode, setMode] = React.useState<'loading' | 'empty'>('loading')
  const columns = React.useMemo(
    () =>
      TABLE_DEMO_HELPER.columns([
        TABLE_DEMO_HELPER.accessor('service', { header: '服务名称' }),
        TABLE_DEMO_HELPER.accessor('region', { header: '区域' }),
        TABLE_DEMO_HELPER.accessor('latency', { header: '延迟', meta: { numeric: true } }),
      ]),
    [],
  )
  const table = useDataTable({ data: [], columns, manualPagination: true })

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center gap-2">
        <SegmentedControl
          size="sm"
          value={mode}
          onValueChange={(v) => setMode(v as 'loading' | 'empty')}
          options={[
            { value: 'loading', label: '加载骨架屏' },
            { value: 'empty', label: '自定义空态' },
          ]}
        />
      </div>
      <DataTable
        table={table}
        loading={mode === 'loading'}
        empty={
          <div className="flex flex-col items-center gap-1 py-6 text-center">
            <span className="text-sm font-semibold text-glaze-n900">暂无告警服务</span>
            <span className="text-xs text-glaze-n600">当前筛选条件下没有需要处理的实例</span>
          </div>
        }
      />
    </div>
  )
}

const ROW_TYPE_CODE = `interface ServiceRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}`

const ROWS_CODE = `const rows: ServiceRow[] = [
  { id: 's1', service: 'API Gateway Edge', region: '华东 · 上海', latency: 18, status: 'normal', statusLabel: '运行中', uptime: '99.99%', notes: 'HTTP/3 QUIC 已开启，42 个边缘接入点全部健康。' },
  { id: 's2', service: 'Auth & SSO Core', region: '多活集群', latency: 24, status: 'normal', statusLabel: '运行中', uptime: '100.0%', notes: 'SAML 2.0 与 OIDC 会话平均签发耗时 11ms。' },
  { id: 's3', service: 'Billing Reconciler', region: '华北 · 北京', latency: 86, status: 'warning', statusLabel: '高负载', uptime: '99.82%', notes: '月末出账批处理队列峰值，已触发自动扩容。' },
  { id: 's4', service: 'Realtime Telemetry', region: '新加坡', latency: 31, status: 'info', statusLabel: '灰度中', uptime: '99.95%', notes: 'v4.12 压缩管道正在 20% 流量金丝雀验证。' },
  { id: 's5', service: 'Search Indexer', region: '华南 · 深圳', latency: 42, status: 'normal', statusLabel: '运行中', uptime: '99.94%', notes: '增量索引延迟 < 800ms，缓存命中率 94.6%。' },
  { id: 's6', service: 'AI Insight Worker', region: '华东 · 上海', latency: 64, status: 'info', statusLabel: '灰度中', uptime: '99.91%', notes: '8 × H100 推理池批处理吞吐稳定。' },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    minHeight: 360,
    render: () => <DataTableShowcaseDemo />,
    code: `import * as React from 'react'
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

${ROW_TYPE_CODE}

${ROWS_CODE}

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = [
  createDataTableExpandColumn<ServiceRow>(),
  createDataTableSelectColumn<ServiceRow>(),
  ...helper.columns([
    helper.accessor('service', {
      header: '服务名称',
      meta: { label: '服务名称' },
      cell: (info) => <span className="font-medium text-glaze-n900">{info.getValue()}</span>,
    }),
    helper.accessor('region', {
      header: '区域',
      meta: { label: '区域' },
      cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
    }),
    helper.accessor('latency', {
      header: 'P99 延迟',
      meta: { label: 'P99 延迟', numeric: true },
      cell: (info) => <span>{info.getValue()} ms</span>,
    }),
    helper.accessor('status', {
      header: '状态',
      meta: { label: '状态' },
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
        <DataTableSearch table={table} placeholder="搜索服务或区域…" />
        <DataTableFacetFilter
          table={table}
          columnId="status"
          options={[
            { value: 'normal', label: '运行中' },
            { value: 'info', label: '灰度中' },
            { value: 'warning', label: '高负载' },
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
            <strong className="text-glaze-n900">运行备注：</strong>
            {row.original.notes}
          </div>
        )}
      />
      <DataTablePagination table={table} pageSizeOptions={[4, 6]} />
      <ActionBar position="floating" scope="container" open={selectedCount > 0}>
        <ActionBarCount count={selectedCount}>已选 {selectedCount} 条</ActionBarCount>
        <ActionBarActions>
          <Button size="sm" variant="dark-surface" onClick={() => table.setRowSelection({})}>
            巡检
          </Button>
          <ActionBarDismiss onClick={() => table.setRowSelection({})}>取消选择</ActionBarDismiss>
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'compact',
      title: '只要表格',
      description: '不放工具栏和分页；manualPagination 设为 true 显示全部行。',
      align: 'start',
      render: () => <DataTableCompactDemo />,
      code: `import { createGlazeColumnHelper, DataTable, useDataTable } from '@/components/ui/data-table'
import { StatusPill } from '@/components/ui/status-pill'

${ROW_TYPE_CODE}

${ROWS_CODE}

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = helper.columns([
  helper.accessor('service', {
    header: '服务名称',
    cell: (info) => <span className="font-medium text-glaze-n900">{info.getValue()}</span>,
  }),
  helper.accessor('region', {
    header: '区域',
    cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
  }),
  helper.accessor('latency', {
    header: 'P99 延迟',
    meta: { numeric: true },
    cell: (info) => <span>{info.getValue()} ms</span>,
  }),
  helper.accessor('status', {
    header: '状态',
    cell: ({ row }) => <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>,
  }),
  helper.accessor('uptime', { header: '可用率', meta: { numeric: true } }),
])

export function Example() {
  const table = useDataTable({
    data: rows,
    columns,
    getRowId: (r) => r.id,
    manualPagination: true,
  })
  return <DataTable table={table} density="compact" striped />
}`,
    },
    {
      id: 'header-and-row-click',
      title: '标题栏、排序表头、吸顶与行点击',
      description: '组合 DataTableHeader / DataTableTitle / DataTableDescription / DataTableActions，支持 DataTableColumnHeader 排序、stickyHeader 与 onRowClick。',
      align: 'start',
      render: () => <DataTableHeaderRowClickDemo />,
      code: `import * as React from 'react'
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

${ROW_TYPE_CODE}

${ROWS_CODE}

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = helper.columns([
  helper.accessor('service', {
    header: ({ column }) => <DataTableColumnHeader column={column}>服务名称</DataTableColumnHeader>,
  }),
  helper.accessor('region', { header: '区域' }),
  helper.accessor('latency', {
    header: ({ column }) => <DataTableColumnHeader column={column}>P99 延迟</DataTableColumnHeader>,
    meta: { numeric: true },
    cell: (info) => \`\${info.getValue()} ms\`,
  }),
  helper.accessor('status', {
    header: '状态',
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
          <DataTableTitle>核心服务列表</DataTableTitle>
          <DataTableDescription>
            {selectedRow ? \`当前点击行：\${selectedRow}\` : '点击任意行查看详情'}
          </DataTableDescription>
        </div>
        <DataTableActions>
          <Button size="sm" variant="secondary" onClick={() => setSelectedRow(null)}>重置选中</Button>
        </DataTableActions>
      </DataTableHeader>
      <DataTable
        table={table}
        stickyHeader
        className="[&_[data-slot=table-container]]:max-h-56"
        onRowClick={(row) => setSelectedRow(\`\${row.service}（\${row.region}）\`)}
      />
    </div>
  )
}`,
    },
    {
      id: 'loading-and-empty',
      title: '加载骨架屏与自定义空态',
      description: 'loading 显示骨架行，empty 定制无数据时的占位视图。',
      align: 'start',
      render: () => <DataTableLoadingEmptyDemo />,
      code: `import * as React from 'react'
import { createGlazeColumnHelper, DataTable, useDataTable } from '@/components/ui/data-table'
import { SegmentedControl } from '@/components/ui/segmented-control'

${ROW_TYPE_CODE}

// Nothing to show: the table renders skeleton rows while loading, then the empty state
const rows: ServiceRow[] = []

const helper = createGlazeColumnHelper<ServiceRow>()

const columns = helper.columns([
  helper.accessor('service', { header: '服务名称' }),
  helper.accessor('region', { header: '区域' }),
  helper.accessor('latency', { header: '延迟', meta: { numeric: true } }),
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
          { value: 'loading', label: '加载骨架屏' },
          { value: 'empty', label: '自定义空态' },
        ]}
      />
      <DataTable
        table={table}
        loading={mode === 'loading'}
        empty={
          <div className="flex flex-col items-center gap-1 py-6 text-center">
            <span className="text-sm font-semibold text-glaze-n900">暂无告警服务</span>
            <span className="text-xs text-glaze-n600">当前筛选条件下没有需要处理的实例</span>
          </div>
        }
      />
    </div>
  )
}`,
    },
  ],
}

export default demo
