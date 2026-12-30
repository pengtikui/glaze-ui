import * as React from 'react'
import {
  BrainIcon,
  ChatCircleDotsIcon,
  DatabaseIcon,
  GlobeIcon,
  PaperclipIcon,
  PlusIcon,
  RobotIcon,
  ShieldCheckIcon,
  SidebarSimpleIcon,
  SlidersHorizontalIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react'
import { AiAgentOpsBlock } from '@/components/blocks/ai-agent-ops-block'
import { AiEvalGuardrailBlock } from '@/components/blocks/ai-eval-guardrail-block'
import { AiKnowledgeRagBlock } from '@/components/blocks/ai-knowledge-rag-block'
import { AiPromptPlaygroundBlock } from '@/components/blocks/ai-prompt-playground-block'
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { AiAgentStatusCard } from '@/components/cards/ai-agent-status-card'
import { AiApprovalCard } from '@/components/cards/ai-approval-card'
import { AiAssistantCard, type AiAssistantTurn } from '@/components/cards/ai-assistant-card'
import { AiClarifyCard } from '@/components/cards/ai-clarify-card'
import { AiGuardrailCard } from '@/components/cards/ai-guardrail-card'
import { AiModelEvalCard, type AiModelEvalRow } from '@/components/cards/ai-model-eval-card'
import { AiPlanQueueCard } from '@/components/cards/ai-plan-queue-card'
import { AiPromptBarCard } from '@/components/cards/ai-prompt-bar-card'
import { AiSourcesCard } from '@/components/cards/ai-sources-card'
import { AiTokenBudgetCard } from '@/components/cards/ai-token-budget-card'
import { AiTraceInspectorCard } from '@/components/cards/ai-trace-inspector-card'
import { AiVoiceCard } from '@/components/cards/ai-voice-card'
import {
  AiWorkspaceConsoleCard,
  type AiWorkspaceFileEntry,
  type AiWorkspaceTreeNode,
} from '@/components/cards/ai-workspace-console-card'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiCheckpointLabel,
  AiCheckpointRestore,
  AiCheckpointTime,
} from '@/components/ui/ai-artifact'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'
import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationCommand,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationTitle,
  type AiConfirmationState,
} from '@/components/ui/ai-confirmation'
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiContextUsage,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'
import {
  AiPlan,
  AiPlanContent,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
  type AiPlanStepItem,
} from '@/components/ui/ai-plan'
import {
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
  AiInlineCitation,
  type AiSourceEntry,
} from '@/components/ui/ai-sources'
import {
  AiQueue,
  AiSuggestion,
  AiSuggestions,
  type AiQueueTask,
} from '@/components/ui/ai-suggestions'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtSearchResult,
  AiChainOfThoughtSearchResults,
  AiChainOfThoughtStep,
} from '@/components/ui/ai-chain-of-thought'
import {
  AiConversation,
  AiConversationContent,
  AiConversationScrollButton,
  AiMessage,
  AiMessageAvatar,
  AiMessageBranch,
  AiMessageContent,
  AiMessageQuickToolbar,
} from '@/components/ui/ai-conversation'
import { CopyButton } from '@/components/ui/copy-button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import {
  AiPromptInput,
  AiPromptInputAction,
  AiPromptInputAttachment,
  AiPromptInputAttachments,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
  type AiPromptAttachmentItem,
  type AiPromptInputStatus,
} from '@/components/ui/ai-prompt-input'
import { AiReasoning, AiReasoningContent, AiReasoningTrigger } from '@/components/ui/ai-reasoning'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'
import type { AiVoiceState } from '@/components/ui/ai-voice'

const STUDIO_MODELS: AiModelOption[] = [
  {
    id: 'gemini-3-pro',
    name: 'Gemini 3 Pro',
    provider: 'Google DeepMind',
    contextWindow: '1M',
    tag: '推理',
    hue: 'accent',
    description: '复杂规划、长上下文',
  },
  {
    id: 'claude-4-sonnet',
    name: 'Claude 4 Sonnet',
    provider: 'Anthropic',
    contextWindow: '200k',
    tag: '编程',
    hue: 'accent',
    description: '代码重构、界面生成',
  },
  {
    id: 'gpt-5-mini',
    name: 'GPT-5 Mini',
    provider: 'OpenAI',
    contextWindow: '128k',
    tag: '快速',
    hue: 'accent',
    description: '响应快，适合简单问答',
  },
]

const STUDIO_SOURCES: AiSourceEntry[] = [
  {
    id: 's1',
    title: 'order-api 慢查询日志 · 近 4 小时',
    url: 'https://example.com/grafana/order-api/slow-queries',
    domain: 'grafana.example.com',
    snippet: 'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC，平均 620ms，全表扫描。',
    score: 0.98,
    hue: 'accent',
  },
  {
    id: 's2',
    title: 'MySQL 8.0 参考手册 — 多列索引',
    url: 'https://dev.mysql.com/doc/refman/8.0/en/multiple-column-indexes.html',
    domain: 'dev.mysql.com',
    snippet: '筛选字段和排序字段按顺序建成复合索引后，查询不再需要额外排序。',
    score: 0.94,
    hue: 'accent',
  },
  {
    id: 's3',
    title: '发布记录 #482 · order-api v3.8.0',
    url: 'https://example.com/deploy/order-api/482',
    domain: 'deploy.example.com',
    snippet: '周二 14:20 发布：订单列表改为按下单时间倒序。',
    score: 0.92,
    hue: 'accent',
  },
  {
    id: 's4',
    title: 'Redis 文档 — 客户端缓存',
    url: 'https://redis.io/docs/latest/develop/use/client-side-caching/',
    domain: 'redis.io',
    snippet: '读多写少的列表适合加缓存，数据变更时主动失效。',
    score: 0.89,
    hue: 'accent',
  },
]

