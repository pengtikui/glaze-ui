import * as React from 'react'
import { EyeIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { KpiStripCard, type KpiStripCardProps } from '@/components/cards/kpi-strip-card'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  createDataTableSelectColumn,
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
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import type { TableDensity } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import type { Hue, Status } from '@/lib/tokens'

export interface DataManagementBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Table section title */
  title?: string
  /** Table section subtitle (data stats or status) */
  subtitle?: string
  /** Orders shown in the table; pass it together with onRecordsChange to control the list */
  records?: ManagedRecord[]
  /** Orders the table starts with when it manages the list itself */
  defaultRecords?: ManagedRecord[]
  /** Called with the next list when an order is created, approved or deleted */
  onRecordsChange?: (
    records: ManagedRecord[],
    eventDetails: DataManagementBlockChangeEventDetails,
  ) => void
  /** Teams offered in the new order dialog */
  teams?: ManagedTeam[]
  /** Metrics in the top bar; when omitted, counted from the orders with sample trends */
  metrics?: KpiStripCardProps['metrics']
  /** Total contract value text in the metrics bar at the top */
  totalAmountLabel?: string
  /** Called after an order is created */
  onCreate?: (record: ManagedRecord) => void
  /** Called after an order is approved */
  onApprove?: (record: ManagedRecord) => void
  /** Called after an order is deleted */
  onDelete?: (record: ManagedRecord) => void
  /** Called when the order details drawer opens */
  onInspect?: (record: ManagedRecord) => void
}

export type DataManagementBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface ManagedTeam {
  /** Team name, stored as `team` on new orders */
  name: string
  /** Team label hue, stored as `teamHue` on new orders */
  hue: Hue
}

export interface ManagedRecord {
  /** Order number */
  id: string
  /** Project name */
  name: string
  /** Owning team name */
  team: string
  /** Team label hue */
  teamHue: Hue
  /** Owner name */
  owner: string
  /** Owner avatar initials */
  ownerInitials: string
  /** Owner avatar hue */
  ownerHue: Hue
  /** Contract amount text */
  amount: string
  /** Status key */
  statusKey: 'active' | 'review' | 'paused'
  /** Status display text */
  statusLabel: string
  /** Semantic status color */
  status: Status
  /** Last updated time */
  updatedAt: string
}

const DEFAULT_RECORDS: ManagedRecord[] = [
  {
    id: 'ORD-2041',
    name: '华东边缘加速企业版',
    team: '基础设施',
    teamHue: 'sky',
    owner: '陈思远',
    ownerInitials: '陈',
    ownerHue: 'periwinkle',
    amount: '¥ 128,000',
    statusKey: 'active',
    statusLabel: '履约中',
    status: 'normal',
    updatedAt: '10 分钟前',
  },
  {
    id: 'ORD-2042',
    name: '智能客服坐席扩容',
    team: 'AI 产品',
    teamHue: 'lilac',
    owner: '林知夏',
    ownerInitials: '林',
    ownerHue: 'mint',
    amount: '¥ 86,500',
    statusKey: 'review',
    statusLabel: '待审批',
    status: 'warning',
    updatedAt: '42 分钟前',
  },
  {
    id: 'ORD-2043',
    name: '多活容灾套餐',
    team: '金融客户',
    teamHue: 'peach',
    owner: '周明哲',
    ownerInitials: '周',
    ownerHue: 'aqua',
    amount: '¥ 340,000',
    statusKey: 'active',
    statusLabel: '履约中',
    status: 'normal',
    updatedAt: '2 小时前',
  },
  {
    id: 'ORD-2044',
    name: '私有化部署培训',
    team: '专业服务',
    teamHue: 'mint',
    owner: '许清禾',
    ownerInitials: '许',
    ownerHue: 'rose',
    amount: '¥ 45,000',
    statusKey: 'paused',
    statusLabel: '已暂缓',
    status: 'disabled',
    updatedAt: '昨天',
  },
  {
    id: 'ORD-2045',
    name: '日志归档服务',
    team: '基础设施',
    teamHue: 'sky',
    owner: '陆远',
    ownerInitials: '陆',
    ownerHue: 'sky',
    amount: '¥ 92,400',
    statusKey: 'active',
    statusLabel: '履约中',
    status: 'normal',
    updatedAt: '昨天',
  },
]

const DEFAULT_TEAMS: ManagedTeam[] = [
  { name: '基础设施', hue: 'sky' },
  { name: 'AI 产品', hue: 'lilac' },
  { name: '金融客户', hue: 'peach' },
]

const col = createGlazeColumnHelper<ManagedRecord>()

