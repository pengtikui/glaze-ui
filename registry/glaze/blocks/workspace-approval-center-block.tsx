import * as React from 'react'
import {
  CheckIcon,
  CheckCircleIcon,
  ClockCounterClockwiseIcon,
  EyeIcon,
  PaperclipIcon,
  XIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  ApprovalRequestCard,
  type ApprovalRequester,
  type ApprovalState,
} from '@/components/cards/approval-request-card'
import CircleCheckIcon from 'kubai-icons-react/icons/circle-check'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Field, FieldLabel } from '@/components/ui/field'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Separator } from '@/components/ui/separator'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type WorkspaceApprovalCenterBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface WorkspaceApprovalCenterBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle */
  subtitle?: string
  /** Approval requests; pass it together with onItemsChange to control the list */
  items?: ApprovalCenterItem[]
  /** Approval requests the block starts with when it manages the list itself */
  defaultItems?: ApprovalCenterItem[]
  /** Called with the next list when requests are approved or rejected */
  onItemsChange?: (items: ApprovalCenterItem[], eventDetails: WorkspaceApprovalCenterBlockChangeEventDetails) => void
  /** Called when a request is approved or rejected */
  onDecision?: (id: string, decision: 'approved' | 'rejected') => void
}

export type ApprovalFilterTab = 'pending' | 'processed' | 'all'

export interface ApprovalCenterStep {
  /** Approver name */
  approver: string
  /** Step description */
  role: string
  /** Step status */
  status: 'done' | 'current' | 'upcoming'
  /** Handled at */
  time?: string
}

export interface ApprovalCenterItem {
  /** Unique request ID */
  id: string
  /** Request number */
  code: string
  /** Request title */
  title: string
  /** Request category */
  category: string
  /** Requester info */
  requester: ApprovalRequester
  /** Request summary */
  summary: string
  /** Amount or key metric */
  amountOrMeta: string
  /** Submitted at */
  submittedAt: string
  /** Current status */
  state: ApprovalState
  /** Cost center or related project */
  project: string
  /** Attachment file names */
  attachments?: string[]
  /** Approval chain steps */
  chain: ApprovalCenterStep[]
  /** Approval comment */
  comment?: string
}

const DEFAULT_ITEMS: ApprovalCenterItem[] = [
  {
    id: 'apr-401',
    code: 'OA-2026-0401',
    title: 'Q1 云服务 GPU 算力扩容采购',
    category: '采购合同',
    requester: { name: '许明哲', role: '基础架构组', initials: '许', hue: 'periwinkle' },
    summary: '华东推理集群新增 4 台 8 卡节点包年资源，含专线带宽与灾备快照额度。',
    amountOrMeta: '¥148,000',
    submittedAt: '12 分钟前',
    state: 'pending',
    project: '推理平台 V3',
    attachments: ['GPU算力报价单-2026Q1.pdf', '容量评估报告.xlsx'],
    chain: [
      { approver: '许明哲', role: '发起申请', status: 'done', time: '14:10' },
      { approver: '财务预算初审', role: '自动校验通过', status: 'done', time: '14:11' },
      { approver: '我', role: '技术负责人审批', status: 'current' },
      { approver: '采购归档', role: '抄送执行', status: 'upcoming' },
    ],
  },
  {
    id: 'apr-402',
    code: 'REL-2026-0192',
    title: '支付网关 v4.12 生产窗口发布',
    category: '发布审批',
    requester: { name: '周明远', role: '核心链路 SRE', initials: '周', hue: 'sky' },
    summary: '包含幂等锁优化与渠道超时降级策略，预发压测 30 分钟零报错，计划 20:00 灰度。',
    amountOrMeta: 'P1 变更',
    submittedAt: '36 分钟前',
    state: 'pending',
    project: '结算核心链路',
    attachments: ['v4.12压测与回滚预案.md'],
    chain: [
      { approver: '周明远', role: '提交变更单', status: 'done', time: '13:45' },
      { approver: 'QA 回归验证', role: '已通过', status: 'done', time: '13:52' },
      { approver: '我', role: '发布审批', status: 'current' },
    ],
  },
  {
    id: 'apr-403',
    code: 'EXP-2026-0885',
    title: '深圳客户现场实施差旅报销',
    category: '费用报销',
    requester: { name: '苏砚清', role: '解决方案架构师', initials: '苏', hue: 'peach' },
    summary: '12 月 15–17 日赴华南大客户现场部署及培训，含往返机票、住宿与市内交通。',
    amountOrMeta: '¥4,620',
    submittedAt: '2 小时前',
    state: 'pending',
    project: '华南金融私有化交付',
    attachments: ['行程单与发票汇总.pdf'],
    chain: [
      { approver: '苏砚清', role: '提交报销', status: 'done', time: '12:04' },
      { approver: '我', role: '部门主管审批', status: 'current' },
      { approver: '财务出纳', role: '打款结算', status: 'upcoming' },
    ],
  },
  {
    id: 'apr-404',
    code: 'IAM-2026-0317',
    title: '生产只读审计数据库临时权限',
    category: '权限申请',
    requester: { name: '林思瑶', role: '数据安全工程师', initials: '林', hue: 'mint' },
    summary: '申请 prod-audit-ro 角色 24 小时只读权限，用于年度等保日志抽样核验。',
    amountOrMeta: '24 小时',
    submittedAt: '昨天 17:30',
    state: 'approved',
    project: '年度安全合规审计',
    attachments: ['等保抽样工单-2026.pdf'],
    chain: [
      { approver: '林思瑶', role: '发起申请', status: 'done', time: '昨日 17:30' },
      { approver: '我', role: '已通过', status: 'done', time: '昨日 17:48' },
    ],
    comment: '核对工单号无误，按最小权限放行 24 小时。',
  },
]

