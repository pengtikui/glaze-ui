import * as React from 'react'
import { EyeIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  createGlazeColumnHelper,
  DataTable,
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
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { HueTag } from '@/components/ui/hue-tag'
import { JsonViewer } from '@/components/ui/json-viewer'
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { Hue, Status } from '@/lib/tokens'

export interface AuditEvent {
  /** Unique event ID */
  id: string
  /** Recorded time */
  time: string
  /** Actor */
  actor: string
  /** Action identifier */
  action: string
  /** Target resource */
  resource: string
  /** Event category key */
  category: string
  /** Event category display name */
  categoryLabel: string
  /** Result status */
  status: Status
  /** Result display text */
  statusLabel: string
  /** Source IP */
  ip: string
  /** Request payload details */
  payload: Record<string, unknown>
}

export interface AuditLogBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Audit events */
  events?: AuditEvent[]
  /** Default rows per page */
  pageSize?: number
  /** Called with the event when its row or details button is clicked */
  onSelectEvent?: (event: AuditEvent) => void
}

const CATEGORY_HUES: Record<string, Hue> = {
  auth: 'lilac',
  deploy: 'sky',
  billing: 'mint',
}

const DEFAULT_EVENTS: AuditEvent[] = [
  {
    id: 'evt-9041',
    time: '14:28:12',
    actor: '林知微',
    action: 'apikey.revoke',
    resource: 'key_prod_8a2f',
    category: 'auth',
    categoryLabel: '安全',
    status: 'normal',
    statusLabel: '成功',
    ip: '10.20.4.18',
    payload: { keyId: 'key_prod_8a2f', reason: 'quarterly_rotation', revokedBy: 'lin@acme.dev' },
  },
  {
    id: 'evt-9040',
    time: '14:15:04',
    actor: '陈序',
    action: 'release.promote',
    resource: 'gateway-edge@v4.12',
    category: 'deploy',
    categoryLabel: '发布',
    status: 'normal',
    statusLabel: '成功',
    ip: '10.20.9.42',
    payload: { service: 'gateway-edge', version: 'v4.12.0', trafficPct: 100, region: 'cn-sh' },
  },
  {
    id: 'evt-9039',
    time: '13:52:47',
    actor: '自动化代理',
    action: 'db.index.create',
    resource: 'orders.idx_tenant',
    category: 'deploy',
    categoryLabel: '发布',
    status: 'warning',
    statusLabel: '拦截',
    ip: '10.20.1.7',
    payload: { table: 'orders', blockedBy: 'high_risk_policy', requiresApproval: true },
  },
  {
    id: 'evt-9038',
    time: '12:40:19',
    actor: '周砚',
    action: 'billing.plan.upgrade',
    resource: 'org_acme_pro',
    category: 'billing',
    categoryLabel: '账单',
    status: 'normal',
    statusLabel: '成功',
    ip: '10.20.4.61',
    payload: { from: 'starter', to: 'pro', seats: 25, monthlyCny: 2400 },
  },
  {
    id: 'evt-9037',
    time: '11:09:33',
    actor: '未知客户端',
    action: 'auth.sso.login',
    resource: 'saml_idp_01',
    category: 'auth',
    categoryLabel: '安全',
    status: 'error',
    statusLabel: '失败',
    ip: '198.51.100.44',
    payload: { provider: 'okta', errorCode: 'INVALID_ASSERTION', attempts: 3 },
  },
]

const helper = createGlazeColumnHelper<AuditEvent>()

