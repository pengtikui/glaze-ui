import * as React from 'react'
import { RobotIcon, ShieldWarningIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AiTokenBudgetCard } from '@/components/cards/ai-token-budget-card'
import {
  AiTraceWaterfallCard,
  type AiTraceSpanItem,
} from '@/components/cards/ai-trace-waterfall-card'
import { BulletTargetCard } from '@/components/cards/bullet-target-card'
import { MetricCard } from '@/components/cards/metric-card'
import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationApproveAlways,
  AiConfirmationDescription,
  AiConfirmationDetail,
  AiConfirmationDetails,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationResult,
  AiConfirmationTitle,
  type AiConfirmationRisk,
  type AiConfirmationState,
} from '@/components/ui/ai-confirmation'
import type { AiContextUsage } from '@/components/ui/ai-context-meter'
import type { BulletItem } from '@/components/ui/bullet-chart'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Status } from '@/lib/tokens'

export type AiAgentOpsBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface AiAgentOpsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title (optional; shows a header bar when set) */
  title?: string
  /** Subtitle (cluster or time range) */
  subtitle?: string
  /** Total number of active agents */
  activeAgentCount?: number
  /** Running agent instances */
  agents?: AgentOpsInstance[]
  /** Approval queue; pass it together with onApprovalsChange to control the list */
  approvals?: AgentApprovalItem[]
  /** Approval queue the block starts with when it manages the list itself */
  defaultApprovals?: AgentApprovalItem[]
  /** Called with the next queue when an approval is approved or rejected */
  onApprovalsChange?: (approvals: AgentApprovalItem[], eventDetails: AiAgentOpsBlockChangeEventDetails) => void
  /** Today's token budget context usage */
  tokenUsage?: AiContextUsage
  /** Prompt cache hit rate text */
  cacheHitRate?: string
  /** Trace waterfall card title */
  traceTitle?: string
  /** Total trace duration scale (ms) */
  traceTotalMs?: number
  /** Trace execution spans */
  traceSpans?: AiTraceSpanItem[]
  /** Execution quality bullet chart metrics */
  qualityMetrics?: readonly BulletItem[]
  /** Called when an approval is approved */
  onApprove?: (item: AgentApprovalItem, always: boolean) => void
  /** Called when an approval is rejected */
  onReject?: (item: AgentApprovalItem) => void
  /** Called when a trace span is selected */
  onSelectSpan?: (spanId: string) => void
}

export interface AgentOpsInstance {
  /** Unique agent instance ID */
  id: string
  /** Agent name */
  name: string
  /** Current task description */
  task: string
  /** Run status */
  status: Status
  /** Status text */
  statusLabel: string
  /** Tokens consumed text */
  tokens: string
  /** Response latency text */
  latency: string
}

export interface AgentApprovalItem {
  /** Unique approval ID */
  id: string
  /** Approval action title */
  title: string
  /** Approval action description */
  description: string
  /** Risk level */
  risk: AiConfirmationRisk
  /** Tool name being called */
  tool: string
  /** Impact scope */
  scope: string
  /** Timeout countdown text */
  expiresIn: string
  /** Current approval status */
  state: AiConfirmationState
}

const DEFAULT_AGENTS: AgentOpsInstance[] = [
  { id: 'ag-1', name: 'SQL 诊断代理', task: '分析 orders 表慢查询', status: 'info', statusLabel: '运行中', tokens: '4.8k', latency: '1.4s' },
  { id: 'ag-2', name: '发布巡检代理', task: '核验华东灰度指标', status: 'normal', statusLabel: '正常', tokens: '2.1k', latency: '0.8s' },
  { id: 'ag-3', name: '工单分流代理', task: '归类近 1 小时工单', status: 'warning', statusLabel: '待审批', tokens: '6.3k', latency: '2.2s' },
]

const DEFAULT_APPROVALS: AgentApprovalItem[] = [
  {
    id: 'ap-1',
    title: '在线创建订单复合索引',
    description: '在主库 orders 表创建并发索引，预计耗时 18 秒。',
    risk: 'high',
    tool: 'postgres.migrate',
    scope: '生产 · 华东',
    expiresIn: '5 分钟后超时',
    state: 'requested',
  },
  {
    id: 'ap-2',
    title: '同步预发诊断环境变量',
    description: '新增只读追踪采样开关，不影响线上流量。',
    risk: 'low',
    tool: 'env.patch',
    scope: '预发 · 华东',
    expiresIn: '12 分钟后超时',
    state: 'requested',
  },
]

const DEFAULT_TOKEN_USAGE: AiContextUsage = {
  usedTokens: 124000,
  maxTokens: 200000,
  inputTokens: 78000,
  cachedTokens: 32000,
  outputTokens: 14000,
  estimatedCost: '$0.24',
}

const DEFAULT_TRACE_SPANS: AiTraceSpanItem[] = [
  { id: 's1', label: 'orchestrator', kind: 'agent', startMs: 0, durationMs: 1960, detail: '主控调度会话' },
  { id: 's2', label: 'plan_queries', kind: 'llm', depth: 1, startMs: 60, durationMs: 480, meta: '840 tok', detail: '拆解慢查询排查步骤' },
  { id: 's3', label: 'query_slow_log', kind: 'tool', depth: 1, startMs: 580, durationMs: 640, detail: '检索近 30 分钟慢日志' },
  { id: 's4', label: 'synthesize_fix', kind: 'llm', depth: 1, startMs: 1260, durationMs: 680, meta: '3,980 tok', detail: '生成并发索引变更方案' },
]

