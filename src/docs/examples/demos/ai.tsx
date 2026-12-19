import * as React from 'react'
import { Brain, Globe, Paperclip, Sparkle } from '@phosphor-icons/react'
import { Sparkles } from 'kubai-icons-react/duotone'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiFileTree,
  type AiFileTreeNode,
} from '@/components/ui/ai-artifact'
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
  type AiConfirmationRisk,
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
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'
import {
  AiPlan,
  AiPlanContent,
  AiPlanDescription,
  AiPlanFooter,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
} from '@/components/ui/ai-plan'
import {
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
  InlineCitation,
} from '@/components/ui/ai-sources'
import { AiQueue, AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import { Button } from '@/components/ui/button'
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResult,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
} from '@/components/ui/chain-of-thought'
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
  Message,
  MessageAvatar,
  MessageBranch,
  MessageContent,
  MessageQuickToolbar,
} from '@/components/ui/conversation'
import { CopyButton } from '@/components/ui/copy-button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import {
  PromptInput,
  PromptInputAction,
  PromptInputAttachment,
  PromptInputAttachments,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
  type PromptAttachmentItem,
  type PromptInputStatus,
} from '@/components/ui/prompt-input'
import { Reasoning, ReasoningContent, ReasoningTrigger } from '@/components/ui/reasoning'
import { Tile } from '@/components/ui/tile'
import {
  ToolCall,
  ToolCallContent,
  ToolCallHeader,
  ToolCallInput,
  ToolCallOutput,
} from '@/components/ui/tool-call'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const DEMO_MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理', hue: 'periwinkle' },
  { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: '编程', hue: 'peach' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '极速', hue: 'mint' },
]

function ConversationBranchDemo() {
  const [branch, setBranch] = React.useState(1)
  const variants = [
    '建议将高频读接口接入边缘缓存，并在网关层设置 60s SWR 策略，可将 P99 延迟稳定控制在 45ms 以内。',
    '也可以从数据库层入手：为 created_at 与 tenant_id 建立联合覆盖索引，减少回表扫描开销。',
  ]
  return (
    <div className="w-full max-w-2xl">
      <Message from="assistant">
        <MessageAvatar />
        <MessageContent>
          <p className="m-0">{variants[branch - 1]}</p>
          <div className="flex items-center gap-2">
            <MessageBranch current={branch} total={variants.length} onChange={setBranch} />
            <MessageQuickToolbar
              textToCopy={variants[branch - 1]}
              onRegenerate={() => setBranch((b) => (b === 1 ? 2 : 1))}
            />
          </div>
        </MessageContent>
      </Message>
    </div>
  )
}

function PromptInputInteractiveDemo() {
  const [value, setValue] = React.useState('')
  const [status, setStatus] = React.useState<PromptInputStatus>('ready')
  const [deepThink, setDeepThink] = React.useState(true)
  const [webSearch, setWebSearch] = React.useState(false)
  const [attachments, setAttachments] = React.useState<PromptAttachmentItem[]>([
    { id: 'a1', name: 'orders.ts', size: '14 KB', kind: 'code', hue: 'periwinkle' },
    { id: 'a2', name: '延迟曲线.png', size: '420 KB', kind: 'image', hue: 'lilac' },
  ])

  const handleSubmit = () => {
    if (!value.trim()) return
    setStatus('streaming')
    setValue('')
    window.setTimeout(() => setStatus('ready'), 1200)
  }

  return (
    <div className="w-full max-w-2xl">
      <PromptInput surface="white" onSubmit={handleSubmit}>
        <PromptInputAttachments>
          {attachments.map((a) => (
            <PromptInputAttachment
              key={a.id}
              name={a.name}
              size={a.size}
              kind={a.kind}
              hue={a.hue}
              onRemove={() => setAttachments((prev) => prev.filter((x) => x.id !== a.id))}
            />
          ))}
        </PromptInputAttachments>
        <PromptInputTextarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="给助手发消息…"
        />
        <PromptInputToolbar>
          <PromptInputTools>
            <PromptInputAction
              icon={<Paperclip size={14} weight="bold" />}
              onClick={() =>
                setAttachments((prev) => [
                  ...prev,
                  { id: `f-${Date.now()}`, name: `report-${prev.length + 1}.md`, size: '6 KB', hue: 'sky' },
                ])
              }
            >
              附件
            </PromptInputAction>
            <PromptInputAction
              active={deepThink}
              hue="lilac"
              icon={<Brain size={14} weight="duotone" />}
              onClick={() => setDeepThink((v) => !v)}
            >
              深度思考
            </PromptInputAction>
            <PromptInputAction
              active={webSearch}
              hue="sky"
              icon={<Globe size={14} weight="bold" />}
              onClick={() => setWebSearch((v) => !v)}
            >
              联网搜索
            </PromptInputAction>
          </PromptInputTools>
          <PromptInputSubmit
            status={status}
            disabled={!value.trim()}
            onStop={() => setStatus('ready')}
          />
        </PromptInputToolbar>
      </PromptInput>
    </div>
  )
}