export function AuditLogBlock({
  title = '审计日志',
  subtitle,
  events = DEFAULT_EVENTS,
  pageSize = 5,
  onSelectEvent,
  className,
  ...props
}: AuditLogBlockProps) {
  const [inspect, setInspect] = React.useState<AuditEvent | null>(null)

  const openDetail = React.useCallback(
    (event: AuditEvent) => {
      setInspect(event)
      onSelectEvent?.(event)
    },
    [onSelectEvent],
  )

  const categoryOptions = React.useMemo(() => {
    const map = new Map<string, string>()
    for (const evt of events) {
      if (!map.has(evt.category)) map.set(evt.category, evt.categoryLabel)
    }
    return [...map.entries()].map(([value, label]) => ({ value, label }))
  }, [events])

  const statusOptions = React.useMemo(() => {
    const map = new Map<string, string>()
    for (const evt of events) {
      if (!map.has(evt.status)) map.set(evt.status, evt.statusLabel)
    }
    return [...map.entries()].map(([value, label]) => ({ value, label }))
  }, [events])

  const columns = React.useMemo(
    () =>
      helper.columns([
        helper.accessor('time', {
          header: '时间',
          cell: (info) => <span className="font-glaze-mono text-glaze-n600">{info.getValue()}</span>,
        }),
        helper.accessor('actor', {
          header: '操作人',
          cell: (info) => <span className="font-semibold text-glaze-n900">{info.getValue()}</span>,
        }),
        helper.accessor('action', {
          header: '动作',
          cell: (info) => <code className="font-glaze-mono text-xs text-glaze-n800">{info.getValue()}</code>,
        }),
        helper.accessor('category', {
          header: '分类',
          filterFn: 'equalsString',
          cell: ({ row }) => (
            <HueTag hue={CATEGORY_HUES[row.original.category] ?? 'periwinkle'} size="xs">
              {row.original.categoryLabel}
            </HueTag>
          ),
        }),
        helper.accessor('status', {
          header: '结果',
          filterFn: 'equalsString',
          cell: ({ row }) => (
            <StatusPill status={row.original.status} size="sm">
              {row.original.statusLabel}
            </StatusPill>
          ),
        }),
        helper.display({
          id: 'detail',
          header: () => <span className="sr-only">详情</span>,
          cell: ({ row }) => (
            <Button
              size="sm"
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation()
                openDetail(row.original)
              }}
            >
              <EyeIcon size={14} weight="bold" />
              <span>详情</span>
            </Button>
          ),
        }),
      ]),
    [openDetail],
  )

  const table = useDataTable({
    data: events,
    columns,
    getRowId: (r) => r.id,
    initialState: { pagination: { pageIndex: 0, pageSize } },
  })

  return (
    <section
      data-slot="audit-log-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile size="f" tone="white" className="justify-start gap-4">
        <DataTableHeader>
          <DataTableTitle>{title}</DataTableTitle>
          {subtitle && <DataTableDescription className="col-span-full">{subtitle}</DataTableDescription>}
        </DataTableHeader>
        <DataTableToolbar>
          <DataTableSearch table={table} placeholder="搜索操作人、动作或资源…" />
          <DataTableFacetFilter
            table={table}
            columnId="category"
            options={categoryOptions}
          />
          <DataTableFacetFilter
            table={table}
            columnId="status"
            options={statusOptions}
          />
          <DataTableResetFilters table={table} />
        </DataTableToolbar>
        <DataTable table={table} onRowClick={openDetail} />
        <DataTablePagination table={table} pageSizeOptions={[5, 10]} />
      </Tile>

      <Drawer open={Boolean(inspect)} onOpenChange={(open) => !open && setInspect(null)}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{inspect ? `${inspect.id} · ${inspect.action}` : ''}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            {inspect && (
              <div className="flex flex-col gap-4">
                <KeyValueList>
                  <KeyValueItem>
                    <KeyValueLabel>操作人</KeyValueLabel>
                    <KeyValueValue>{inspect.actor}</KeyValueValue>
                  </KeyValueItem>
                  <KeyValueItem>
                    <KeyValueLabel>目标资源</KeyValueLabel>
                    <KeyValueValue mono copyValue={inspect.resource}>{inspect.resource}</KeyValueValue>
                  </KeyValueItem>
                  <KeyValueItem>
                    <KeyValueLabel>来源 IP</KeyValueLabel>
                    <KeyValueValue mono copyValue={inspect.ip}>{inspect.ip}</KeyValueValue>
                  </KeyValueItem>
                  <KeyValueItem>
                    <KeyValueLabel>记录时间</KeyValueLabel>
                    <KeyValueValue mono>{inspect.time}</KeyValueValue>
                  </KeyValueItem>
                </KeyValueList>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-glaze-n600">请求载荷</span>
                  <JsonViewer data={inspect.payload} />
                </div>
              </div>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </section>
  )
}
