import * as React from 'react'
import { cn } from 'cn'
import { PaperPlaneTilt } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  AiConversation,
  AiConversationContent,
  AiMessage,
  AiMessageContent,
} from '@/components/ui/ai-conversation'
import { Input } from '@/components/ui/input'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface ChatPreviewMessage {
  sender: string
  text: string
  mine?: boolean
  time: string
}

export interface ChatPreviewCardProps extends CardTileProps {
  /** Channel or conversation name */
  channel: string
  /** Messages */
  messages: ChatPreviewMessage[]
  /** Online count text in the top-right corner */
  onlineLabel?: string
  /** Called when a reply is sent */
  onSend?: (text: string) => void
}

export function ChatPreviewCard({
  channel,
  messages,
  onlineLabel = '3 人在线',
  onSend,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: ChatPreviewCardProps) {
  const [list, setList] = React.useState(messages)
  const [draft, setDraft] = React.useState('')

  const handleSend = () => {
    const trimmed = draft.trim()
    if (!trimmed) return
    setList((prev) => [...prev, { sender: '我', text: trimmed, mine: true, time: '刚刚' }])
    setDraft('')
    onSend?.(trimmed)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="chat-preview-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-[17px] font-semibold">{channel}</span>
        <StatusPill status="normal" size="sm">{onlineLabel}</StatusPill>
      </div>

      <AiConversation className="min-h-0 flex-1 rounded-inner bg-glaze-n25/75">
        <AiConversationContent className="gap-3 px-3.5 py-3">
          {list.slice(-6).map((m, i) => (
            <AiMessage key={i} from={m.mine ? 'user' : 'assistant'}>
              <AiMessageContent
                className="px-3.5 py-2 text-[14px] leading-snug"
              >
                <div>{m.text}</div>
                <div
                  className={
                    m.mine
                      ? 'mt-1 text-right text-[12px] text-glaze-n0/65'
                      : 'mt-1 text-[12px] text-(--tile-soft)'
                  }
                >
                  {m.sender} · {m.time}
                </div>
              </AiMessageContent>
            </AiMessage>
          ))}
        </AiConversationContent>
      </AiConversation>

      <div className="flex items-center gap-2">
        <Input
          size="sm"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="回复…"
        />
        <Button size="icon" variant="primary" onClick={handleSend} aria-label="发送">
          <PaperPlaneTilt size={16} weight="fill" />
        </Button>
      </div>
    </Tile>
  )
}