function ReasoningStreamingDemo() {
  const [streaming, setStreaming] = React.useState(true)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Reasoning isStreaming={streaming} duration={3.4} defaultOpen>
        <ReasoningTrigger />
        <ReasoningContent>
          {streaming
            ? '正在对比近 7 天订单接口的慢查询日志，定位延迟升高的时间点…'
            : '延迟从周三 14:00 的发布后开始升高，原因是 orders 表新增的筛选条件没有命中索引。'}
        </ReasoningContent>
      </Reasoning>
      <div className="flex justify-end">
        <Button size="sm" variant="secondary" onClick={() => setStreaming((s) => !s)}>
          {streaming ? '完成' : '重新思考'}
        </Button>
      </div>
    </div>
  )
}

function ConfirmationInteractiveDemo() {
  const [state, setState] = React.useState<AiConfirmationState>('requested')
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <AiConfirmation state={state} risk="high">
        <AiConfirmationHeader>
          <AiConfirmationTitle>执行数据库索引迁移</AiConfirmationTitle>
          <AiConfirmationDescription>
            将在主库 orders 表创建并发索引，预计耗时 18 秒且不阻塞读写。
          </AiConfirmationDescription>
        </AiConfirmationHeader>
        <AiConfirmationCommand>
          CREATE INDEX CONCURRENTLY idx_orders_tenant_created ON orders (tenant_id, created_at DESC);
        </AiConfirmationCommand>
        <AiConfirmationActions>
          <AiConfirmationReject onClick={() => setState('rejected')} />
          <AiConfirmationApprove onClick={() => setState('approved')} />
        </AiConfirmationActions>
      </AiConfirmation>
      {state !== 'requested' && (
        <div className="flex justify-end">
          <Button size="sm" variant="ghost" onClick={() => setState('requested')}>
            重置
          </Button>
        </div>
      )}
    </div>
  )
}

function ContextAndModelDemo() {
  const [model, setModel] = React.useState('gemini-3-pro')
  const current = DEMO_MODELS.find((m) => m.id === model)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AiModelSelector value={model} onValueChange={setModel}>
        <AiModelSelectorTrigger hue={current?.hue}>{current?.name}</AiModelSelectorTrigger>
        <AiModelSelectorContent side="bottom">
          <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
          {DEMO_MODELS.map((m) => (
            <AiModelSelectorItem key={m.id} model={m} />
          ))}
        </AiModelSelectorContent>
      </AiModelSelector>
      <AiContextMeter
        usage={{
          usedTokens: 64_200,
          maxTokens: 200_000,
          inputTokens: 24_800,
          cachedTokens: 28_400,
          reasoningTokens: 6_800,
          outputTokens: 4_200,
          estimatedCost: '$0.19',
        }}
      >
        <AiContextMeterTrigger />
        <AiContextMeterContent>
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
    </div>
  )
}

