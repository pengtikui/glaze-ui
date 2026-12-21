import * as React from 'react'
import { cn } from 'cn'
import { Sparkle } from '@phosphor-icons/react'
import {
  AiConversation,
  AiConversationContent,
  AiMessage,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuickToolbar,
} from '@/components/ui/ai-conversation'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  type AiPromptInputStatus,
} from '@/components/ui/ai-prompt-input'
import { AiReasoning, AiReasoningContent, AiReasoningTrigger } from '@/components/ui/ai-reasoning'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface AiAssistantTurn {
  id: string
  role: 'user' | 'assistant'
  text: string
  reasoning?: string
  duration?: number
}

export interface AiAssistantCardProps extends CardTileProps {
  /** Assistant card title */
  title?: string
  /** Current model label */
  modelLabel?: string
  /** Default conversation turns */
  defaultTurns?: AiAssistantTurn[]
  /** Called when a message is sent */
  onSend?: (text: string) => void
}

const DEFAULT_TURNS: AiAssistantTurn[] = [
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

export function AiAssistantCard({
  title = '运维助手',
  modelLabel = 'Gemini 3 Pro',
  defaultTurns = DEFAULT_TURNS,
  onSend,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: AiAssistantCardProps) {
  const [turns, setTurns] = React.useState<AiAssistantTurn[]>(defaultTurns)
  const [draft, setDraft] = React.useState('')
  const [status, setStatus] = React.useState<AiPromptInputStatus>('ready')
  const timerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleSend = () => {
    const text = draft.trim()
    if (!text || status === 'streaming') return
    const userId = `u-${Date.now()}`
    setTurns((prev) => [...prev, { id: userId, role: 'user', text }])
    setDraft('')
    setStatus('streaming')
    onSend?.(text)

    timerRef.current = window.setTimeout(() => {
      setTurns((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          reasoning: `查看与「${text}」相关的集群指标和最近的变更记录。`,
          duration: 1.3,
          text: `已根据「${text}」整理出处理建议和风险清单。`,
        },
      ])
      setStatus('ready')
    }, 850)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="ai-assistant-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-icon bg-glaze-periwinkle-100 text-glaze-periwinkle-700">
            <Sparkle size={15} weight="duotone" />
          </span>
          <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
        </div>
        <StatusPill status={status === 'streaming' ? 'info' : 'normal'} size="sm">{status === 'streaming' ? '思考中' : modelLabel}</StatusPill>
      </div>

      <AiConversation className="max-h-[260px] min-h-[200px] rounded-inner bg-glaze-n25/60">
        <AiConversationContent className="gap-3.5 px-3 py-3">
          {turns.map((turn) => (
            <AiMessage key={turn.id} from={turn.role}>
              <AiMessageAvatar />
              <AiMessageContent>
                {turn.reasoning && (
                  <AiReasoning duration={turn.duration} defaultOpen={false}>
                    <AiReasoningTrigger />
                    <AiReasoningContent>{turn.reasoning}</AiReasoningContent>
                  </AiReasoning>
                )}
                <p className="m-0 text-[14px] leading-relaxed">{turn.text}</p>
                {turn.role === 'assistant' && <AiMessageQuickToolbar textToCopy={turn.text} />}
              </AiMessageContent>
            </AiMessage>
          ))}
        </AiConversationContent>
      </AiConversation>

      <AiPromptInput surface="soft" onSubmit={handleSend}>
        <AiPromptInputTextarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="继续提问…"
          maxRows={2}
        />
        <AiPromptInputToolbar className="justify-end">
          <AiPromptInputSubmit
            status={status}
            disabled={!draft.trim()}
            onStop={() => {
              if (timerRef.current) window.clearTimeout(timerRef.current)
              setStatus('ready')
            }}
          />
        </AiPromptInputToolbar>
      </AiPromptInput>
    </Tile>
  )
}