export function DataManagementBlock({
  title = '订单',
  subtitle,
  records: recordsProp,
  defaultRecords = DEFAULT_RECORDS,
  onRecordsChange,
  teams = DEFAULT_TEAMS,
  metrics,
  totalAmountLabel = '¥69.2万',
  onCreate,
  onApprove,
  onDelete,
  onInspect,
  className,
  ...props
}: DataManagementBlockProps) {
  const toast = useToast()
  const [records, setRecords] = useControllableState<
    ManagedRecord[],
    DataManagementBlockChangeEventDetails
  >(recordsProp, defaultRecords, onRecordsChange)
  const teamItems = React.useMemo(
    () => teams.map((team) => ({ value: team.name, label: team.name })),
    [teams],
  )
  const firstTeam = teams[0]?.name ?? ''
  const [inspectRow, setInspectRow] = React.useState<ManagedRecord | null>(null)
  const [createOpen, setCreateOpen] = React.useState(false)
  const [deleteTarget, setDeleteTarget] = React.useState<ManagedRecord | null>(null)

  const handleInspect = React.useCallback(
    (record: ManagedRecord) => {
      setInspectRow(record)
      onInspect?.(record)
    },
    [onInspect],
  )

  const form = useForm({
    defaultValues: {
      name: '',
      team: firstTeam,
      owner: '林知夏',
      amount: '¥ 60,000',
    },
    onSubmit: async ({ value }) => {
      const next: ManagedRecord = {
        id: `ORD-${2046 + records.length}`,
        name: value.name,
        team: value.team,
        teamHue: teams.find((team) => team.name === value.team)?.hue ?? 'sky',
        owner: value.owner,
        ownerInitials: value.owner.slice(0, 1),
        ownerHue: 'periwinkle',
        amount: value.amount,
        statusKey: 'review',
        statusLabel: '待审批',
        status: 'warning',
        updatedAt: '刚刚',
      }
      if (!setRecords([next, ...records], createChangeEventDetails('none'))) return
      setCreateOpen(false)
      form.reset()
      if (onCreate) onCreate(next)
      else toast({ title: '订单已创建', description: `${next.id} · ${next.name}`, status: 'normal' })
    },
  })

  const columns = React.useMemo(
    () =>
      [
        createDataTableSelectColumn<ManagedRecord>(),
        col.accessor('id', {
          header: '编号',
          meta: { label: '编号' },
          cell: (c) => (
            <span className="font-glaze-mono text-xs font-medium whitespace-nowrap text-glaze-periwinkle-700">
              {c.getValue()}
            </span>
          ),
        }),
        col.accessor('name', {
          header: '项目名称',
          meta: { label: '项目名称' },
          cell: (c) => <span className="font-semibold text-glaze-n900">{c.getValue()}</span>,
        }),
        col.accessor('team', {
          header: '归属团队',
          meta: { label: '归属团队' },
          cell: (c) => <HueTag hue={c.row.original.teamHue}>{c.getValue()}</HueTag>,
        }),
        col.accessor('owner', {
          header: '负责人',
          meta: { label: '负责人' },
          cell: (c) => (
            <span className="inline-flex items-center gap-2">
              <Avatar hue={c.row.original.ownerHue} size="xs"><AvatarFallback>{c.row.original.ownerInitials}</AvatarFallback></Avatar>
              <span>{c.getValue()}</span>
            </span>
          ),
        }),
        col.accessor('amount', {
          header: '合同金额',
          meta: { label: '合同金额', align: 'right', numeric: true },
          cell: (c) => <span className="font-semibold">{c.getValue()}</span>,
        }),
        col.accessor('statusKey', {
          header: '状态',
          meta: { label: '状态' },
          filterFn: 'equalsString',
          cell: (c) => (
            <StatusPill status={c.row.original.status} size="sm">
              {c.row.original.statusLabel}
            </StatusPill>
          ),
        }),
        col.display({
          id: 'actions',
          header: '操作',
          meta: { label: '操作', align: 'right', headerClassName: 'w-32', cellClassName: 'w-32' },
          cell: (c) => (
            <div className="flex items-center justify-end gap-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleInspect(c.row.original)}
              >
                <EyeIcon size={14} />
                <span>详情</span>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                aria-label="删除"
                onClick={() => setDeleteTarget(c.row.original)}
              >
                <TrashIcon size={14} className="text-glaze-coral-700" />
              </Button>
            </div>
          ),
        }),
      ] as DataTableColumnDef<ManagedRecord, unknown>[],
    [handleInspect],
  )

  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  const table = useDataTable({
    data: records,
    columns,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })

  return (
    <section
      data-slot="data-management-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <KpiStripCard
        tone="white"
        metrics={
          metrics ?? [
            { label: '订单总数', value: String(records.length), delta: '+3', status: 'info', sub: '较上周' },
            {
              label: '履约中',
              value: String(records.filter((r) => r.statusKey === 'active').length),
              delta: '+14%',
              status: 'normal',
              sub: '较上季度',
            },
            {
              label: '待审批',
              value: String(records.filter((r) => r.statusKey === 'review').length),
              delta: '需处理',
              status: 'warning',
              sub: '平均等待 42 分钟',
            },
            { label: '签约总额', value: totalAmountLabel, delta: '+22.5%', status: 'normal', sub: '本季度累计' },
          ]
        }
      />

      <Tile size="f" className="justify-start gap-4 sm:px-7">
        <DataTableHeader>
          <div className="flex flex-col gap-0.5">
            <DataTableTitle>{title}</DataTableTitle>
            {subtitle && (
              <span className="text-sm leading-4.5 text-glaze-n600">{subtitle}</span>
            )}
          </div>
          <DataTableActions>
            <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
              <PlusIcon size={14} weight="bold" />
              <span>新建订单</span>
            </Button>
          </DataTableActions>
        </DataTableHeader>
        <DataTableToolbar>
          <DataTableSearch table={table} placeholder="搜索编号、项目或负责人…" />
          <DataTableFacetFilter
            table={table}
            columnId="statusKey"
            allLabel="全部状态"
            options={[
              { value: 'active', label: '履约中' },
              { value: 'review', label: '待审批' },
              { value: 'paused', label: '已暂缓' },
            ]}
          />
          <DataTableResetFilters table={table} />
          <div className="ms-auto flex items-center gap-2">
            <DataTableDensityToggle value={density} onValueChange={setDensity} />
            <DataTableColumnToggle table={table} />
          </div>
        </DataTableToolbar>
        <div className="relative">
          <DataTable table={table} density={density} />
          <ActionBar
            position="floating"
            scope="container"
            open={table.getFilteredSelectedRowModel().rows.length > 0}
          >
            <ActionBarCount count={table.getFilteredSelectedRowModel().rows.length}>
              已选 {table.getFilteredSelectedRowModel().rows.length} 条
            </ActionBarCount>
            <ActionBarActions>
              <ActionBarDismiss onClick={() => table.setRowSelection({})}>取消选择</ActionBarDismiss>
            </ActionBarActions>
          </ActionBar>
        </div>
        <DataTablePagination table={table} />
      </Tile>

      <Drawer
        open={Boolean(inspectRow)}
        onOpenChange={(open) => !open && setInspectRow(null)}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{inspectRow ? `${inspectRow.id} · ${inspectRow.name}` : ''}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            {inspectRow && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between rounded-inner bg-glaze-n25 p-4">
                  <div>
                    <div className="text-xs leading-4 text-glaze-n600">合同金额</div>
                    <div className="mt-1 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
                      {inspectRow.amount}
                    </div>
                  </div>
                  <StatusPill status={inspectRow.status}>{inspectRow.statusLabel}</StatusPill>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm leading-5">
                  <div className="rounded-inner bg-glaze-n25 p-3.5">
                    <div className="text-glaze-n600">负责人</div>
                    <div className="mt-1 font-bold text-glaze-n900">{inspectRow.owner}</div>
                  </div>
                  <div className="rounded-inner bg-glaze-n25 p-3.5">
                    <div className="text-glaze-n600">归属团队</div>
                    <div className="mt-1 font-bold text-glaze-n900">{inspectRow.team}</div>
                  </div>
                </div>

                <Button
                  variant="primary"
                  onClick={(event) => {
                    const approved: ManagedRecord = {
                      ...inspectRow,
                      statusKey: 'active',
                      statusLabel: '履约中',
                      status: 'normal',
                      updatedAt: '刚刚',
                    }
                    const next = records.map((r) => (r.id === inspectRow.id ? approved : r))
                    if (!setRecords(next, createChangeEventDetails('item-press', event))) return
                    setInspectRow(null)
                    if (onApprove) onApprove(approved)
                    else toast({ title: '已批准', status: 'normal' })
                  }}
                >
                  批准
                </Button>
              </div>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建订单</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Form form={form} className="flex flex-col gap-4">
              <form.Field
                name="name"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写项目名称' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>项目名称</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="例如：华南区集群部署"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </form.Field>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <form.Field name="team">
                  {(field) => (
                    <FormItem field={field}>
                      <FormLabel>归属团队</FormLabel>
                      <Select
                        items={teamItems}
                        value={field.state.value}
                        onValueChange={(v) => field.handleChange(v ?? firstTeam)}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {teamItems.map((o) => (
                            <SelectItem key={o.value} value={o.value}>
                              {o.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                </form.Field>

                <form.Field name="amount">
                  {(field) => (
                    <FormItem field={field}>
                      <FormLabel>合同金额</FormLabel>
                      <FormControl>
                        <Input
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                </form.Field>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setCreateOpen(false)}>
                  取消
                </Button>
                <FormSubmit variant="primary">创建</FormSubmit>
              </div>
            </Form>
          </DialogBody>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>删除这条订单？</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget ? `${deleteTarget.id} · ${deleteTarget.name}，删除后无法恢复。` : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              onClick={(event) => {
                if (!deleteTarget) return
                const target = deleteTarget
                const next = records.filter((r) => r.id !== target.id)
                if (!setRecords(next, createChangeEventDetails('item-press', event))) return
                setDeleteTarget(null)
                if (onDelete) onDelete(target)
                else toast({ title: `已删除 ${target.id}`, status: 'warning' })
              }}
            >
              删除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