function FileTreeDemo() {
  const [selected, setSelected] = React.useState('src/services/auth/token.ts')
  const nodes: AiFileTreeNode[] = [
    {
      path: 'src',
      name: 'src/services/auth',
      type: 'folder',
      children: [
        { path: 'src/services/auth/session.ts', name: 'session.ts', type: 'file', status: 'added' },
        { path: 'src/services/auth/token.ts', name: 'token.ts', type: 'file', status: 'added' },
        { path: 'src/services/auth/index.ts', name: 'index.ts', type: 'file', status: 'modified' },
      ],
    },
  ]
  return (
    <div className="w-full max-w-sm">
      <AiFileTree
        nodes={nodes}
        selectedPath={selected}
        onSelectPath={setSelected}
        defaultExpanded={['src']}
      />
    </div>
  )
}

export const AI_DEMOS: Record<string, ComponentDemoGroup> = {
  conversation: {
    hero: {
      align: 'start',
      surface: 'canvas',
      render: () => (
        <Conversation className="h-[320px] w-full rounded-tile bg-glaze-n0">
          <ConversationContent>
            <Message from="user">
              <MessageAvatar label="PT" />
              <MessageContent>
                帮我总结一下上周订单服务的告警。
              </MessageContent>
            </Message>
            <Message from="assistant">
              <MessageAvatar />
              <MessageContent>
                <p className="m-0">
                  上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复；另外 3 条是磁盘用量提醒，暂时不用处理。
                </p>
                <MessageQuickToolbar textToCopy="上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复；另外 3 条是磁盘用量提醒，暂时不用处理。" />
              </MessageContent>
            </Message>
          </ConversationContent>
          <ConversationScrollButton forceVisible />
        </Conversation>
      ),
      code: `import {
  Conversation,
  ConversationContent,
  Message,
  MessageAvatar,
  MessageContent,
  MessageQuickToolbar,
} from '@/components/ui/conversation'

export function Example() {
  return (
    <Conversation className="h-[320px] rounded-tile bg-glaze-n0">
      <ConversationContent>
        <Message from="user">
          <MessageAvatar label="PT" />
          <MessageContent>帮我总结一下上周订单服务的告警。</MessageContent>
        </Message>
        <Message from="assistant">
          <MessageAvatar />
          <MessageContent>
            <p className="m-0">上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复。</p>
            <MessageQuickToolbar textToCopy="上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复。" />
          </MessageContent>
        </Message>
      </ConversationContent>
    </Conversation>
  )
}`,
    },
    examples: [
      {
        id: 'branch-and-actions',
        title: '多版本回复',
        description: 'MessageBranch 切换回复版本，MessageQuickToolbar 放复制和重新生成。',
        render: () => <ConversationBranchDemo />,
        code: `import { Message, MessageAvatar, MessageBranch, MessageContent, MessageQuickToolbar } from '@/components/ui/conversation'`,
      },
      {
        id: 'empty-state',
        title: '空状态',
        render: () => (
          <EmptyState size="lg">
            <EmptyStateIcon icon={Sparkles} hue="periwinkle" />
            <EmptyStateTitle>今天想聊点什么？</EmptyStateTitle>
            <EmptyStateActions>
              <AiSuggestions>
                <AiSuggestion suggestion="总结今天的告警" variant="tinted" hue="sky" />
                <AiSuggestion suggestion="排查订单接口变慢" variant="tinted" hue="mint" />
              </AiSuggestions>
            </EmptyStateActions>
          </EmptyState>
        ),
        code: `import { Sparkles } from 'kubai-icons-react/duotone'
import { EmptyState, EmptyStateActions, EmptyStateIcon, EmptyStateTitle } from '@/components/ui/empty-state'`,
      },
    ],
  },

  'prompt-input': {
    hero: {
      surface: 'canvas',
      render: () => <PromptInputInteractiveDemo />,
      code: `import {
  PromptInput,
  PromptInputAttachments,
  PromptInputTextarea,
  PromptInputToolbar,
  PromptInputTools,
  PromptInputAction,
  PromptInputSubmit,
} from '@/components/ui/prompt-input'

export function Example() {
  return (
    <PromptInput onSubmit={() => {}}>
      <PromptInputTextarea placeholder="给助手发消息…" />
      <PromptInputToolbar>
        <PromptInputTools>
          <PromptInputAction active hue="lilac">深度思考</PromptInputAction>
        </PromptInputTools>
        <PromptInputSubmit status="ready" />
      </PromptInputToolbar>
    </PromptInput>
  )
}`,
    },
    examples: [
      {
        id: 'submit-states',
        title: '发送状态',
        minHeight: 140,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            {(['ready', 'submitted', 'streaming', 'error'] as const).map((st) => (
              <div key={st} className="flex flex-col items-center gap-1.5">
                <PromptInputSubmit status={st} />
                <span className="font-glaze-mono text-[11px] text-glaze-n600">{st}</span>
              </div>
            ))}
          </div>
        ),
        code: `import { PromptInputSubmit } from '@/components/ui/prompt-input'`,
      },
    ],
  },

  reasoning: {
    hero: {
      render: () => <ReasoningStreamingDemo />,
      code: `import { Reasoning, ReasoningTrigger, ReasoningContent } from '@/components/ui/reasoning'

export function Example() {
  return (
    <Reasoning isStreaming={false} duration={3.4} defaultOpen>
      <ReasoningTrigger />
      <ReasoningContent>
        延迟从周三 14:00 的发布后开始升高，原因是 orders 表新增的筛选条件没有命中索引。
      </ReasoningContent>
    </Reasoning>
  )
}`,
    },
    examples: [
      {
        id: 'hues',
        title: '颜色',
        description: 'hue 换底色，可以用来区分不同模型。',
        render: () => (
          <div className="flex w-full max-w-xl flex-col gap-2.5">
            <Reasoning hue="periwinkle" duration={1.9} defaultOpen={false}>
              <ReasoningTrigger>架构规划 · 1.9 秒</ReasoningTrigger>
              <ReasoningContent>已拆解为 4 个独立模块并检查循环依赖。</ReasoningContent>
            </Reasoning>
            <Reasoning hue="aqua" duration={0.8} defaultOpen={false}>
              <ReasoningTrigger>SQL 优化 · 0.8 秒</ReasoningTrigger>
              <ReasoningContent>已将全表扫描改写为覆盖索引分页查询。</ReasoningContent>
            </Reasoning>
          </div>
        ),
        code: `import { Reasoning, ReasoningTrigger, ReasoningContent } from '@/components/ui/reasoning'`,
      },
    ],
  },

  'chain-of-thought': {
    hero: {
      render: () => (
        <div className="w-full max-w-xl">
          <ChainOfThought defaultOpen>
            <ChainOfThoughtHeader badge={<HueTag hue="mint" size="xs">3 步</HueTag>}>
              排查订单接口变慢
            </ChainOfThoughtHeader>
            <ChainOfThoughtContent>
              <ChainOfThoughtStep
                label="查询近 7 天延迟指标"
                description="P99 从周三 14:00 起由 45ms 升到 180ms"
                duration="120ms"
                status="complete"
              />
              <ChainOfThoughtStep
                label="查阅联合索引文档"
                duration="340ms"
                status="complete"
              >
                <ChainOfThoughtSearchResults>
                  <ChainOfThoughtSearchResult href="https://www.postgresql.org/docs/current/indexes-multicolumn.html" hue="periwinkle">
                    postgresql.org/docs/indexes-multicolumn
                  </ChainOfThoughtSearchResult>
                  <ChainOfThoughtSearchResult href="https://www.postgresql.org/docs/current/using-explain.html" hue="sky">
                    postgresql.org/docs/using-explain
                  </ChainOfThoughtSearchResult>
                </ChainOfThoughtSearchResults>
              </ChainOfThoughtStep>
              <ChainOfThoughtStep
                label="在预发环境验证新索引"
                status="active"
              />
            </ChainOfThoughtContent>
          </ChainOfThought>
        </div>
      ),
      code: `import {
  ChainOfThought,
  ChainOfThoughtHeader,
  ChainOfThoughtContent,
  ChainOfThoughtStep,
  ChainOfThoughtSearchResults,
  ChainOfThoughtSearchResult,
} from '@/components/ui/chain-of-thought'`,
    },
    examples: [],
  },

  'tool-call': {
    hero: {
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-3">
          <ToolCall defaultOpen>
            <ToolCallHeader
              name="query_cluster_metrics"
              title="查询集群延迟指标"
              state="output-available"
              duration="184ms"
            />
            <ToolCallContent>
              <ToolCallInput input={{ region: 'ap-east-1', metric: 'p99_ms', window: '1h' }} />
              <ToolCallOutput output={{ p99_ms: 42.6, error_rate: 0.001, healthy: true }} />
            </ToolCallContent>
          </ToolCall>
          <ToolCall defaultOpen={false}>
            <ToolCallHeader
              name="deploy_edge_worker"
              title="推送边缘函数"
              state="output-error"
              duration="620ms"
            />
            <ToolCallContent>
              <ToolCallInput input={{ env: 'staging', region: 'global' }} />
              <ToolCallOutput errorText="Error: Missing CLOUDFLARE_API_TOKEN in environment." />
            </ToolCallContent>
          </ToolCall>
        </div>
      ),
      code: `import { ToolCall, ToolCallHeader, ToolCallContent, ToolCallInput, ToolCallOutput } from '@/components/ui/tool-call'`,
    },
    examples: [],
  },

  'ai-plan': {
    hero: {
      render: () => (
        <div className="w-full max-w-xl">
          <AiPlan completed={2} total={4} streaming>
            <AiPlanHeader>
              <AiPlanTitle>重构认证中间件</AiPlanTitle>
              <AiPlanDescription>预计还需 2 分钟</AiPlanDescription>
            </AiPlanHeader>
            <AiPlanContent>
              <AiPlanStep title="提取 JWT 校验工具函数" status="done" duration="0.6s" />
              <AiPlanStep title="替换旧版 Cookie 解析逻辑" status="done" duration="1.1s" />
              <AiPlanStep title="补充刷新令牌并发锁测试" detail="正在运行 vitest auth.spec.ts" status="running" />
              <AiPlanStep title="更新 API 迁移文档" status="pending" />
            </AiPlanContent>
            <AiPlanFooter>
              <Button size="sm" variant="secondary">暂停</Button>
              <Button size="sm" variant="primary">查看日志</Button>
            </AiPlanFooter>
          </AiPlan>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  AiPlan,
  AiPlanContent,
  AiPlanDescription,
  AiPlanFooter,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
} from '@/components/ui/ai-plan'

export function Example() {
  return (
    <AiPlan completed={2} total={4} streaming>
      <AiPlanHeader>
        <AiPlanTitle>重构认证中间件</AiPlanTitle>
        <AiPlanDescription>预计还需 2 分钟</AiPlanDescription>
      </AiPlanHeader>
      <AiPlanContent>
        <AiPlanStep title="提取 JWT 校验工具函数" status="done" duration="0.6s" />
        <AiPlanStep title="替换旧版 Cookie 解析逻辑" status="done" duration="1.1s" />
        <AiPlanStep title="补充刷新令牌并发锁测试" detail="正在运行 vitest auth.spec.ts" status="running" />
        <AiPlanStep title="更新 API 迁移文档" status="pending" />
      </AiPlanContent>
      <AiPlanFooter>
        <Button size="sm" variant="secondary">暂停</Button>
        <Button size="sm" variant="primary">查看日志</Button>
      </AiPlanFooter>
    </AiPlan>
  )
}`,
    },
    examples: [],
  },

  'ai-confirmation': {
    hero: {
      render: () => <ConfirmationInteractiveDemo />,
      code: `import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationCommand,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation state="requested" risk="high">
      <AiConfirmationHeader>
        <AiConfirmationTitle>执行数据库索引迁移</AiConfirmationTitle>
        <AiConfirmationDescription>将在主库 orders 表创建并发索引。</AiConfirmationDescription>
      </AiConfirmationHeader>
      <AiConfirmationCommand>
        CREATE INDEX CONCURRENTLY idx_orders_tenant ON orders (tenant_id);
      </AiConfirmationCommand>
      <AiConfirmationActions>
        <AiConfirmationReject onClick={() => {}} />
        <AiConfirmationApprove onClick={() => {}} />
      </AiConfirmationActions>
    </AiConfirmation>
  )
}`,
    },
    examples: [
      {
        id: 'risk-levels',
        title: '风险等级',
        description: 'risk 可选 low、medium、high。',
        render: () => (
          <div className="flex w-full max-w-xl flex-col gap-3">
            {(
              [
                ['low', 'approved', '读取只读监控指标', '已自动放行只读 Prometheus 查询。'],
                ['medium', 'requested', '更新预发环境变量', '将新增 FEATURE_AI_TRACE=true。'],
                ['high', 'rejected', '清空生产缓存分片', '已被值班工程师拒绝。'],
              ] as [AiConfirmationRisk, AiConfirmationState, string, string][]
            ).map(([risk, state, title, description]) => (
              <AiConfirmation key={risk} risk={risk} state={state}>
                <AiConfirmationHeader>
                  <AiConfirmationTitle>{title}</AiConfirmationTitle>
                  <AiConfirmationDescription>{description}</AiConfirmationDescription>
                </AiConfirmationHeader>
              </AiConfirmation>
            ))}
          </div>
        ),
        code: `import {
  AiConfirmation,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationTitle,
} from '@/components/ui/ai-confirmation'