const STUDIO_TREE: AiWorkspaceTreeNode[] = [
  {
    path: 'order-api',
    name: 'order-api',
    type: 'folder',
    children: [
      {
        path: 'order-api/src',
        name: 'src',
        type: 'folder',
        children: [
          { path: 'order-api/src/orders.cache.ts', name: 'orders.cache.ts', type: 'file', status: 'added' },
          { path: 'order-api/src/orders.repository.ts', name: 'orders.repository.ts', type: 'file', status: 'modified' },
          { path: 'order-api/src/orders.service.ts', name: 'orders.service.ts', type: 'file', status: 'modified' },
          { path: 'order-api/src/orders.test.ts', name: 'orders.test.ts', type: 'file', status: 'added' },
        ],
      },
      {
        path: 'order-api/migrations/add_orders_index.sql',
        name: 'add_orders_index.sql',
        type: 'file',
        status: 'added',
      },
    ],
  },
]

const STUDIO_FILES: Record<string, AiWorkspaceFileEntry> = {
  'order-api/src/orders.cache.ts': {
    path: 'order-api/src/orders.cache.ts',
    language: 'ts',
    code: `import { redis } from './redis'
import type { Order } from './orders.types'

const TTL_SECONDS = 60

const key = (userId: string) => \`orders:list:\${userId}\`

export async function getCachedOrders(userId: string): Promise<Order[] | null> {
  const hit = await redis.get(key(userId))
  return hit ? (JSON.parse(hit) as Order[]) : null
}

export async function setCachedOrders(userId: string, orders: Order[]) {
  await redis.set(key(userId), JSON.stringify(orders), 'EX', TTL_SECONDS)
}

export async function invalidateOrders(userId: string) {
  await redis.del(key(userId))
}`,
  },
  'order-api/src/orders.service.ts': {
    path: 'order-api/src/orders.service.ts',
    language: 'ts',
    code: `import { getCachedOrders, setCachedOrders } from './orders.cache'
import { findOrdersByUser } from './orders.repository'

export async function listOrders(userId: string) {
  const cached = await getCachedOrders(userId)
  if (cached) return cached

  const orders = await findOrdersByUser(userId, { limit: 20 })
  await setCachedOrders(userId, orders)
  return orders
}`,
  },
  'order-api/src/orders.test.ts': {
    path: 'order-api/src/orders.test.ts',
    language: 'ts',
    code: `import { expect, test } from 'vitest'
import { listOrders } from './orders.service'

test('returns the latest 20 orders first', async () => {
  const orders = await listOrders('u_1024')
  expect(orders).toHaveLength(20)
  expect(orders[0].createdAt >= orders[1].createdAt).toBe(true)
})`,
  },
  'order-api/migrations/add_orders_index.sql': {
    path: 'order-api/migrations/add_orders_index.sql',
    language: 'sql',
    code: `ALTER TABLE orders
  ADD INDEX idx_user_created (user_id, created_at DESC),
  ALGORITHM = INPLACE,
  LOCK = NONE;`,
  },
  'order-api/src/orders.repository.ts': {
    path: 'order-api/src/orders.repository.ts',
    language: 'diff',
    diff: true,
    code: `--- a/order-api/src/orders.repository.ts
+++ b/order-api/src/orders.repository.ts
@@ -12,9 +12,10 @@
 export function findOrdersByUser(userId: string, { limit }: { limit: number }) {
   return db.query<Order>(
-    \`SELECT * FROM orders
+    \`SELECT id, status, amount, created_at
+     FROM orders FORCE INDEX (idx_user_created)
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT ?\`,
     [userId, limit],
   )
 }`,
  },
}

const EVAL_ROWS: AiModelEvalRow[] = [
  {
    id: 'gemini-3-pro',
    name: 'Gemini 3 Pro',
    provider: 'Google',
    contextWindow: '1M',
    tag: '推理',
    hue: 'accent',
    ttft: '0.42s',
    throughput: '118 tok/s',
    costPer1M: '$1.25',
    reasoningScore: 96,
    codingScore: 95,
    status: 'normal',
  },
  {
    id: 'claude-4-sonnet',
    name: 'Claude 4 Sonnet',
    provider: 'Anthropic',
    contextWindow: '200k',
    tag: '编程',
    hue: 'accent',
    ttft: '0.58s',
    throughput: '92 tok/s',
    costPer1M: '$3.00',
    reasoningScore: 93,
    codingScore: 97,
    status: 'normal',
  },
  {
    id: 'gpt-5-mini',
    name: 'GPT-5 Mini',
    provider: 'OpenAI',
    contextWindow: '128k',
    tag: '快速',
    hue: 'accent',
    ttft: '0.21s',
    throughput: '185 tok/s',
    costPer1M: '$0.30',
    reasoningScore: 86,
    codingScore: 88,
    status: 'info',
  },
  {
    id: 'deepseek-r2',
    name: 'DeepSeek R2',
    provider: 'DeepSeek',
    contextWindow: '128k',
    tag: '低成本',
    hue: 'accent',
    ttft: '0.66s',
    throughput: '78 tok/s',
    costPer1M: '$0.55',
    reasoningScore: 92,
    codingScore: 90,
    status: 'normal',
  },
]

const SESSIONS = [
  { id: 's-1', title: '订单接口延迟排查', model: 'Gemini 3 Pro', time: '刚刚', active: true },
  { id: 's-2', title: '用户表迁移脚本评审', model: 'Claude 4 Sonnet', time: '24 分钟前', active: false },
  { id: 's-3', title: 'Q4 营收预测 SQL', model: 'GPT-5 Mini', time: '昨天', active: false },
]

const ASSISTANT_TURNS: AiAssistantTurn[] = [
  {
    id: 'm1',
    role: 'user',
    text: '帮我分析下今天集群 P99 延迟为什么升高了？',
  },
  {
    id: 'm2',
    role: 'assistant',
    reasoning:
      '1. 检索过去 4 小时网关与数据库指标。\n2. 发现 10:15 起 ap-east-1 节点缓存命中率由 94% 跌至 61%。\n3. 关联发布记录，确认新版本批量索引任务触发了连接池排队。',
    duration: 2.4,
    text: 'P99 延迟升高主要由 10:15 上线的批量重建索引任务导致 Redis 缓存命中率下降（94% → 61%），建议将重建任务限速至 200 req/s 并开启读副本分流。',
  },
]

const PROMPT_SUGGESTIONS = ['排查线上延迟毛刺', '生成本周营收摘要', '编写单元测试']

