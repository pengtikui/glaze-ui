import * as React from 'react'
import { cn } from 'cn'
import { Brain, Globe } from '@phosphor-icons/react'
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

const DEFAULT_MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理', hue: 'periwinkle' },
  { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: '编程', hue: 'peach' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '快速', hue: 'mint' },
]

export interface AiPromptBarCardProps extends CardTileProps {
  title?: string
  placeholder?: string
  suggestions?: string[]
  models?: AiModelOption[]
  onSubmitPrompt?: (prompt: string, opts: { model: string; deepThink: boolean; webSearch: boolean }) => void
  tone?: TileTone
}

export function AiPromptBarCard({
  title = '向 AI 提问',
  placeholder = '输入问题…',
  suggestions = ['排查线上延迟毛刺', '生成本周营收摘要', '编写单元测试'],
  models = DEFAULT_MODELS,
  onSubmitPrompt,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: AiPromptBarCardProps) {
  const [value, setValue] = React.useState('')
  const [model, setModel] = React.useState(models[0]?.id ?? 'gemini-3-pro')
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
        <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
        {lastSent && (
          <span className="max-w-[240px] truncate rounded-full bg-glaze-periwinkle-100 px-2.5 py-0.5 text-[12px] font-semibold text-glaze-periwinkle-900">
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
            <AiModelSelector value={model} onValueChange={setModel}>
              <AiModelSelectorTrigger hue={currentModel?.hue} surface={theme.id === 'white' ? 'white' : 'soft'}>{currentModel?.name}</AiModelSelectorTrigger>
              <AiModelSelectorContent>
                <AiModelSelectorGroup>
                  <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
                  {models.map((m) => (
                    <AiModelSelectorItem key={m.id} model={m} />
                  ))}
                </AiModelSelectorGroup>
              </AiModelSelectorContent>
            </AiModelSelector>
            <AiPromptInputAction
              active={deepThink}
              hue="lilac"
              icon={<Brain size={14} weight="duotone" />}
              onClick={() => setDeepThink((v) => !v)}
            >
              思考
            </AiPromptInputAction>
            <AiPromptInputAction
              active={webSearch}
              hue="sky"
              icon={<Globe size={14} weight="bold" />}
              onClick={() => setWebSearch((v) => !v)}
            >
              联网
            </AiPromptInputAction>
          </AiPromptInputTools>
          <AiPromptInputSubmit disabled={!value.trim()} />
        </AiPromptInputToolbar>
      </AiPromptInput>

      <AiSuggestions layout="scroll">
        {suggestions.map((s) => (
          <AiSuggestion key={s} suggestion={s} onSelect={(text) => submit(text)} />
        ))}
      </AiSuggestions>
    </Tile>
  )
}