export function Example() {
  return (
    <AiConfirmation risk="medium" state="requested">
      <AiConfirmationHeader>
        <AiConfirmationTitle>更新预发环境变量</AiConfirmationTitle>
        <AiConfirmationDescription>将新增 FEATURE_AI_TRACE=true。</AiConfirmationDescription>
      </AiConfirmationHeader>
    </AiConfirmation>
  )
}`,
      },
    ],
  },

  'ai-sources': {
    hero: {
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-4">
          <p className="m-0 text-[14px] leading-relaxed text-glaze-n900">
            用 <code className="rounded bg-glaze-n50 px-1 py-0.5 text-[12px]">CONCURRENTLY</code> 创建索引不会阻塞表的写入
            <InlineCitation
              index={1}
              title="PostgreSQL 文档：CREATE INDEX"
              href="https://www.postgresql.org/docs/current/sql-createindex.html"
              domain="postgresql.org"
              snippet="并发创建索引时不会阻塞对表的插入、更新和删除。"
            />
            ，但耗时更长，失败后会留下无效索引，需要删除后重建
            <InlineCitation
              index={2}
              title="PostgreSQL 文档：REINDEX"
              href="https://www.postgresql.org/docs/current/sql-reindex.html"
              domain="postgresql.org"
              snippet="并发创建失败留下的无效索引可以删除后重建。"
              hue="sky"
            />
            。
          </p>
          <AiSources defaultOpen>
            <AiSourcesTrigger count={2} />
            <AiSourcesContent>
              <AiSourceItem
                title="PostgreSQL 文档：CREATE INDEX"
                href="https://www.postgresql.org/docs/current/sql-createindex.html"
                domain="postgresql.org"
                snippet="并发创建索引时不会阻塞对表的插入、更新和删除。"
                score={0.97}
                hue="sky"
              />
              <AiSourceItem
                title="PostgreSQL 文档：REINDEX"
                href="https://www.postgresql.org/docs/current/sql-reindex.html"
                domain="postgresql.org"
                snippet="并发创建失败留下的无效索引可以删除后重建。"
                score={0.93}
                hue="periwinkle"
              />
            </AiSourcesContent>
          </AiSources>
        </div>
      ),
      code: `import { AiSources, AiSourcesTrigger, AiSourcesContent, AiSourceItem, InlineCitation } from '@/components/ui/ai-sources'`,
    },
    examples: [],
  },

  'ai-code-block': {
    hero: {
      render: () => (
        <div className="flex w-full max-w-2xl flex-col gap-3">
          <AiCodeBlock
            language="diff"
            diff
            code={`--- a/skeleton.css\n+++ b/skeleton.css\n- .skeleton { opacity: 0.5; }\n+ .skeleton {\n+   animation: shimmer 2.2s linear infinite;\n+ }`}
          >
            <AiCodeBlockHeader>
              <AiCodeBlockTitle>src/styles/skeleton.css</AiCodeBlockTitle>
              <AiCodeBlockActions>
                <AiCodeBlockWrapButton />
                <AiCodeBlockCopyButton />
              </AiCodeBlockActions>
            </AiCodeBlockHeader>
            <AiCodeBlockContent />
          </AiCodeBlock>
          <AiTerminal
            command="pnpm run lint && pnpm test"
            output={`✓ Lint passed (0 errors)\n✓ 18 test suites passed\n✓ Done in 12.4s`}
            status="success"
            exitCode={0}
          />
        </div>
      ),
      code: `import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'

