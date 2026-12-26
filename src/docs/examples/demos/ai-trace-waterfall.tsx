import * as React from 'react'
import { ArrowCounterClockwiseIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { useReducedMotionPreference } from '@/lib/motion'
import {
  AiTraceAxis,
  AiTraceDuration,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceSummary,
  AiTraceTitle,
  AiTraceWaterfall,
  type AiTraceSpanKind,
} from '@/components/ui/ai-trace-waterfall'
import { Button } from '@/components/ui/button'
import type { ComponentDemoGroup } from '@/docs/examples/types'

interface DemoTraceSpan {
  id: string
  label: string
  kind: AiTraceSpanKind
  depth: number
  startMs: number
  durationMs: number
  gapBeforeMs?: number
  tokens?: number
  meta?: string
  detail: string
}

const TRACE_TOTAL_MS = 2400

const DEMO_TRACE_SPANS: DemoTraceSpan[] = [
  {
    id: 's1',
    label: 'orchestrator',
    kind: 'agent',
    depth: 0,
    startMs: 0,
    durationMs: 2400,
    detail: '总控代理 · 协调诊断规划、并发取数与结论汇总',
  },
  {
    id: 's2',
    label: 'plan_queries',
    kind: 'llm',
    depth: 1,
    startMs: 70,
    durationMs: 490,
    tokens: 840,
    meta: '840 tok',
    detail: 'Gemini 3 Pro · 拆解慢查询与运维手册两条并行检索路径',
  },
  {
    id: 's3',
    label: 'query_slow_log',
    kind: 'tool',
    depth: 1,
    startMs: 590,
    durationMs: 650,
    detail: 'postgres.slow_log · 扫描近 7 天 orders 表 P99 超过 300ms 记录',
  },
  {
    id: 's4',
    label: 'search_runbooks',
    kind: 'retrieval',
    depth: 1,
    startMs: 620,
    durationMs: 460,
    tokens: 320,
    meta: '3 篇',
    detail: '知识库检索 · 召回索引在线迁移与锁表排查文档',
  },
  {
    id: 's5',
    label: 'verify_index',
    kind: 'tool',
    depth: 2,
    startMs: 1360,
    durationMs: 360,
    gapBeforeMs: 120,
    detail: 'EXPLAIN ANALYZE · 确认新增复合索引可消除回表全扫描',
  },
  {
    id: 's6',
    label: 'synthesize_fix',
    kind: 'llm',
    depth: 1,
    startMs: 1740,
    durationMs: 640,
    tokens: 3660,
    meta: '3,660 tok',
    detail: 'Gemini 3 Pro · 生成 CONCURRENTLY 迁移 SQL 与回滚建议',
  },
]

function AiTraceWaterfallDemo() {
  const reducedMotion = useReducedMotionPreference()
  const [selected, setSelected] = React.useState('s2')
  const [runId, setRunId] = React.useState(0)
  const [elapsedMs, setElapsedMs] = React.useState(180)
  const [playing, setPlaying] = React.useState(true)
  const isDone = elapsedMs >= TRACE_TOTAL_MS

  React.useEffect(() => {
    if (reducedMotion === null || isDone) return
    // Only an explicit replay should run the clock with reduced motion enabled.
    if (reducedMotion && runId === 0) {
      setElapsedMs(TRACE_TOTAL_MS)
      return
    }
    if (!playing) return
    let rafId = 0
    let lastTime: number | undefined
    const step = (now: number) => {
      const dt = Math.min(48, now - (lastTime ?? now))
      lastTime = now
      setElapsedMs((prev) => Math.min(TRACE_TOTAL_MS, prev + dt * 0.72))
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [playing, isDone, reducedMotion, runId])

  const handleTogglePlay = () => {
    if (isDone) {
      setRunId((n) => n + 1)
      setElapsedMs(0)
      setPlaying(true)
      return
    }
    setPlaying((p) => !p)
  }

  const visibleSpans = DEMO_TRACE_SPANS.filter((s) => elapsedMs >= s.startMs)
  const liveTokens = visibleSpans.reduce((acc, s) => {
    if (!s.tokens) return acc
    const ratio = Math.min(1, Math.max(0, (elapsedMs - s.startMs) / s.durationMs))
    return acc + Math.round(s.tokens * ratio)
  }, 0)
  const activeSpan = DEMO_TRACE_SPANS.find((s) => s.id === selected) ?? DEMO_TRACE_SPANS[0]!

  return (
    <AiTraceWaterfall
      totalMs={TRACE_TOTAL_MS}
      elapsedMs={elapsedMs}
      value={selected}
      onValueChange={setSelected}
      className="max-w-2xl"
    >
      <AiTraceHeader>
        <AiTraceTitle>订单延迟排查链路</AiTraceTitle>
        <Button size="sm" variant="secondary" onClick={handleTogglePlay}>
          {isDone ? (
            <>
              <ArrowCounterClockwiseIcon size={13} weight="bold" />
              <span>重播</span>
            </>
          ) : playing ? (
            <>
              <PauseIcon size={13} weight="fill" />
              <span>暂停</span>
            </>
          ) : (
            <>
              <PlayIcon size={13} weight="fill" />
              <span>继续</span>
            </>
          )}
        </Button>
        <AiTraceSummary>
          {`${liveTokens.toLocaleString()} tokens · $${((liveTokens / 4820) * 0.012).toFixed(3)}`}
          <AiTraceDuration />
        </AiTraceSummary>
      </AiTraceHeader>
      <AiTraceAxis />
      {visibleSpans.map((span) => {
        const currentDuration = Math.min(span.durationMs, Math.max(0, elapsedMs - span.startMs))
        const spanStatus = elapsedMs < span.startMs + span.durationMs ? 'running' : 'complete'
        return (
          <AiTraceSpan
            key={`${runId}-${span.id}`}
            value={span.id}
            label={span.label}
            kind={span.kind}
            depth={span.depth}
            startMs={span.startMs}
            durationMs={currentDuration}
            gapBeforeMs={span.gapBeforeMs}
            status={spanStatus}
            meta={spanStatus === 'complete' ? span.meta : undefined}
          />
        )
      })}
      <AiTraceInspector>
        <span className="truncate font-medium text-glaze-n900">
          {activeSpan.label}
          <span className="ms-2 font-normal text-glaze-n600">{activeSpan.detail}</span>
        </span>
        <span className="shrink-0 text-glaze-n600 tabular-nums">
          <bdi dir="ltr">+{activeSpan.startMs}ms → {activeSpan.startMs + activeSpan.durationMs}ms</bdi>
        </span>
      </AiTraceInspector>
      <AiTraceLegend />
    </AiTraceWaterfall>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <AiTraceWaterfallDemo />,
    code: `import {
  AiTraceAxis,
  AiTraceDuration,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceSummary,
  AiTraceTitle,
  AiTraceWaterfall,
} from '@/components/ui/ai-trace-waterfall'

export function Example() {
  return (
    <AiTraceWaterfall totalMs={2400} elapsedMs={1680} defaultValue="s5">
      <AiTraceHeader>
        <AiTraceTitle>订单延迟排查链路</AiTraceTitle>
        <AiTraceSummary>
          1,160 tokens · $0.003
          <AiTraceDuration />
        </AiTraceSummary>
      </AiTraceHeader>
      <AiTraceAxis />
      <AiTraceSpan value="s1" label="orchestrator" kind="agent" startMs={0} durationMs={1680} status="running" />
      <AiTraceSpan value="s2" label="plan_queries" kind="llm" depth={1} startMs={70} durationMs={490} meta="840 tok" />
      <AiTraceSpan value="s3" label="query_slow_log" kind="tool" depth={1} startMs={590} durationMs={650} />
      <AiTraceSpan value="s4" label="search_runbooks" kind="retrieval" depth={1} startMs={620} durationMs={460} meta="3 篇" />
      <AiTraceSpan value="s5" label="verify_index" kind="tool" depth={2} startMs={1360} durationMs={320} gapBeforeMs={120} status="running" />
      <AiTraceInspector>
        <span>verify_index · EXPLAIN ANALYZE 验证索引命中</span>
        <span><bdi dir="ltr">+1360ms → 1720ms</bdi></span>
      </AiTraceInspector>
      <AiTraceLegend />
    </AiTraceWaterfall>
  )
}`,
  },
  examples: [
    {
      id: 'error-and-retry',
      title: '失败跨度与静态回溯',
      description: '不传 elapsedMs 渲染静态完成态；AiTraceSpan 设 status="error" 高亮失败调用，AiTraceDuration 的子元素替换默认耗时。',
      render: () => (
        <AiTraceWaterfall totalMs={1800} defaultValue="err" className="max-w-2xl">
          <AiTraceHeader>
            <AiTraceTitle>慢查询诊断（含重试）</AiTraceTitle>
            <AiTraceSummary>
              1 次重试 · 940 tok
              <AiTraceDuration>1.80s</AiTraceDuration>
            </AiTraceSummary>
          </AiTraceHeader>
          <AiTraceAxis />
          <AiTraceSpan value="root" label="diag_agent" kind="agent" startMs={0} durationMs={1800} />
          <AiTraceSpan value="err" label="query_replica_01" kind="tool" depth={1} startMs={140} durationMs={520} status="error" meta="超时" />
          <AiTraceSpan value="retry" label="query_replica_02" kind="tool" depth={1} startMs={760} durationMs={480} gapBeforeMs={100} meta="200 OK" />
          <AiTraceSpan value="sum" label="summarize_root_cause" kind="llm" depth={1} startMs={1280} durationMs={460} meta="940 tok" />
          <AiTraceInspector>
            <span>query_replica_01 · ETIMEDOUT: connect timeout 500ms</span>
            <span className="tabular-nums"><bdi dir="ltr">+140ms → 660ms</bdi></span>
          </AiTraceInspector>
          <AiTraceLegend />
        </AiTraceWaterfall>
      ),
      code: `import {
  AiTraceAxis,
  AiTraceDuration,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceSummary,
  AiTraceTitle,
  AiTraceWaterfall,
} from '@/components/ui/ai-trace-waterfall'

export function Example() {
  return (
    <AiTraceWaterfall totalMs={1800} defaultValue="err">
      <AiTraceHeader>
        <AiTraceTitle>慢查询诊断（含重试）</AiTraceTitle>
        <AiTraceSummary>
          1 次重试
          <AiTraceDuration>1.80s</AiTraceDuration>
        </AiTraceSummary>
      </AiTraceHeader>
      <AiTraceAxis />
      <AiTraceSpan value="root" label="diag_agent" kind="agent" startMs={0} durationMs={1800} />
      <AiTraceSpan value="err" label="query_replica_01" kind="tool" depth={1} startMs={140} durationMs={520} status="error" meta="超时" />
      <AiTraceSpan value="retry" label="query_replica_02" kind="tool" depth={1} startMs={760} durationMs={480} gapBeforeMs={100} />
      <AiTraceInspector>
        <span>query_replica_01 · ETIMEDOUT</span>
        <span><bdi dir="ltr">+140ms → 660ms</bdi></span>
      </AiTraceInspector>
      <AiTraceLegend />
    </AiTraceWaterfall>
  )
}`,
    },
  ],
}

export default demo
