import * as React from 'react'
import { cn } from 'cn'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
} from '@/components/ui/ai-artifact'
import { CopyButton } from '@/components/ui/copy-button'
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
} from '@/components/ui/ai-code-block'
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
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import {
  AiConversation,
  AiConversationContent,
  AiMessage,
  AiMessageContent,
} from '@/components/ui/ai-conversation'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
} from '@/components/ui/ai-prompt-input'
import { AiReasoning, AiReasoningContent, AiReasoningTrigger } from '@/components/ui/ai-reasoning'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'

export interface AiChatWorkbenchBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Workbench title */
  title?: string
  /** Subtitle (session status or workspace summary) */
  subtitle?: string
  /** Available models */
  models?: AiModelOption[]
  /** Model ID selected by default */
  defaultModel?: string
  /** Initial chat messages */
  defaultMessages?: AiWorkbenchMessage[]
  /** Quick prompts */
  suggestions?: AiWorkbenchSuggestion[]
  /** Context window token usage */
  contextUsage?: AiContextUsage
  /** Title of the artifact panel on the right */
  artifactTitle?: string
  /** Source code of the artifact on the right */
  artifactCode?: string
  /** Code language of the artifact on the right */
  artifactLanguage?: string
  /** Custom preview node for the artifact on the right */
  artifactPreview?: React.ReactNode
  /** Called when the model changes */
  onModelChange?: (modelId: string) => void
  /** Called when a message is sent */
  onSend?: (payload: { text: string; model: string }) => void
}

export interface AiWorkbenchMessage {
  /** Message sender */
  role: 'user' | 'assistant'
  /** Message body */
  text: string
  /** Optional reasoning */
  reasoning?: string
}

export interface AiWorkbenchSuggestion {
  /** Chip label */
  label: string
  /** Full prompt sent on click */
  prompt: string
}

const DEFAULT_MODELS: AiModelOption[] = [
  { id: 'sonnet', name: 'Claude Sonnet 4.5', provider: 'Anthropic', tag: '推荐', hue: 'periwinkle' },
  { id: 'flash', name: 'Gemini 2.5 Flash', provider: 'Google', tag: '快速', hue: 'mint' },
]

const DEFAULT_MESSAGES: AiWorkbenchMessage[] = [
  {
    role: 'user',
    text: '做一个边缘监控的指标条，放节点状态和实时 QPS。',
  },
  {
    role: 'assistant',
    reasoning:
      '需要两项指标：节点在线状态、实时 QPS 及环比。用两张并排的指标卡，数据取最近 5 分钟。',
    text: '做好了：左边是节点状态，右边是实时 QPS 和环比。',
  },
]

const DEFAULT_SUGGESTIONS: AiWorkbenchSuggestion[] = [
  { label: '加错误率卡片', prompt: '再加一张错误率卡片' },
  { label: '换成趋势图', prompt: '把 QPS 换成近 24 小时趋势图' },
]

const DEFAULT_CONTEXT_USAGE: AiContextUsage = {
  usedTokens: 28400,
  maxTokens: 128000,
  inputTokens: 18200,
  cachedTokens: 6400,
  outputTokens: 3800,
  estimatedCost: '$0.04',
}

const DEFAULT_ARTIFACT_CODE = `import { MetricCard } from './metric-card'

export function LiveMetricsStrip() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <MetricCard label="边缘节点" value="在线" note="24/24 健康" tone="mint" />
      <MetricCard label="实时 QPS" value="54.2k" note="+18% 环比" tone="sky" />
    </div>
  )
}`