const DEFAULT_QUALITY_METRICS: BulletItem[] = [
  { label: '提示词缓存命中率', value: 74, target: 70, max: 100, unit: '%', hue: 'mint' },
  { label: 'P95 首字延迟', value: 640, target: 800, max: 1200, unit: 'ms', hue: 'sky' },
]

export function AiAgentOpsBlock({
  title,
  subtitle,
  activeAgentCount = 12,
  agents = DEFAULT_AGENTS,
  approvals: approvalsProp,
  defaultApprovals = DEFAULT_APPROVALS,
  onApprovalsChange,
  tokenUsage = DEFAULT_TOKEN_USAGE,
  cacheHitRate = '74%',
  traceTitle = '最近一次诊断链路',
  traceTotalMs = 2000,
  traceSpans = DEFAULT_TRACE_SPANS,
  qualityMetrics = DEFAULT_QUALITY_METRICS,
  onApprove,
  onReject,
  onSelectSpan,
  className,
  ...props
}: AiAgentOpsBlockProps) {
  const toast = useToast()
  const [approvals, setApprovals] = useControllableState<AgentApprovalItem[], AiAgentOpsBlockChangeEventDetails>(
    approvalsProp,
    defaultApprovals,
    onApprovalsChange,
  )
  const [selectedSpan, setSelectedSpan] = React.useState<string>(traceSpans[1]?.id ?? traceSpans[0]?.id ?? '')

  const pendingCount = approvals.filter((a) => a.state === 'requested').length

  const handleDecision = (
    event: React.MouseEvent,
    item: AgentApprovalItem,
    state: 'approved' | 'rejected',
    always = false,
  ) => {
    const updated: AgentApprovalItem = { ...item, state }
    const next = approvals.map((a) => (a.id === item.id ? updated : a))
    if (!setApprovals(next, createChangeEventDetails('item-press', event))) return
    if (state === 'approved') {
      if (onApprove) onApprove(updated, always)
      else toast({ title: `已批准：${item.title}`, status: 'normal' })
    } else {
      if (onReject) onReject(updated)
      else toast({ title: `已拒绝：${item.title}`, status: 'warning' })
    }
  }

  return (
    <section
      data-slot="ai-agent-ops-block"
      className={cn('flex w-full flex-col gap-4', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div>
          {title && (
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="活跃代理"
          value={activeAgentCount}
          unit="个"
          icon={<RobotIcon size={18} weight="duotone" />}
          tone="periwinkle"
          className="min-h-40"
        />
        <MetricCard
          label="待审批操作"
          value={pendingCount}
          unit="项"
          icon={<ShieldWarningIcon size={18} weight="duotone" />}
          tone="peach"
          className="min-h-40"
        />
        <AiTokenBudgetCard
          label="今日 Token 预算"
          usage={tokenUsage}
          cacheHitRate={cacheHitRate}
          hue="mint"
          tone="mint"
          className="min-h-40"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="white" className="justify-start gap-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-glaze-display text-base font-semibold">待审批队列</span>
            <HueTag hue="peach" size="xs">{pendingCount} 待处理</HueTag>
          </div>
          <div className="flex flex-col gap-3">
            {approvals.map((item) => (
              <AiConfirmation
                key={item.id}
                state={item.state}
                risk={item.risk}
                expiresIn={item.expiresIn}
              >
                <AiConfirmationHeader>
                  <AiConfirmationTitle>{item.title}</AiConfirmationTitle>
                  <AiConfirmationDescription>{item.description}</AiConfirmationDescription>
                </AiConfirmationHeader>
                <AiConfirmationDetails>
                  <AiConfirmationDetail label="工具" mono>{item.tool}</AiConfirmationDetail>
                  <AiConfirmationDetail label="范围">{item.scope}</AiConfirmationDetail>
                </AiConfirmationDetails>
                <AiConfirmationActions>
                  <AiConfirmationReject onClick={(event) => handleDecision(event, item, 'rejected')} />
                  <AiConfirmationApproveAlways onClick={(event) => handleDecision(event, item, 'approved', true)} />
                  <AiConfirmationApprove onClick={(event) => handleDecision(event, item, 'approved', false)} />
                </AiConfirmationActions>
                <AiConfirmationResult />
              </AiConfirmation>
            ))}
          </div>
        </Tile>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <Tile size="f" tone="white" className="justify-start gap-3">
            <div className="flex items-center justify-between">
              <span className="font-glaze-display text-base font-semibold">运行中代理</span>
              <span className="text-xs text-glaze-n600">{agents.length} 个实例</span>
            </div>
            <div className="flex flex-col gap-2">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-glaze-n900">{agent.name}</div>
                    <div className="truncate text-xs text-glaze-n600">{agent.task}</div>
                  </div>
                  <div className="flex items-center gap-3 font-glaze-mono text-xs text-glaze-n600 tabular-nums">
                    <span>{agent.tokens} tok</span>
                    <span>{agent.latency}</span>
                    <StatusPill status={agent.status} size="sm">{agent.statusLabel}</StatusPill>
                  </div>
                </div>
              ))}
            </div>
          </Tile>

          <AiTraceWaterfallCard
            title={traceTitle}
            totalMs={traceTotalMs}
            spans={traceSpans}
            selectedId={selectedSpan}
            onSelectSpan={(id) => {
              setSelectedSpan(id)
              onSelectSpan?.(id)
            }}
            size="f"
            tone="white"
          />

          <BulletTargetCard
            title="执行质量基准"
            items={qualityMetrics}
            size="f"
            tone="white"
          />
        </div>
      </div>
    </section>
  )
}