export function WorkspaceApprovalCenterBlock({
  title = '审批中心',
  subtitle,
  items: itemsProp,
  defaultItems = DEFAULT_ITEMS,
  onItemsChange,
  onDecision,
  className,
  ...props
}: WorkspaceApprovalCenterBlockProps) {
  const toast = useToast()
  const [items, setItems] = useControllableState<
    ApprovalCenterItem[],
    WorkspaceApprovalCenterBlockChangeEventDetails
  >(itemsProp, defaultItems, onItemsChange)
  const [tab, setTab] = React.useState<ApprovalFilterTab>('pending')
  const [category, setCategory] = React.useState<string>('全部')
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(() => new Set())
  const [inspectId, setInspectId] = React.useState<string | null>(null)
  const [commentDraft, setCommentDraft] = React.useState('')

  const categories = React.useMemo(() => {
    const unique = new Set<string>()
    for (const item of items) unique.add(item.category)
    return ['全部', ...Array.from(unique)]
  }, [items])

  const counts = React.useMemo(() => {
    let pending = 0
    let processed = 0
    for (const item of items) {
      if (item.state === 'pending') pending += 1
      else processed += 1
    }
    return { pending, processed, all: items.length }
  }, [items])

  const visibleItems = React.useMemo(
    () =>
      items.filter((item) => {
        if (tab === 'pending' && item.state !== 'pending') return false
        if (tab === 'processed' && item.state === 'pending') return false
        if (category !== '全部' && item.category !== category) return false
        return true
      }),
    [items, tab, category],
  )

  const visiblePendingIds = React.useMemo(
    () => visibleItems.filter((item) => item.state === 'pending').map((item) => item.id),
    [visibleItems],
  )

  const inspectedItem = React.useMemo(
    () => (inspectId ? items.find((item) => item.id === inspectId) ?? null : null),
    [items, inspectId],
  )

  const allPendingSelected =
    visiblePendingIds.length > 0 && visiblePendingIds.every((id) => selectedIds.has(id))
  const somePendingSelected =
    visiblePendingIds.some((id) => selectedIds.has(id)) && !allPendingSelected

  const applyDecision = (
    ids: string[],
    decision: 'approved' | 'rejected',
    event?: React.SyntheticEvent,
    comment?: string,
  ) => {
    if (ids.length === 0) return
    const idSet = new Set(ids)
    const next: ApprovalCenterItem[] = items.map((item) =>
      idSet.has(item.id)
        ? {
            ...item,
            state: decision,
            comment: comment?.trim() || item.comment,
            chain: item.chain.map((step) =>
              step.status === 'current'
                ? {
                    ...step,
                    status: 'done',
                    role: decision === 'approved' ? '已通过' : '已驳回',
                    time: '刚刚',
                  }
                : step,
            ),
          }
        : item,
    )
    if (!setItems(next, createChangeEventDetails(event ? 'item-press' : 'none', event))) return
    setSelectedIds((prev) => {
      const next = new Set(prev)
      for (const id of ids) next.delete(id)
      return next
    })
    for (const id of ids) {
      onDecision?.(id, decision)
    }
    toast({
      title:
        ids.length === 1
          ? decision === 'approved'
            ? '审批已通过'
            : '审批已驳回'
          : decision === 'approved'
            ? `已批量通过 ${ids.length} 项审批`
            : `已批量驳回 ${ids.length} 项审批`,
      status: decision === 'approved' ? 'normal' : 'warning',
    })
  }

  const toggleSelect = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
  }

  const toggleSelectAll = (checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      for (const id of visiblePendingIds) {
        if (checked) next.add(id)
        else next.delete(id)
      }
      return next
    })
  }

  const openInspector = (item: ApprovalCenterItem) => {
    setInspectId(item.id)
    setCommentDraft(item.comment ?? '')
  }

  const selectedPendingIds = React.useMemo(
    () =>
      items
        .filter((item) => item.state === 'pending' && selectedIds.has(item.id))
        .map((item) => item.id),
    [items, selectedIds],
  )

  return (
    <section
      data-slot="workspace-approval-center-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status={counts.pending > 0 ? 'warning' : 'normal'} size="sm">
              {counts.pending > 0 ? `${counts.pending} 项待办` : '已全部处理'}
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <SegmentedControl<ApprovalFilterTab>
          size="sm"
          aria-label="筛选审批状态"
          value={tab}
          onValueChange={setTab}
          options={[
            { value: 'pending', label: '待我审批', badge: counts.pending },
            { value: 'processed', label: '已处理', badge: counts.processed },
            { value: 'all', label: '全部', badge: counts.all },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="按审批类别筛选">
          {categories.map((cat) => {
            const active = category === cat
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={cn(
                  'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  active
                    ? 'bg-glaze-inverse text-glaze-on-inverse'
                    : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n50',
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {visiblePendingIds.length > 0 && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-glaze-n700 select-none">
            <Checkbox
              checked={allPendingSelected}
              indeterminate={somePendingSelected}
              onCheckedChange={(checked) => toggleSelectAll(Boolean(checked))}
            />
            <span>全选当前待办（{visiblePendingIds.length}）</span>
          </label>
        )}
      </div>

      {selectedPendingIds.length > 0 && (
        <Tile
          size="f"
          tone="periwinkle"
          className="flex-row flex-wrap items-center justify-between gap-3 py-4"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircleIcon size={18} weight="fill" className="text-glaze-periwinkle-700" />
            <span className="text-sm font-semibold">
              已选择 {selectedPendingIds.length} 项待审批单据
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setSelectedIds(new Set())}
            >
              取消选择
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={(event) => applyDecision(selectedPendingIds, 'rejected', event)}
            >
              <XIcon size={14} weight="bold" />
              <span>批量驳回</span>
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={(event) => applyDecision(selectedPendingIds, 'approved', event)}
            >
              <CheckIcon size={14} weight="bold" />
              <span>批量通过</span>
            </Button>
          </div>
        </Tile>
      )}

      {visibleItems.length === 0 ? (
        <Tile size="f" tone="white">
          <EmptyState size="md">
            <EmptyStateIcon hue="mint"><CircleCheckIcon /></EmptyStateIcon>
            <EmptyStateTitle>当前列表为空</EmptyStateTitle>
            <EmptyStateDescription>所有待办已处理完成，或可切换上方筛选查看历史单据</EmptyStateDescription>
          </EmptyState>
        </Tile>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visibleItems.map((item) => {
            const isChecked = selectedIds.has(item.id)
            return (
              <div key={item.id} className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.state === 'pending' && (
                      <Checkbox
                        aria-label={`选择 ${item.title}`}
                        checked={isChecked}
                        onCheckedChange={(checked) => toggleSelect(item.id, Boolean(checked))}
                      />
                    )}
                    <span className="font-glaze-mono text-xs font-medium text-glaze-n600">
                      {item.code}
                    </span>
                    <span className="text-xs text-glaze-n600">· {item.project}</span>
                  </div>
                  <Button size="sm" variant="ghost" className="ms-auto" onClick={() => openInspector(item)}>
                    <EyeIcon size={14} weight="bold" />
                    <span>查看详情</span>
                  </Button>
                </div>

                <ApprovalRequestCard
                  size="f"
                  tone="white"
                  title={item.title}
                  category={item.category}
                  requester={item.requester}
                  summary={item.summary}
                  amountOrMeta={item.amountOrMeta}
                  submittedAt={item.submittedAt}
                  state={item.state}
                  onDecision={(decision) => applyDecision([item.id], decision)}
                />
              </div>
            )
          })}
        </div>
      )}

      <Drawer
        open={Boolean(inspectedItem)}
        onOpenChange={(open) => {
          if (!open) setInspectId(null)
        }}
      >
        <DrawerContent>
          {inspectedItem && (
            <>
              <DrawerHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <HueTag hue={inspectedItem.requester.hue} size="xs">
                    {inspectedItem.category}
                  </HueTag>
                  <span className="font-glaze-mono text-xs text-glaze-n600">
                    {inspectedItem.code}
                  </span>
                </div>
                <DrawerTitle>{inspectedItem.title}</DrawerTitle>
                <DrawerDescription>
                  {inspectedItem.project} · {inspectedItem.submittedAt}
                </DrawerDescription>
              </DrawerHeader>

              <DrawerBody className="flex flex-col gap-5">
                <div className="flex items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar hue={inspectedItem.requester.hue} size="sm">
                      <AvatarFallback>{inspectedItem.requester.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-semibold text-glaze-n900">
                        {inspectedItem.requester.name}
                      </div>
                      {inspectedItem.requester.role && (
                        <div className="text-xs text-glaze-n600">
                          {inspectedItem.requester.role}
                        </div>
                      )}
                    </div>
                  </div>
                  <span className="font-glaze-display text-xl font-semibold tabular-nums text-glaze-n900">
                    {inspectedItem.amountOrMeta}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="text-sm font-semibold text-glaze-n900">申请说明</div>
                  <p className="m-0 text-sm leading-relaxed text-glaze-n700">
                    {inspectedItem.summary}
                  </p>
                </div>

                {inspectedItem.attachments && inspectedItem.attachments.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <div className="text-sm font-semibold text-glaze-n900">
                      附件（{inspectedItem.attachments.length}）
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {inspectedItem.attachments.map((file) => (
                        <div
                          key={file}
                          className="flex items-center gap-2 rounded-control bg-glaze-n25 px-3.5 py-2 text-sm font-medium text-glaze-n800"
                        >
                          <PaperclipIcon size={14} weight="bold" className="shrink-0 text-glaze-n500" />
                          <span className="truncate">{file}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Separator />

                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-glaze-n900">
                    <ClockCounterClockwiseIcon size={15} weight="bold" className="text-glaze-periwinkle-700" />
                    <span>审批进度</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {inspectedItem.chain.map((step, idx) => (
                      <div
                        key={`${step.approver}-${idx}`}
                        className="flex items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5 text-sm"
                      >
                        <div className="flex items-center gap-2">
                          <StatusPill
                            size="sm"
                            status={
                              step.status === 'done'
                                ? 'normal'
                                : step.status === 'current'
                                  ? 'warning'
                                  : 'disabled'
                            }
                          >
                            {step.approver}
                          </StatusPill>
                          <span className="text-glaze-n700">{step.role}</span>
                        </div>
                        {step.time && (
                          <span className="font-glaze-mono text-xs tabular-nums text-glaze-n600">
                            {step.time}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {inspectedItem.state === 'pending' ? (
                  <Field>
                    <FieldLabel>审批意见</FieldLabel>
                    <Textarea
                      value={commentDraft}
                      onChange={(e) => setCommentDraft(e.target.value)}
                      placeholder="填写同意或驳回意见（选填）"
                      className="min-h-20"
                    />
                  </Field>
                ) : inspectedItem.comment ? (
                  <div className="rounded-inner bg-glaze-n25 px-4 py-3 text-sm text-glaze-n700">
                    审批意见：{inspectedItem.comment}
                  </div>
                ) : null}
              </DrawerBody>

              <DrawerFooter>
                <DrawerClose render={<Button size="sm" variant="secondary" />}>关闭</DrawerClose>
                {inspectedItem.state === 'pending' && (
                  <>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={(event) => {
                        applyDecision([inspectedItem.id], 'rejected', event, commentDraft)
                        setInspectId(null)
                      }}
                    >
                      <XIcon size={14} weight="bold" />
                      <span>驳回</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={(event) => {
                        applyDecision([inspectedItem.id], 'approved', event, commentDraft)
                        setInspectId(null)
                      }}
                    >
                      <CheckIcon size={14} weight="bold" />
                      <span>通过</span>
                    </Button>
                  </>
                )}
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </section>
  )
}
