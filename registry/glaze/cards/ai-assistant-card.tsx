import * as React from 'react'
import { cn } from 'cn'
import { SparkleIcon } from '@phosphor-icons/react'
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

export interface AiAssistantTurn {
  /** Unique key of the turn */
  id: string
  /** Who wrote the message */
  role: 'user' | 'assistant'
  /** Message text */
  text: string
  /** Reasoning shown in a collapsed block above an assistant message */
  reasoning?: string
  /** Seconds the reasoning took */
  duration?: number
}

export interface AiAssistantCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Assistant name shown in the header */
  title: string
  /** Model name shown in the header pill; omit to hide it */
  modelLabel?: string
  /** Conversation shown at first */
  defaultTurns?: AiAssistantTurn[]
  /** Called when a message is sent; return or resolve with the reply to append it */
  onSend?: (text: string) => AiAssistantTurn | void | Promise<AiAssistantTurn | void>
}

export function AiAssistantCard({
  title,
  modelLabel,
  defaultTurns = [],
  onSend,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: AiAssistantCardProps) {
  const [turns, setTurns] = React.useState<AiAssistantTurn[]>(defaultTurns)
  const [draft, setDraft] = React.useState('')
  const [status, setStatus] = React.useState<AiPromptInputStatus>('ready')
  // Bumped on every send, on stop and on unmount, so a reply that arrives late is dropped.
  const requestRef = React.useRef(0)

  React.useEffect(() => {
    return () => {
      requestRef.current += 1
    }
  }, [])

  const handleSend = async () => {
    const text = draft.trim()
    if (!text || status === 'streaming') return
    const request = ++requestRef.current
    setTurns((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text }])
    setDraft('')
    setStatus('streaming')
    try {
      const reply = await onSend?.(text)
      if (reply && request === requestRef.current) setTurns((prev) => [...prev, reply])
    } finally {
      if (request === requestRef.current) setStatus('ready')
    }
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="ai-assistant-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-icon bg-glaze-periwinkle-100 text-glaze-periwinkle-700">
            <SparkleIcon size={15} weight="duotone" />
          </span>
          <span className="font-glaze-display text-base font-semibold">{title}</span>
        </div>
        {(status === 'streaming' || modelLabel) && (
          <StatusPill status={status === 'streaming' ? 'info' : 'normal'} size="sm">
            {status === 'streaming' ? '思考中' : modelLabel}
          </StatusPill>
        )}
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
                <p className="m-0 text-sm leading-relaxed">{turn.text}</p>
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
              requestRef.current += 1
              setStatus('ready')
            }}
          />
        </AiPromptInputToolbar>
      </AiPromptInput>
    </Tile>
  )
}