interface DynamicTurn {
  id: string
  role: 'user' | 'assistant'
  text: string
  reasoning?: string
  duration?: number
  streaming?: boolean
}

type StudioWorkspaceMode = 'studio' | 'ops' | 'rag' | 'eval' | 'playground'

const VOICE_CAPTIONS: Record<AiVoiceState, string> = {
  idle: '点击声波球开始语音值班问答',
  connecting: '正在建立语音通道…',
  listening: '正在聆听：查询华东集群最近 1 小时慢查询',
  thinking: '正在检索 order-api 延迟日志…',
  speaking: 'order-api P99 延迟已从 842ms 降至 118ms，当前无告警。',
}

export function AiStudioDemoPage() {
  const toast = useToast()
  const [workspaceMode, setWorkspaceMode] = React.useState<StudioWorkspaceMode>('studio')
  const [voiceState, setVoiceState] = React.useState<AiVoiceState>('idle')
  const [migrationWindow, setMigrationWindow] = React.useState('立即在线执行（不锁表）')
  const [activeSession, setActiveSession] = React.useState('s-1')
  const [inspectorOpen, setInspectorOpen] = React.useState(true)
  const [inspectorTab, setInspectorTab] = React.useState<'artifact' | 'terminal' | 'files'>('artifact')
  const [selectedFile, setSelectedFile] = React.useState('order-api/src/orders.repository.ts')

  const [model, setModel] = React.useState('gemini-3-pro')
  const currentModel = STUDIO_MODELS.find((m) => m.id === model)
  const [deepThink, setDeepThink] = React.useState(true)
  const [webSearch, setWebSearch] = React.useState(true)
  const [draft, setDraft] = React.useState('')
  const [promptStatus, setPromptStatus] = React.useState<AiPromptInputStatus>('ready')
  const [attachments, setAttachments] = React.useState<AiPromptAttachmentItem[]>([
    { id: 'att-1', name: 'slow-query.log', size: '14 KB', kind: 'file', hue: 'accent' },
  ])

  const [branchIdx, setBranchIdx] = React.useState(1)
  const [approvalState, setApprovalState] = React.useState<AiConfirmationState>('requested')
  const [dynamicTurns, setDynamicTurns] = React.useState<DynamicTurn[]>([])
  const [usage, setUsage] = React.useState<AiContextUsage>({
    usedTokens: 48_200,
    maxTokens: 200_000,
    inputTokens: 18_400,
    cachedTokens: 21_500,
    reasoningTokens: 5_100,
    outputTokens: 3_200,
    estimatedCost: '$0.14',
  })

  const streamTimer = React.useRef<number | null>(null)
  React.useEffect(() => {
    return () => {
      if (streamTimer.current) window.clearTimeout(streamTimer.current)
    }
  }, [])

  const planSteps: AiPlanStepItem[] = [
    { id: 'p1', title: '确定变慢的时间点', detail: '周二 14:20 发布后 P99 从 112ms 升到 842ms', status: 'done', duration: '0.8s' },
    { id: 'p2', title: '找出慢查询', detail: 'orders 列表查询全表扫描', status: 'done', duration: '2.1s' },
    { id: 'p3', title: '加索引和列表缓存', detail: '新增 3 个文件，修改 2 个文件', status: 'done', duration: '1.6s' },
    {
      id: 'p4',
      title: '运行测试并执行迁移',
      detail: '等待审批',
      status: approvalState === 'approved' ? 'done' : approvalState === 'rejected' ? 'skipped' : 'running',
      duration: approvalState === 'approved' ? '1.2s' : undefined,
    },
  ]

  const queueTasks: AiQueueTask[] = [
    { id: 'q1', title: '运行 order-api 单元测试', meta: 'Test', status: approvalState === 'approved' ? 'completed' : 'running' },
    { id: 'q2', title: '执行索引迁移', meta: 'DB', status: approvalState === 'approved' ? 'completed' : 'pending' },
    { id: 'q3', title: '更新接口文档', meta: 'Docs', status: 'completed' },
  ]

  const handleApprove = () => {
    setApprovalState('approved')
    setInspectorOpen(true)
    setInspectorTab('terminal')
    toast({
      title: '测试通过，迁移已执行',
      status: 'normal',
    })
  }

  const handleReject = () => {
    setApprovalState('rejected')
    toast({
      title: '已拒绝执行',
      status: 'warning',
    })
  }

  const handleSend = (overrideText?: string) => {
    const text = (overrideText ?? draft).trim()
    if (!text || promptStatus === 'streaming') return

    const userId = `dyn-u-${Date.now()}`
    const assistantId = `dyn-a-${Date.now()}`

    setDynamicTurns((prev) => [
      ...prev,
      { id: userId, role: 'user', text },
      {
        id: assistantId,
        role: 'assistant',
        reasoning: deepThink
          ? `1. 理解问题「${text}」，查找相关代码和日志。\n2. 整理结论…`
          : undefined,
        text: '',
        streaming: true,
      },
    ])
    setDraft('')
    setPromptStatus('streaming')

    streamTimer.current = window.setTimeout(() => {
      setDynamicTurns((prev) =>
        prev.map((t) =>
          t.id === assistantId
            ? {
                ...t,
                streaming: false,
                duration: deepThink ? 1.8 : undefined,
                text: `关于「${text}」：这次改动只涉及 orders 表的索引和订单列表缓存，不影响下单流程。`,
              }
            : t,
        ),
      )
      setUsage((prev) => ({
        ...prev,
        usedTokens: prev.usedTokens + 1_450,
        outputTokens: (prev.outputTokens ?? 0) + 620,
        reasoningTokens: (prev.reasoningTokens ?? 0) + (deepThink ? 830 : 0),
      }))
      setPromptStatus('ready')
    }, 1100)
  }

  const handleAddMockAttachment = () => {
    const id = `att-${Date.now()}`
    setAttachments((prev) => [
      ...prev,
      {
        id,
        name: `schema-${prev.length + 1}.json`,
        size: '8.4 KB',
        kind: 'file',
        hue: 'accent',
      },
    ])
  }

  const branchReplies = [
    '订单列表变慢是因为周二发布后查询改成按下单时间排序，而 orders 表没有对应的复合索引，每次都全表扫描。加上索引后 P99 预计回到 120ms 左右。',
    '原因是 orders 表缺少 (user_id, created_at) 复合索引。建议先加索引，再给订单列表加 60 秒缓存，两处改动都已写好，等你审批后执行。',
  ]

  return (
    <div className="flex min-h-screen flex-col bg-glaze-canvas text-glaze-n900">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b border-glaze-n100/90 bg-glaze-canvas/95 px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FeatureIcon hue="accent" surface="tinted" size="md"><SparklesIcon /></FeatureIcon>
            <h1 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
              AI 工作台
            </h1>
          </div>

          <div className="max-w-full overflow-x-auto">
            <SegmentedControl
              size="sm"
              value={workspaceMode}
              onValueChange={setWorkspaceMode}
              options={[
                {
                  value: 'studio',
                  label: '对话工作台',
                  icon: <ChatCircleDotsIcon size={14} weight="duotone" />,
                },
                {
                  value: 'ops',
                  label: '代理运营台',
                  icon: <SquaresFourIcon size={14} weight="duotone" />,
                },
                {
                  value: 'rag',
                  label: '知识库 RAG',
                  icon: <DatabaseIcon size={14} weight="duotone" />,
                },
                {
                  value: 'eval',
                  label: '模型评测与护栏',
                  icon: <ShieldCheckIcon size={14} weight="duotone" />,
                },
                {
                  value: 'playground',
                  label: '提示词操场',
                  icon: <SlidersHorizontalIcon size={14} weight="duotone" />,
                },
              ]}
            />
          </div>

          <div className="flex items-center gap-2">
            <AiModelSelector value={model} onValueChange={setModel}>
              <AiModelSelectorTrigger aria-label="选择模型" surface="white" hue={currentModel?.hue}>
                {currentModel?.name}
              </AiModelSelectorTrigger>
              <AiModelSelectorContent side="bottom">
                <AiModelSelectorGroup>
                  <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
                  {STUDIO_MODELS.map((m) => (
                    <AiModelSelectorItem key={m.id} model={m} />
                  ))}
                </AiModelSelectorGroup>
              </AiModelSelectorContent>
            </AiModelSelector>
            <AiContextMeter usage={usage}>
              <AiContextMeterTrigger surface="white" />
              <AiContextMeterContent>
                <AiContextMeterHeader />
                <AiContextMeterBreakdown />
                <AiContextMeterDetails />
              </AiContextMeterContent>
            </AiContextMeter>
            {workspaceMode === 'studio' && (
              <Button
                size="sm"
                variant={inspectorOpen ? 'soft' : 'secondary'}
                hue="accent"
                onClick={() => setInspectorOpen((v) => !v)}
              >
                <SidebarSimpleIcon size={14} weight="bold" />
                <span className="hidden sm:inline">{inspectorOpen ? '收起侧栏' : '展开侧栏'}</span>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      {workspaceMode === 'studio' ? (
        <main className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-12">
          {/* Left Session Rail */}
          <aside aria-label="会话" className="flex flex-col justify-between gap-4 rounded-tile border border-glaze-hairline bg-glaze-n0 p-4 lg:col-span-3 xl:col-span-2">
            <div className="flex flex-col gap-3">
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => {
                  setDynamicTurns([])
                  setApprovalState('requested')
                  toast({ title: '已新建会话', status: 'info' })
                }}
              >
                <PlusIcon size={14} weight="bold" />
                <span>新建会话</span>
              </Button>

              <div className="flex flex-col gap-1">
                <span className="px-2 text-xs font-medium tracking-wide text-glaze-n500 uppercase">
                  最近会话
                </span>
                {SESSIONS.map((s) => {
                  const selected = s.id === activeSession
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSession(s.id)}
                      className={
                        selected
                          ? 'flex w-full cursor-pointer flex-col gap-0.5 rounded-control bg-glaze-accent-50 px-3 py-2.5 text-start outline-none'
                          : 'flex w-full cursor-pointer flex-col gap-0.5 rounded-control px-3 py-2.5 text-start transition-colors hover:bg-glaze-n25 outline-none'
                      }
                    >
                      <span
                        className={
                          selected
                            ? 'truncate text-sm font-semibold text-glaze-accent-900'
                            : 'truncate text-sm font-medium text-glaze-n900'
                        }
                      >
                        {s.title}
                      </span>
                      <span className="flex items-center justify-between text-xs text-glaze-n600">
                        <span>{s.model}</span>
                        <span>{s.time}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-inner bg-glaze-n25 p-3.5 text-glaze-n900">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-glaze-n700">
                  <RobotIcon size={14} weight="duotone" />
                  <span>智能体</span>
                </span>
                <StatusDot status="normal" mode="ripple" size="sm" />
              </div>
              <span className="text-xs text-glaze-n500">
                3 个子智能体在线 · 平均首字延迟 0.42s
              </span>
            </div>
          </aside>

          {/* Center AiConversation Canvas */}
          <section
            className={
              inspectorOpen
                ? 'flex min-h-[700px] flex-col overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0 lg:col-span-9 xl:col-span-6'
                : 'flex min-h-[700px] flex-col overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0 lg:col-span-9 xl:col-span-10'
            }
          >
            <div className="flex items-center justify-between gap-2 border-b border-glaze-n150 px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-glaze-n900">
                  {SESSIONS.find((s) => s.id === activeSession)?.title}
                </span>
                <StatusPill status={promptStatus === 'streaming' ? 'info' : 'normal'} size="sm">{promptStatus === 'streaming' ? '正在生成' : '就绪'}</StatusPill>
              </div>
              <span className="text-xs text-glaze-n500">
                {STUDIO_MODELS.find((m) => m.id === model)?.name}
              </span>
            </div>

            <AiConversation className="min-h-0 flex-1">
              <AiConversationContent>
                {activeSession !== 's-1' && dynamicTurns.length === 0 ? (
                  <EmptyState size="lg" className="flex-1">
                    <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
                    <EmptyStateTitle>
                      {SESSIONS.find((s) => s.id === activeSession)?.title ?? '开始新对话'}
                    </EmptyStateTitle>
                    <EmptyStateActions>
                      <AiSuggestions>
                        <AiSuggestion
                          suggestion="生成延迟诊断报告"
                          variant="tinted"
                          onSelect={(s) => handleSend(s)}
                        />
                        <AiSuggestion
                          suggestion="写一条查本周订单量的 SQL"
                          variant="tinted"
                          onSelect={(s) => handleSend(s)}
                        />
                      </AiSuggestions>
                    </EmptyStateActions>
                  </EmptyState>
                ) : (
                  <>
                    {/* Turn 1: User */}
                    <AiMessage from="user">
                      <AiMessageAvatar label="PT" />
                      <AiMessageContent>
                        订单列表接口这两天 P99 超过 800ms，帮我查一下原因并修掉。
                      </AiMessageContent>
                    </AiMessage>

                    {/* Turn 2: Rich Assistant with AiReasoning + CoT + Tool + Plan + Citations + Sources */}
                    <AiMessage from="assistant">
                      <AiMessageAvatar />
                      <AiMessageContent>
                        <AiReasoning duration={3.6} defaultOpen={false}>
                          <AiReasoningTrigger />
                          <AiReasoningContent>
                            1. 先看网关延迟曲线和最近的发布记录，确定从什么时候开始变慢。{'\n'}
                            2. 对照慢查询日志，看是哪条 SQL 拖慢了接口。{'\n'}
                            3. 改动数据库前先跑测试，迁移需要人工确认。
                          </AiReasoningContent>
                        </AiReasoning>

                        <AiChainOfThought defaultOpen={false}>
                          <AiChainOfThoughtHeader
                            badge={
                              <HueTag hue="mint" size="xs">
                                3 步完成
                              </HueTag>
                            }
                          >
                            已完成 3 步排查
                          </AiChainOfThoughtHeader>
                          <AiChainOfThoughtContent>
                            <AiChainOfThoughtStep
                              label="查询网关 P99 延迟"
                              description="周二 14:20 起从 112ms 升到 842ms"
                              duration="180ms"
                              status="complete"
                            />
                            <AiChainOfThoughtStep
                              label="查找复合索引的写法"
                              description="筛选字段在前，排序字段在后"
                              duration="420ms"
                              status="complete"
                            >
                              <AiChainOfThoughtSearchResults>
                                <AiChainOfThoughtSearchResult href="https://dev.mysql.com/doc/refman/8.0/en/multiple-column-indexes.html" hue="accent">
                                  dev.mysql.com/doc/refman
                                </AiChainOfThoughtSearchResult>
                                <AiChainOfThoughtSearchResult href="https://redis.io/docs/latest/develop/use/client-side-caching/" hue="accent">
                                  redis.io/docs
                                </AiChainOfThoughtSearchResult>
                              </AiChainOfThoughtSearchResults>
                            </AiChainOfThoughtStep>
                            <AiChainOfThoughtStep
                              label="编写索引迁移和缓存代码"
                              duration="310ms"
                              status="complete"
                            />
                          </AiChainOfThoughtContent>
                        </AiChainOfThought>

                        <AiToolCall defaultOpen={false}>
                          <AiToolCallHeader
                            name="query_slow_log"
                            title="查询慢查询日志"
                            state="output-available"
                            duration="240ms"
                          />
                          <AiToolCallContent>
                            <AiToolCallInput input={{ service: 'order-api', window: '4h' }} />
                            <AiToolCallOutput
                              output={{
                                slowQueries: 1284,
                                table: 'orders',
                                avgMs: 620,
                                rowsScanned: 2400000,
                              }}
                            />
                          </AiToolCallContent>
                        </AiToolCall>

                        <AiPlan
                          completed={planSteps.filter((s) => s.status === 'done').length}
                          total={planSteps.length}
                          streaming={approvalState === 'requested'}
                        >
                          <AiPlanHeader>
                            <AiPlanTitle>修复计划</AiPlanTitle>
                          </AiPlanHeader>
                          <AiPlanContent>
                            {planSteps.map((step) => (
                              <AiPlanStep
                                key={step.id}
                                title={step.title}
                                detail={step.detail}
                                status={step.status}
                                duration={step.duration}
                              />
                            ))}
                          </AiPlanContent>
                        </AiPlan>

                        <p className="m-0 text-sm text-glaze-n900">
                          {branchReplies[branchIdx - 1]}
                          <AiInlineCitation
                            index={1}
                            title={STUDIO_SOURCES[0].title}
                            href={STUDIO_SOURCES[0].url}
                            domain={STUDIO_SOURCES[0].domain}
                            snippet={STUDIO_SOURCES[0].snippet}
                          />
                          <AiInlineCitation
                            index={2}
                            title={STUDIO_SOURCES[2].title}
                            href={STUDIO_SOURCES[2].url}
                            domain={STUDIO_SOURCES[2].domain}
                            snippet={STUDIO_SOURCES[2].snippet}
                          />
                        </p>

                        <AiSources defaultOpen={false}>
                          <AiSourcesTrigger count={STUDIO_SOURCES.length} />
                          <AiSourcesContent>
                            {STUDIO_SOURCES.map((src) => (
                              <AiSourceItem
                                key={src.id}
                                title={src.title}
                                href={src.url}
                                domain={src.domain}
                                snippet={src.snippet}
                                score={src.score}
                                hue={src.hue}
                              />
                            ))}
                          </AiSourcesContent>
                        </AiSources>

                        <div className="flex flex-wrap items-center gap-2">
                          <AiMessageBranch
                            value={branchIdx}
                            count={branchReplies.length}
                            onValueChange={setBranchIdx}
                          />
                          <AiMessageQuickToolbar
                            textToCopy={branchReplies[branchIdx - 1]}
                            onRegenerate={() =>
                              setBranchIdx((i) => (i === 1 ? 2 : 1))
                            }
                            onFeedback={(v) =>
                              v &&
                              toast({
                                title: v === 'up' ? '感谢反馈' : '已记录反馈',
                                status: v === 'up' ? 'normal' : 'info',
                              })
                            }
                          />
                        </div>
                      </AiMessageContent>
                    </AiMessage>

                    <AiCheckpoint>
                      <AiCheckpointLabel>检查点 #1 · 代码已修改</AiCheckpointLabel>
                      <AiCheckpointTime>11:28</AiCheckpointTime>
                      <AiCheckpointRestore
                        onClick={() =>
                          toast({
                            title: '已回到检查点 #1',
                            status: 'info',
                          })
                        }
                      />
                    </AiCheckpoint>

                    {/* Turn 3: Human-in-the-loop Confirmation */}
                    <AiMessage from="assistant">
                      <AiMessageAvatar />
                      <AiMessageContent>
                        <AiConfirmation state={approvalState} risk="medium">
                          <AiConfirmationHeader>
                            <AiConfirmationTitle>运行测试并执行索引迁移</AiConfirmationTitle>
                            <AiConfirmationDescription>
                              在 orders 表新增索引 idx_user_created，在线执行，不锁表。
                            </AiConfirmationDescription>
                          </AiConfirmationHeader>
                          <AiConfirmationCommand>pnpm test && pnpm run db:migrate</AiConfirmationCommand>
                          <AiConfirmationActions>
                            <AiConfirmationReject onClick={handleReject} />
                            <AiConfirmationApprove onClick={handleApprove} />
                          </AiConfirmationActions>
                        </AiConfirmation>
                      </AiMessageContent>
                    </AiMessage>

                    {/* Dynamic user-submitted turns */}
                    {dynamicTurns.map((turn) => (
                      <AiMessage key={turn.id} from={turn.role}>
                        <AiMessageAvatar label={turn.role === 'user' ? 'PT' : undefined} />
                        <AiMessageContent>
                          {turn.reasoning && (
                            <AiReasoning
                              streaming={turn.streaming}
                              duration={turn.duration}
                              defaultOpen={Boolean(turn.streaming)}
                            >
                              <AiReasoningTrigger />
                              <AiReasoningContent>{turn.reasoning}</AiReasoningContent>
                            </AiReasoning>
                          )}
                          {turn.text && <p className="m-0">{turn.text}</p>}
                          {turn.role === 'assistant' && !turn.streaming && (
                            <AiMessageQuickToolbar textToCopy={turn.text} />
                          )}
                        </AiMessageContent>
                      </AiMessage>
                    ))}
                  </>
                )}
              </AiConversationContent>
              <AiConversationScrollButton />
            </AiConversation>

            {/* Bottom Suggestions + Prompt Composer */}
            <div className="flex flex-col gap-2.5 border-t border-glaze-n150 p-4">
              <AiSuggestions layout="scroll">
                {[
                  '这个索引会锁表吗？',
                  '缓存什么时候失效？',
                  '写一份故障复盘',
                ].map((s) => (
                  <AiSuggestion key={s} suggestion={s} onSelect={(text) => handleSend(text)} />
                ))}
              </AiSuggestions>

              <AiPromptInput surface="soft" onSubmit={() => handleSend()}>
                <AiPromptInputAttachments>
                  {attachments.map((a) => (
                    <AiPromptInputAttachment
                      key={a.id}
                      name={a.name}
                      size={a.size}
                      kind={a.kind}
                      hue={a.hue}
                      onRemove={() => setAttachments((prev) => prev.filter((x) => x.id !== a.id))}
                    />
                  ))}
                </AiPromptInputAttachments>
                <AiPromptInputTextarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="继续提问…"
                />
                <AiPromptInputToolbar>
                  <AiPromptInputTools>
                    <AiPromptInputAction
                      icon={<PaperclipIcon size={14} weight="bold" />}
                      onClick={handleAddMockAttachment}
                    >
                      附件
                    </AiPromptInputAction>
                    <AiPromptInputAction
                      active={deepThink}
                      icon={<BrainIcon size={14} weight="duotone" />}
                      onClick={() => setDeepThink((v) => !v)}
                    >
                      深度思考
                    </AiPromptInputAction>
                    <AiPromptInputAction
                      active={webSearch}
                      icon={<GlobeIcon size={14} weight="bold" />}
                      onClick={() => setWebSearch((v) => !v)}
                    >
                      联网检索
                    </AiPromptInputAction>
                  </AiPromptInputTools>

                  <div className="flex items-center gap-2">
                    <AiContextMeter usage={usage}>
                      <AiContextMeterTrigger surface="white" />
                      <AiContextMeterContent>
                        <AiContextMeterHeader />
                        <AiContextMeterBreakdown />
                        <AiContextMeterDetails />
                      </AiContextMeterContent>
                    </AiContextMeter>
                    <AiPromptInputSubmit
                      status={promptStatus}
                      disabled={!draft.trim()}
                      onStop={() => {
                        if (streamTimer.current) window.clearTimeout(streamTimer.current)
                        setPromptStatus('ready')
                      }}
                    />
                  </div>
                </AiPromptInputToolbar>
              </AiPromptInput>
            </div>
          </section>

          {/* Right Inspector Panel */}
          {inspectorOpen && (
            <aside aria-label="工作区" className="flex flex-col gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-4 lg:col-span-12 xl:col-span-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-semibold text-glaze-n900">
                  工作区
                </span>
                <SegmentedControl
                  size="sm"
                  value={inspectorTab}
                  onValueChange={setInspectorTab}
                  options={[
                    { value: 'artifact', label: '预览' },
                    { value: 'terminal', label: '终端' },
                    { value: 'files', label: '文件' },
                  ]}
                />
              </div>

              {inspectorTab === 'artifact' && (
                <AiArtifact className="flex-1 bg-glaze-n25/60">
                  <AiArtifactHeader>
                    <AiArtifactHeading>
                      <AiArtifactTitle badge="SQL">修复效果预估</AiArtifactTitle>
                    </AiArtifactHeading>
                    <AiArtifactActions>
                      <AiArtifactViewToggle />
                      <CopyButton
                        value={STUDIO_FILES['order-api/migrations/add_orders_index.sql'].code}
                      />
                    </AiArtifactActions>
                  </AiArtifactHeader>
                  <AiArtifactContent view="preview">
                    <div className="flex flex-col gap-3">
                      <Tile tone="accent" className="min-h-28 p-5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium">订单列表 P99</span>
                          <span className="text-xs font-medium">
                            <bdi dir="ltr">-86%</bdi>
                          </span>
                        </div>
                        <span className="mt-2 font-glaze-display text-3xl font-bold tracking-tight tabular-nums">
                          118 ms
                        </span>
                        <span className="mt-1 text-xs opacity-80">
                          修复前 842 ms
                        </span>
                      </Tile>
                      <div className="grid grid-cols-2 gap-3">
                        <Tile tone="white" className="min-h-24 p-5">
                          <span className="text-xs font-medium text-glaze-n700">缓存命中率</span>
                          <span className="mt-auto font-glaze-display text-xl font-semibold tabular-nums">
                            92%
                          </span>
                        </Tile>
                        <Tile tone="white" className="min-h-24 p-5">
                          <span className="text-xs font-medium text-glaze-n700">单次扫描行数</span>
                          <span className="mt-auto font-glaze-display text-xl font-semibold tabular-nums">
                            20
                          </span>
                        </Tile>
                      </div>
                    </div>
                  </AiArtifactContent>
                  <AiArtifactContent view="code">
                    <AiCodeBlock
                      code={STUDIO_FILES['order-api/migrations/add_orders_index.sql'].code}
                      language="sql"
                    >
                      <AiCodeBlockHeader>
                        <AiCodeBlockTitle>add_orders_index.sql</AiCodeBlockTitle>
                        <AiCodeBlockActions>
                          <AiCodeBlockWrapButton />
                          <AiCodeBlockCopyButton />
                        </AiCodeBlockActions>
                      </AiCodeBlockHeader>
                      <AiCodeBlockContent className="max-h-85" />
                    </AiCodeBlock>
                  </AiArtifactContent>
                </AiArtifact>
              )}

              {inspectorTab === 'terminal' && (
                <div className="flex flex-1 flex-col gap-3">
                  <AiTerminal
                    command="pnpm test && pnpm run db:migrate"
                    status={
                      approvalState === 'approved'
                        ? 'success'
                        : approvalState === 'rejected'
                          ? 'error'
                          : 'running'
                    }
                    exitCode={
                      approvalState === 'approved' ? 0 : approvalState === 'rejected' ? 1 : undefined
                    }
                    output={
                      approvalState === 'approved'
                        ? '▶ Running order-api tests...\n✓ 48 passed, 0 failed\n▶ Applying add_orders_index.sql\n✓ Index idx_user_created created in 3.2s'
                        : approvalState === 'rejected'
                          ? '✖ Command rejected by reviewer.'
                          : '⏳ Waiting for approval...'
                    }
                    className="max-h-[261px]"
                  />
                  <AiQueue
                    items={queueTasks}
                    title="后台任务"
                  />
                </div>
              )}

              {inspectorTab === 'files' && (
                <div className="flex flex-1 flex-col gap-3">
                  <TreeView
                    value={selectedFile}
                    onValueChange={(p) => {
                      if (STUDIO_FILES[p]) setSelectedFile(p)
                    }}
                    defaultExpanded={['order-api', 'order-api/src']}
                  >
                    <TreeViewItem value="order-api" branch>
                      <TreeViewItemTrigger className="text-xs">
                        <span className="truncate font-glaze-mono">order-api</span>
                      </TreeViewItemTrigger>
                      <TreeViewItemContent>
                        <TreeViewItem value="order-api/src" branch>
                          <TreeViewItemTrigger className="text-xs">
                            <span className="truncate font-glaze-mono">src</span>
                          </TreeViewItemTrigger>
                          <TreeViewItemContent>
                            <TreeViewItem value="order-api/src/orders.cache.ts">
                              <TreeViewItemTrigger className="text-xs">
                                <span className="truncate font-glaze-mono">orders.cache.ts</span>
                                <HueTag hue="mint" size="xs" className="ms-auto">A</HueTag>
                              </TreeViewItemTrigger>
                            </TreeViewItem>
                            <TreeViewItem value="order-api/src/orders.repository.ts">
                              <TreeViewItemTrigger className="text-xs">
                                <span className="truncate font-glaze-mono">orders.repository.ts</span>
                                <HueTag hue="peach" size="xs" className="ms-auto">M</HueTag>
                              </TreeViewItemTrigger>
                            </TreeViewItem>
                            <TreeViewItem value="order-api/src/orders.service.ts">
                              <TreeViewItemTrigger className="text-xs">
                                <span className="truncate font-glaze-mono">orders.service.ts</span>
                                <HueTag hue="peach" size="xs" className="ms-auto">M</HueTag>
                              </TreeViewItemTrigger>
                            </TreeViewItem>
                            <TreeViewItem value="order-api/src/orders.test.ts">
                              <TreeViewItemTrigger className="text-xs">
                                <span className="truncate font-glaze-mono">orders.test.ts</span>
                                <HueTag hue="mint" size="xs" className="ms-auto">A</HueTag>
                              </TreeViewItemTrigger>
                            </TreeViewItem>
                          </TreeViewItemContent>
                        </TreeViewItem>
                        <TreeViewItem value="order-api/migrations/add_orders_index.sql">
                          <TreeViewItemTrigger className="text-xs">
                            <span className="truncate font-glaze-mono">add_orders_index.sql</span>
                            <HueTag hue="mint" size="xs" className="ms-auto">A</HueTag>
                          </TreeViewItemTrigger>
                        </TreeViewItem>
                      </TreeViewItemContent>
                    </TreeViewItem>
                  </TreeView>
                  {STUDIO_FILES[selectedFile] && (
                    <AiCodeBlock
                      code={STUDIO_FILES[selectedFile].code}
                      language={STUDIO_FILES[selectedFile].language}
                      diff={STUDIO_FILES[selectedFile].diff}
                    >
                      <AiCodeBlockHeader>
                        <AiCodeBlockTitle>{STUDIO_FILES[selectedFile].path}</AiCodeBlockTitle>
                        <AiCodeBlockActions>
                          <AiCodeBlockWrapButton />
                          <AiCodeBlockCopyButton />
                        </AiCodeBlockActions>
                      </AiCodeBlockHeader>
                      <AiCodeBlockContent className="max-h-65" />
                    </AiCodeBlock>
                  )}
                </div>
              )}
            </aside>
          )}
        </main>
      ) : workspaceMode === 'ops' ? (
        /* Mode 2: Agent Operations + AI Cards Suite */
        <main className="mx-auto flex w-full max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
          <AiAgentOpsBlock title="代理运营台" tokenUsage={usage} />

          <Grid>
            <AiAgentStatusCard
              agentName="代码助手"
              modelName="Gemini 3 Pro"
              status="normal"
              statusText="运行中"
              activeSubagents={3}
              ttft="0.42s"
              hue="accent"
              tone="accent"
            />
            <AiTokenBudgetCard
              label="上下文用量"
              usage={usage}
              cacheHitRate="64%"
              tone="white"
            />
            <AiPromptBarCard
              title="发送指令"
              models={STUDIO_MODELS}
              suggestions={PROMPT_SUGGESTIONS}
              onSubmitPrompt={(prompt) =>
                toast({
                  title: '已发送',
                  description: prompt,
                  status: 'info',
                })
              }
            />

            <AiVoiceCard
              title="值班语音助手"
              modelLabel="Realtime · 语音"
              state={voiceState}
              onStateChange={setVoiceState}
              caption={VOICE_CAPTIONS[voiceState]}
              duration="00:42"
            />
            <AiClarifyCard
              title="索引迁移执行窗口"
              value={migrationWindow}
              onValueChange={(value) => {
                setMigrationWindow(value)
                toast({ title: '已确认执行窗口', description: value, status: 'normal' })
              }}
              options={[
                {
                  value: '立即在线执行（不锁表）',
                  description: 'INPLACE 算法，预计耗时 18 秒',
                  shortcut: '1',
                },
                {
                  value: '今晚 02:00 低峰期执行',
                  description: '自动排期，完成后发送通知',
                  shortcut: '2',
                },
                {
                  value: '仅在预发环境演练',
                  description: '验证执行计划后再排期',
                  shortcut: '3',
                },
              ]}
              placeholder="输入其他执行窗口…"
              tone="white"
            />

            <AiGuardrailCard
              title="慢查询日志包含用户手机号"
              description="导出样本命中敏感字段策略，已自动脱敏遮蔽。"
              kind="pii"
              ruleName="PII-PHONE-04"
              redactedLabel="手机号"
              excerptBefore="WHERE user_id = 1024 AND phone = '"
              excerptSecret="138-0013-8000"
              excerptAfter="' ORDER BY created_at DESC"
              onAllow={() => toast({ title: '已放行脱敏样本', status: 'normal' })}
              onBlock={() => toast({ title: '已保持拦截', status: 'warning' })}
              tone="white"
            />
            <AiApprovalCard
              title="生产集群扩容"
              description="inference-gateway 副本数由 6 扩到 10，每月预算增加 $420。"
              command="kubectl scale deploy/inference-gateway --replicas=10 -n prod-ai"
              risk="high"
              onDecision={(d) =>
                toast({
                  title: d === 'approved' ? '已批准扩容' : '已拒绝扩容',
                  status: d === 'approved' ? 'normal' : 'warning',
                })
              }
            />

            <AiAssistantCard
              title="运维助手"
              modelLabel="Gemini 3 Pro"
              defaultTurns={ASSISTANT_TURNS}
              onSend={(text) =>
                new Promise<AiAssistantTurn>((resolve) => {
                  window.setTimeout(() => {
                    resolve({
                      id: `a-${Date.now()}`,
                      role: 'assistant',
                      reasoning: `查看与「${text}」相关的集群指标和最近的变更记录。`,
                      duration: 1.3,
                      text: `已根据「${text}」整理出处理建议和风险清单。`,
                    })
                  }, 850)
                })
              }
            />
            <AiTraceInspectorCard
              title="根因排查"
              summary="已完成 3 步"
              steps={[
                { id: '1', label: '拉取 ap-east-1 网关 P99 延迟', status: 'complete', duration: '140ms' },
                {
                  id: '2',
                  label: '比对最近 2 小时发布记录与缓存命中率',
                  status: 'complete',
                  duration: '260ms',
                  links: [{ label: 'grafana/latency', href: 'https://grafana.yunfan.io/d/latency' }],
                },
                { id: '3', label: '生成限速与读副本分流方案', status: 'complete', duration: '390ms' },
              ]}
              toolCall={{
                name: 'query_prometheus',
                title: '查询集群延迟指标',
                state: 'output-available',
                duration: '140ms',
                input: { cluster: 'ap-east-1', metric: 'http_p99_ms', window: '4h' },
                output: { peakMs: 842, baselineMs: 112, cacheHitDrop: '-33%' },
              }}
            />

            <AiPlanQueueCard
              planTitle="发布流程迁移"
              steps={planSteps}
              queueItems={queueTasks}
              tone="white"
            />
            <AiSourcesCard sources={STUDIO_SOURCES} tone="white" />

            <AiWorkspaceConsoleCard
              tree={STUDIO_TREE}
              files={STUDIO_FILES}
              defaultPath="order-api/src/orders.repository.ts"
              terminalCommand="pnpm run typecheck && pnpm test"
              terminalOutput={'✓ 0 TypeScript diagnostics\n✓ 42/42 assertions passed in 1.18s'}
            />

            <AiModelEvalCard
              rows={EVAL_ROWS}
              defaultModelId={model}
              onSelectDefault={(id) => {
                setModel(id)
                toast({ title: '已切换默认模型', description: id, status: 'normal' })
              }}
            />
          </Grid>
        </main>
      ) : workspaceMode === 'rag' ? (
        /* Mode 3: Knowledge Base RAG */
        <main className="mx-auto flex w-full max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
          <AiKnowledgeRagBlock title="知识库 RAG" />
        </main>
      ) : workspaceMode === 'eval' ? (
        /* Mode 4: Model Eval & Guardrails */
        <main className="mx-auto flex w-full max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
          <AiEvalGuardrailBlock
            title="模型评测与护栏"
            models={EVAL_ROWS}
            defaultModelId={model}
            onSelectModel={setModel}
          />
        </main>
      ) : (
        /* Mode 5: Prompt Playground */
        <main className="mx-auto flex w-full max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
          <AiPromptPlaygroundBlock title="提示词操场" />
        </main>
      )}
    </div>
  )
}