export function AiChatWorkbenchBlock({
  title = 'AI 对话',
  subtitle,
  models = DEFAULT_MODELS,
  defaultModel,
  defaultMessages = DEFAULT_MESSAGES,
  suggestions = DEFAULT_SUGGESTIONS,
  contextUsage = DEFAULT_CONTEXT_USAGE,
  artifactTitle = 'LiveMetricsStrip.tsx',
  artifactCode = DEFAULT_ARTIFACT_CODE,
  artifactLanguage = 'tsx',
  artifactPreview,
  onModelChange,
  onSend,
  className,
  ...props
}: AiChatWorkbenchBlockProps) {
  const [model, setModel] = React.useState(defaultModel ?? models[0]?.id ?? 'sonnet')
  const currentModel = models.find((m) => m.id === model) ?? models[0]
  const [input, setInput] = React.useState('')
  const [messages, setMessages] = React.useState<AiWorkbenchMessage[]>(defaultMessages)

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    if (onSend) {
      setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
      onSend({ text: trimmed, model })
    } else {
      setMessages((prev) => [
        ...prev,
        { role: 'user', text: trimmed },
        {
          role: 'assistant',
          text: `已按「${trimmed}」更新。`,
        },
      ])
    }
    setInput('')
  }

  return (
    <section
      data-slot="ai-chat-workbench-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile tone="white" className="h-[560px] gap-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-baseline gap-2">
              <span className="font-glaze-display text-[17px] font-semibold text-glaze-sky-900">
                {title}
              </span>
              {subtitle && (
                <span className="text-[12px] leading-[16px] text-glaze-n600">{subtitle}</span>
              )}
            </div>
            {currentModel && (
              <AiModelSelector
                value={model}
                onValueChange={(next) => {
                  setModel(next)
                  onModelChange?.(next)
                }}
              >
                <AiModelSelectorTrigger hue={currentModel.hue}>
                  {currentModel.name}
                </AiModelSelectorTrigger>
                <AiModelSelectorContent>
                  <AiModelSelectorGroup>
                    <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
                    {models.map((m) => (
                      <AiModelSelectorItem key={m.id} model={m} />
                    ))}
                  </AiModelSelectorGroup>
                </AiModelSelectorContent>
              </AiModelSelector>
            )}
          </div>
          <div className="flex items-center gap-2">
            <AiContextMeter usage={contextUsage}>
              <AiContextMeterTrigger />
              <AiContextMeterContent>
                <AiContextMeterHeader />
                <AiContextMeterBreakdown />
                <AiContextMeterDetails />
              </AiContextMeterContent>
            </AiContextMeter>
            <StatusPill status="normal" size="sm">实时同步</StatusPill>
          </div>
        </div>

        <div className="min-h-0 flex-1">
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel defaultSize="52%" minSize="34%">
              <div className="flex h-full flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-3">
                <AiConversation className="min-h-0 flex-1">
                  <AiConversationContent className="gap-3 px-2 py-2">
                    {messages.map((m, idx) => (
                      <AiMessage key={idx} from={m.role}>
                        <AiMessageContent>
                          {m.reasoning && (
                            <AiReasoning defaultOpen={false} duration={2} className="mb-2">
                              <AiReasoningTrigger />
                              <AiReasoningContent>{m.reasoning}</AiReasoningContent>
                            </AiReasoning>
                          )}
                          <div className="text-[15px] leading-[24px]">{m.text}</div>
                        </AiMessageContent>
                      </AiMessage>
                    ))}
                  </AiConversationContent>
                </AiConversation>

                <div className="flex flex-col gap-2">
                  {suggestions.length > 0 && (
                    <AiSuggestions>
                      {suggestions.map((s) => (
                        <AiSuggestion
                          key={s.prompt}
                          suggestion={s.prompt}
                          onSelect={(prompt) => sendMessage(prompt)}
                        >
                          {s.label}
                        </AiSuggestion>
                      ))}
                    </AiSuggestions>
                  )}

                  <AiPromptInput onSubmit={() => sendMessage(input)}>
                    <AiPromptInputTextarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="描述要改的地方…"
                    />
                    <AiPromptInputToolbar>
                      <AiPromptInputSubmit className="ml-auto" disabled={!input.trim()} />
                    </AiPromptInputToolbar>
                  </AiPromptInput>
                </div>
              </div>
            </ResizablePanel>

            <ResizableHandle withHandle variant="gap" hue="periwinkle" />

            <ResizablePanel defaultSize="48%" minSize="32%">
              <AiArtifact className="h-full">
                <AiArtifactHeader>
                  <AiArtifactHeading>
                    <AiArtifactTitle>{artifactTitle}</AiArtifactTitle>
                  </AiArtifactHeading>
                  <AiArtifactActions>
                    <AiArtifactViewToggle />
                    <CopyButton value={artifactCode} />
                  </AiArtifactActions>
                </AiArtifactHeader>
                <AiArtifactContent view="preview">
                  {artifactPreview ?? (
                    <div className="flex h-full flex-col justify-center gap-3 p-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-tile bg-glaze-mint-100 p-5 text-glaze-mint-900">
                          <div className="text-[12px] leading-[16px] font-medium opacity-75">边缘节点</div>
                          <div className="mt-2 font-glaze-display text-[32px] leading-[36px] font-bold">在线</div>
                          <div className="mt-1 text-[12px] leading-[16px] opacity-80">24/24 健康</div>
                        </div>
                        <div className="rounded-tile bg-glaze-sky-100 p-5 text-glaze-sky-900">
                          <div className="text-[12px] leading-[16px] font-medium opacity-75">实时 QPS</div>
                          <div className="mt-2 font-glaze-display text-[32px] leading-[36px] font-bold tracking-[-0.02em] tabular-nums">
                            54.2k
                          </div>
                          <div className="mt-1 text-[12px] leading-[16px] font-semibold text-glaze-mint-700">+18% 环比</div>
                        </div>
                      </div>
                    </div>
                  )}
                </AiArtifactContent>
                <AiArtifactContent view="code">
                  <AiCodeBlock code={artifactCode} language={artifactLanguage} variant="dark">
                    <AiCodeBlockHeader>
                      <AiCodeBlockTitle />
                      <AiCodeBlockActions>
                        <AiCodeBlockWrapButton />
                        <AiCodeBlockCopyButton />
                      </AiCodeBlockActions>
                    </AiCodeBlockHeader>
                    <AiCodeBlockContent />
                  </AiCodeBlock>
                </AiArtifactContent>
              </AiArtifact>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </Tile>
    </section>
  )
}
