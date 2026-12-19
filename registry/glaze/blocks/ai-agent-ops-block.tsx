import * as React from 'react'
import { Robot, Lightning, ShieldWarning } from '@phosphor-icons/react'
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
import {
  AiTraceAxis,
  AiTraceHeader,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceWaterfall,
} from '@/components/ui/ai-trace-waterfall'
import { BulletChart } from '@/components/ui/bullet-chart'
import { HueTag } from '@/components/ui/hue-tag'
import { RollingNumber } from '@/components/ui/rolling-number'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { Status } from '@/lib/tokens'

interface RunningAgent {
  id: string
  name: string
  task: string
  status: Status
  statusLabel: string
  tokens: string
  latency: string
}

const RUNNING_AGENTS: RunningAgent[] = [
  { id: 'ag-1', name: 'SQL 诊断代理', task: '分析 orders 表慢查询', status: 'info', statusLabel: '运行中', tokens: '4.8k', latency: '1.4s' },
  { id: 'ag-2', name: '发布巡检代理', task: '核验华东灰度指标', status: 'normal', statusLabel: '正常', tokens: '2.1k', latency: '0.8s' },
  { id: 'ag-3', name: '工单分流代理', task: '归类近 1 小时工单', status: 'warning', statusLabel: '待审批', tokens: '6.3k', latency: '2.2s' },
]

interface PendingApproval {
  id: string
  title: string
  description: string
  risk: AiConfirmationRisk
  tool: string
  scope: string
  expiresIn: string
  state: AiConfirmationState
}

const INITIAL_APPROVALS: PendingApproval[] = [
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

export function AiAgentOpsBlock() {
  const [approvals, setApprovals] = React.useState(INITIAL_APPROVALS)
  const [selectedSpan, setSelectedSpan] = React.useState('s2')

  const pendingCount = approvals.filter((a) => a.state === 'requested').length
  const updateState = (id: string, state: AiConfirmationState) => {
    setApprovals((prev) => prev.map((a) => (a.id === id ? { ...a, state } : a)))
  }

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Tile size="s" tone="periwinkle" className="min-h-36 justify-between">
          <div className="flex items-center justify-between text-[13px] font-semibold">
            <span>活跃代理</span>
            <Robot size={18} weight="duotone" />
          </div>
          <div>
            <RollingNumber value={12} className="font-glaze-display text-[34px] font-bold" />
            <div className="mt-1 text-[12px] opacity-75">3 个正在执行任务</div>
          </div>
        </Tile>
        <Tile size="s" tone="peach" className="min-h-36 justify-between">
          <div className="flex items-center justify-between text-[13px] font-semibold">
            <span>待审批操作</span>
            <ShieldWarning size={18} weight="duotone" />
          </div>
          <div>
            <RollingNumber value={pendingCount} className="font-glaze-display text-[34px] font-bold" />
            <div className="mt-1 text-[12px] opacity-75">高风险操作需逐次确认</div>
          </div>
        </Tile>
        <Tile size="s" tone="mint" className="min-h-36 justify-between">
          <div className="flex items-center justify-between text-[13px] font-semibold">
            <span>今日 Token 预算</span>
            <Lightning size={18} weight="duotone" />
          </div>
          <div>
            <div className="font-glaze-display text-[34px] font-bold tabular-nums">62%</div>
            <div className="mt-1 text-[12px] opacity-75">已用 1.24M · 缓存命中 74%</div>
          </div>
        </Tile>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="white" className="justify-start gap-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-glaze-display text-[17px] font-semibold">待审批队列</span>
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
                  <AiConfirmationReject onClick={() => updateState(item.id, 'rejected')} />
                  <AiConfirmationApproveAlways onClick={() => updateState(item.id, 'approved')} />
                  <AiConfirmationApprove onClick={() => updateState(item.id, 'approved')} />
                </AiConfirmationActions>
                <AiConfirmationResult />
              </AiConfirmation>
            ))}
          </div>
        </Tile>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <Tile size="f" tone="white" className="justify-start gap-3">
            <div className="flex items-center justify-between">
              <span className="font-glaze-display text-[17px] font-semibold">运行中代理</span>
              <span className="text-[12px] text-glaze-n600">{RUNNING_AGENTS.length} 个实例</span>
            </div>
            <div className="flex flex-col gap-2">
              {RUNNING_AGENTS.map((agent) => (
                <div
                  key={agent.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-glaze-n900">{agent.name}</div>
                    <div className="truncate text-[12px] text-glaze-n600">{agent.task}</div>
                  </div>
                  <div className="flex items-center gap-3 font-glaze-mono text-[12px] text-glaze-n600 tabular-nums">
                    <span>{agent.tokens} tok</span>
                    <span>{agent.latency}</span>
                    <StatusPill status={agent.status} size="sm">{agent.statusLabel}</StatusPill>
                  </div>
                </div>
              ))}
            </div>
          </Tile>

          <Tile size="f" tone="white" className="justify-start gap-4">
            <AiTraceWaterfall
              totalMs={2000}
              selectedSpanId={selectedSpan}
              onSelectSpan={setSelectedSpan}
              className="p-3"
            >
              <AiTraceHeader title="最近一次诊断链路" meta="4,820 tokens · $0.012" />
              <AiTraceAxis />
              <AiTraceSpan id="s1" label="orchestrator" kind="agent" startMs={0} durationMs={1960} />
              <AiTraceSpan id="s2" label="plan_queries" kind="llm" depth={1} startMs={60} durationMs={480} meta="840 tok" />
              <AiTraceSpan id="s3" label="query_slow_log" kind="tool" depth={1} startMs={580} durationMs={640} />
              <AiTraceSpan id="s4" label="synthesize_fix" kind="llm" depth={1} startMs={1260} durationMs={680} meta="3,980 tok" />
              <AiTraceLegend />
            </AiTraceWaterfall>

            <BulletChart
              items={[
                { label: '提示词缓存命中率', value: 74, target: 70, max: 100, unit: '%', hue: 'mint' },
                { label: 'P95 首字延迟', value: 640, target: 800, max: 1200, unit: 'ms', hue: 'sky' },
              ]}
            />
          </Tile>
        </div>
      </div>
    </section>
  )
}