const DIFF = \`--- a/skeleton.css
+++ b/skeleton.css
- .skeleton { opacity: 0.5; }
+ .skeleton {
+   animation: shimmer 2.2s linear infinite;
+ }\`

export function Example() {
  return (
    <>
      <AiCodeBlock language="diff" diff code={DIFF}>
        <AiCodeBlockHeader>
          <AiCodeBlockTitle>src/styles/skeleton.css</AiCodeBlockTitle>
          <AiCodeBlockActions>
            <AiCodeBlockWrapButton />
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent className="max-h-60" />
      </AiCodeBlock>
      <AiTerminal
        command="pnpm run lint && pnpm test"
        output="✓ 18 test suites passed"
        status="success"
        exitCode={0}
        className="max-h-50"
      />
    </>
  )
}`,
    },
    examples: [
      {
        id: 'dark-code-block',
        title: '深色与终端',
        description: 'variant="dark" 用深色背景；status="running" 显示光标。',
        render: () => (
          <div className="flex w-full max-w-2xl flex-col gap-3">
            <AiCodeBlock
              variant="dark"
              language="ts"
              code={`const result = await streamText({\n  model: google('gemini-3-pro'),\n  prompt: '总结上周的订单告警',\n})`}
            >
              <AiCodeBlockHeader>
                <AiCodeBlockTitle>agent.ts</AiCodeBlockTitle>
                <AiCodeBlockActions>
                  <AiCodeBlockCopyButton />
                </AiCodeBlockActions>
              </AiCodeBlockHeader>
              <AiCodeBlockContent />
            </AiCodeBlock>
            <AiTerminal
              command="pnpm test --watch"
              output="Running 18 test suites..."
              status="running"
            />
          </div>
        ),
        code: `import { AiCodeBlock, AiTerminal } from '@/components/ui/ai-code-block'`,
      },
    ],
  },

  'ai-suggestions': {
    hero: {
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-4">
          <AiSuggestions>
            <AiSuggestion suggestion="总结今天集群告警" variant="tinted" hue="sky" />
            <AiSuggestion suggestion="生成 SQL 性能诊断" variant="tinted" hue="periwinkle" />
            <AiSuggestion suggestion="编写组件单元测试" variant="neutral" />
          </AiSuggestions>
          <AiQueue
            items={[
              { id: '1', title: '运行类型检查', meta: '运行中', status: 'running' },
              { id: '2', title: '部署到预发环境', meta: '待执行', status: 'pending' },
              { id: '3', title: '安装依赖', meta: '1.1s', status: 'completed' },
            ]}
          />
        </div>
      ),
      code: `import { AiSuggestions, AiSuggestion, AiQueue } from '@/components/ui/ai-suggestions'`,
    },
    examples: [],
  },

  'ai-context-meter': {
    hero: {
      render: () => <ContextAndModelDemo />,
      code: `import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'

const MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理', hue: 'periwinkle' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '极速', hue: 'mint' },
]

export function Example() {
  const [model, setModel] = React.useState('gemini-3-pro')
  const current = MODELS.find((m) => m.id === model)
  return (
    <>
      <AiModelSelector value={model} onValueChange={setModel}>
        <AiModelSelectorTrigger hue={current?.hue}>{current?.name}</AiModelSelectorTrigger>
        <AiModelSelectorContent side="bottom">
          <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
          {MODELS.map((m) => (
            <AiModelSelectorItem key={m.id} model={m} />
          ))}
        </AiModelSelectorContent>
      </AiModelSelector>
      <AiContextMeter usage={{ usedTokens: 64_200, maxTokens: 200_000, inputTokens: 24_800, outputTokens: 4_200 }}>
        <AiContextMeterTrigger />
        <AiContextMeterContent>
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
    </>
  )
}`,
    },
    examples: [],
  },

  'ai-artifact': {
    hero: {
      surface: 'canvas',
      render: () => (
        <div className="flex w-full max-w-2xl flex-col gap-4">
          <AiArtifact>
            <AiArtifactHeader>
              <AiArtifactHeading>
                <AiArtifactTitle badge="TSX">吞吐量卡片</AiArtifactTitle>
                <AiArtifactDescription>2 分钟前生成</AiArtifactDescription>
              </AiArtifactHeading>
              <AiArtifactActions>
                <AiArtifactViewToggle />
                <CopyButton value={`<Tile tone="periwinkle">48.2k tokens</Tile>`} />
              </AiArtifactActions>
            </AiArtifactHeader>
            <AiArtifactContent view="preview">
              <Tile tone="periwinkle" className="p-5 min-h-28">
                <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                  <Sparkle size={14} weight="duotone" />
                  <span>实时推理吞吐</span>
                </div>
                <span className="mt-2 font-glaze-display text-[32px] font-bold">118 tok/s</span>
              </Tile>
            </AiArtifactContent>
            <AiArtifactContent view="code">
              <AiCodeBlock
                language="tsx"
                code={`<Tile tone="periwinkle" className="p-5">\n  <span>实时推理吞吐</span>\n  <strong>118 tok/s</strong>\n</Tile>`}
              >
                <AiCodeBlockHeader>
                  <AiCodeBlockTitle />
                  <AiCodeBlockActions>
                    <AiCodeBlockCopyButton />
                  </AiCodeBlockActions>
                </AiCodeBlockHeader>
                <AiCodeBlockContent />
              </AiCodeBlock>
            </AiArtifactContent>
          </AiArtifact>
          <AiCheckpoint label="检查点 #2 · 已生成卡片" timestamp="11:32" onRestore={() => {}} />
        </div>
      ),
      code: `import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
} from '@/components/ui/ai-artifact'
import { CopyButton } from '@/components/ui/copy-button'

export function Example() {
  return (
    <>
      <AiArtifact defaultView="preview">
        <AiArtifactHeader>
          <AiArtifactHeading>
            <AiArtifactTitle badge="TSX">吞吐量卡片</AiArtifactTitle>
            <AiArtifactDescription>2 分钟前生成</AiArtifactDescription>
          </AiArtifactHeading>
          <AiArtifactActions>
            <AiArtifactViewToggle />
            <CopyButton value={source} />
          </AiArtifactActions>
        </AiArtifactHeader>
        <AiArtifactContent view="preview">{preview}</AiArtifactContent>
        <AiArtifactContent view="code">{code}</AiArtifactContent>
      </AiArtifact>
      <AiCheckpoint label="检查点 #2 · 已生成卡片" timestamp="11:32" onRestore={() => {}} />
    </>
  )
}`,
    },
    examples: [
      {
        id: 'file-tree',
        title: '变更文件',
        render: () => <FileTreeDemo />,
        code: `import { AiFileTree } from '@/components/ui/ai-artifact'`,
      },
    ],
  },
}
