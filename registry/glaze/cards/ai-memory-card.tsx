import * as React from 'react'
import { XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface AiMemoryCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card, also the accessible name of the switch */
  title?: string
  /** Facts the assistant keeps between chats */
  memories: AiMemoryItem[]
  /** Whether memory is switched on at first */
  defaultEnabled?: boolean
  /** Called with the new state when the memory switch is toggled */
  onEnabledChange?: (enabled: boolean) => void
  /** Called with the memory that was deleted */
  onForget?: (memory: AiMemoryItem) => void
}

export interface AiMemoryItem {
  id: string
  text: string
  /** When it was learned */
  time: string
}

export function AiMemoryCard({
  title = '记忆',
  memories: initial,
  defaultEnabled = true,
  onEnabledChange,
  onForget,
  size = 't',
  tone = 'white',
  className,
  ...props
}: AiMemoryCardProps) {
  const [enabled, setEnabled] = React.useState(defaultEnabled)
  const [memories, setMemories] = React.useState(initial)

  return (
    <Tile size={size} tone={tone} data-slot="ai-memory-card" className={cn('justify-start gap-4', className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-baseline gap-2">
          <span className="text-base font-semibold">{title}</span>
          <span className="text-xs text-(--tile-soft)">{memories.length} 条</span>
        </span>
        <Switch
          checked={enabled}
          aria-label={title}
          onCheckedChange={(next) => {
            setEnabled(next)
            onEnabledChange?.(next)
          }}
        />
      </div>

      {memories.length === 0 ? (
        <span className="flex-1 content-center text-center text-sm text-(--tile-soft)">还没有记忆</span>
      ) : (
        <ul className={cn('m-0 flex list-none flex-col gap-3.5 p-0 transition-opacity', !enabled && 'opacity-50')}>
          {memories.map((memory) => (
            <li key={memory.id} className="group/memory flex items-start gap-2">
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="line-clamp-2 text-sm">{memory.text}</span>
                <span className="text-xs text-(--tile-soft)">{memory.time}</span>
              </span>
              <Button
                size="icon"
                variant="ghost"
                className="size-7 text-(--tile-soft)"
                aria-label={`忘记：${memory.text}`}
                disabled={!enabled}
                onClick={() => {
                  setMemories((prev) => prev.filter((m) => m.id !== memory.id))
                  onForget?.(memory)
                }}
              >
                <XIcon size={14} />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Tile>
  )
}
