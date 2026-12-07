import * as React from 'react'
import { AiArtifact } from '@/components/ui/ai-artifact'
import { AiCodeBlock } from '@/components/ui/ai-code-block'
import { AiContextMeter, AiModelSelector } from '@/components/ui/ai-context-meter'
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import {
  Conversation,
  ConversationContent,
  Message,
  MessageContent,
} from '@/components/ui/conversation'
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
} from '@/components/ui/prompt-input'
import { Reasoning, ReasoningContent, ReasoningTrigger } from '@/components/ui/reasoning'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'

const SAMPLE_CODE = `import { MetricCard } from './metric-card'

export function LiveMetricsStrip() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <MetricCard label="边缘节点" value="在线" note="24/24 健康" tone="mint" />
      <MetricCard label="实时 QPS" value="54.2k" note="+18% 环比" tone="sky" />
    </div>
  )
}`

export function AiChatWorkbenchBlock() {
  const [model, setModel] = React.useState('glaze-pro')
  const [input, setInput] = React.useState('')
  const [messages, setMessages] = React.useState<
    { role: 'user' | 'assistant'; text: string; reasoning?: string }[]
  >([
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
  ])

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      {
        role: 'assistant',
        text: `已按「${trimmed}」更新。`,
      },
    ])
    setInput('')
  }

  return (
    <Tile tone="white" className="h-[560px] gap-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-2">
        <div className="flex items-center gap-2.5">
          <span className="font-glaze-display text-[17px] font-extrabold text-glaze-sky-900">
            AI 对话
          </span>
          <AiModelSelector
            value={model}
            onValueChange={setModel}
            models={[
              { id: 'glaze-pro', name: 'Glaze Coder Pro', provider: 'Glaze', tag: '推荐', hue: 'periwinkle' },
              { id: 'glaze-fast', name: 'Glaze Flash', provider: 'Glaze', tag: '快速', hue: 'mint' },
            ]}
          />
        </div>
        <div className="flex items-center gap-2">
          <AiContextMeter
            usage={{
              usedTokens: 28400,
              maxTokens: 128000,
              inputTokens: 18200,
              cachedTokens: 6400,
              outputTokens: 3800,
              estimatedCost: '$0.04',
            }}
          />
          <StatusPill status="normal" label="实时同步" size="sm" />
        </div>
      </div>

      <div className="min-h-0 flex-1">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="52%" minSize="34%">
            <div className="flex h-full flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-3">
              <Conversation className="min-h-0 flex-1">
                <ConversationContent className="gap-3 px-2 py-2">
                  {messages.map((m, idx) => (
                    <Message key={idx} from={m.role}>
                      <MessageContent from={m.role}>
                        {m.reasoning && (
                          <Reasoning defaultOpen={false} duration={2} className="mb-2">
                            <ReasoningTrigger />
                            <ReasoningContent>{m.reasoning}</ReasoningContent>
                          </Reasoning>
                        )}
                        <div className="text-[13.5px] leading-relaxed">{m.text}</div>
                      </MessageContent>
                    </Message>
                  ))}
                </ConversationContent>
              </Conversation>

              <div className="flex flex-col gap-2">
                <AiSuggestions>
                  <AiSuggestion
                    suggestion="再加一张错误率卡片"
                    onSelect={(s) => sendMessage(s)}
                  >
                    加错误率卡片
                  </AiSuggestion>
                  <AiSuggestion
                    suggestion="把 QPS 换成近 24 小时趋势图"
                    onSelect={(s) => sendMessage(s)}
                  >
                    换成趋势图
                  </AiSuggestion>
                </AiSuggestions>

                <PromptInput onSubmit={() => sendMessage(input)}>
                  <PromptInputTextarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="描述要改的地方…"
                  />
                  <PromptInputToolbar>
                    <PromptInputSubmit className="ml-auto" disabled={!input.trim()} />
                  </PromptInputToolbar>
                </PromptInput>
              </div>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle variant="gap" hue="periwinkle" />

          <ResizablePanel defaultSize="48%" minSize="32%">
            <AiArtifact
              title="LiveMetricsStrip.tsx"
              className="h-full"
              copyText={SAMPLE_CODE}
              preview={
                <div className="flex h-full flex-col justify-center gap-3 p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-tile bg-glaze-mint-100 p-5 text-glaze-mint-900">
                      <div className="text-[12px] font-medium opacity-75">边缘节点</div>
                      <div className="mt-2 font-glaze-display text-[28px] font-extrabold">在线</div>
                      <div className="mt-1 text-[12px] opacity-80">24/24 健康</div>
                    </div>
                    <div className="rounded-tile bg-glaze-sky-100 p-5 text-glaze-sky-900">
                      <div className="text-[12px] font-medium opacity-75">实时 QPS</div>
                      <div className="mt-2 font-glaze-display text-[28px] font-extrabold tabular-nums">
                        54.2k
                      </div>
                      <div className="mt-1 text-[12px] font-semibold text-glaze-mint-700">+18% 环比</div>
                    </div>
                  </div>
                </div>
              }
              code={<AiCodeBlock code={SAMPLE_CODE} language="tsx" variant="dark" />}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </Tile>
  )
}
