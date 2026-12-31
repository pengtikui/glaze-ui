import * as React from 'react'
import { cn } from 'cn'
import { BrainIcon, GlobeIcon } from '@phosphor-icons/react'
import {
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import {
  AiPromptInput,
  AiPromptInputAction,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface AiPromptBarCardProps extends CardTileProps<'w' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Hint shown in the empty input */
  placeholder?: string
  /** Prompt chips below the input; clicking one submits it; omit to hide them */
  suggestions?: string[]
  /** Models offered in the selector; the first one is selected at first; omit to hide the selector */
  models?: AiModelOption[]
  /** Called on submit or chip click with the trimmed prompt, the selected model id (if any) and toggle states */
  onSubmitPrompt?: (prompt: string, opts: { model?: string; deepThink: boolean; webSearch: boolean }) => void
  /** Card background */
  tone?: TileTone
}

export function AiPromptBarCard({
  title = '向 AI 提问',
  placeholder = '输入问题…',
  suggestions = [],
  models = [],
  onSubmitPrompt,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: AiPromptBarCardProps) {
  const [value, setValue] = React.useState('')
  const [model, setModel] = React.useState(models[0]?.id)
  const currentModel = models.find((m) => m.id === model) ?? models[0]
  const [deepThink, setDeepThink] = React.useState(true)
  const [webSearch, setWebSearch] = React.useState(false)
  const [lastSent, setLastSent] = React.useState<string | null>(null)
  const theme = TILE_THEMES[tone]

  const submit = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setLastSent(trimmed)
    setValue('')
    onSubmitPrompt?.(trimmed, { model, deepThink, webSearch })
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="ai-prompt-bar-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-glaze-display text-base font-semibold">{title}</span>
        {lastSent && (
          <span className="max-w-[240px] truncate rounded-full bg-glaze-accent-100 px-2.5 py-0.5 text-xs font-medium text-glaze-accent-900">
            已发送：{lastSent}
          </span>
        )}
      </div>

      <AiPromptInput surface={theme.id === 'white' ? 'soft' : 'white'} onSubmit={() => submit(value)}>
        <AiPromptInputTextarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          maxRows={3}
        />
        <AiPromptInputToolbar>
          <AiPromptInputTools>
            {currentModel && (
              <AiModelSelector value={model} onValueChange={setModel}>
                <AiModelSelectorTrigger aria-label="选择模型" hue={currentModel.hue} surface={theme.id === 'white' ? 'white' : 'soft'}>{currentModel.name}</AiModelSelectorTrigger>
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
            <AiPromptInputAction
              active={deepThink}
              hue="lilac"
              icon={<BrainIcon size={14} weight="duotone" />}
              onClick={() => setDeepThink((v) => !v)}
            >
              思考
            </AiPromptInputAction>
            <AiPromptInputAction
              active={webSearch}
              hue="sky"
              icon={<GlobeIcon size={14} weight="bold" />}
              onClick={() => setWebSearch((v) => !v)}
            >
              联网
            </AiPromptInputAction>
          </AiPromptInputTools>
          <AiPromptInputSubmit disabled={!value.trim()} />
        </AiPromptInputToolbar>
      </AiPromptInput>

      {suggestions.length > 0 && (
        <AiSuggestions layout="scroll">
          {suggestions.map((s) => (
            <AiSuggestion key={s} suggestion={s} onSelect={(text) => submit(text)} />
          ))}
        </AiSuggestions>
      )}
    </Tile>
  )
}
