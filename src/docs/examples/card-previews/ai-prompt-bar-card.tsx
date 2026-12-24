import { AiPromptBarCard } from '@/components/cards/ai-prompt-bar-card'
import type { AiModelOption } from '@/components/ui/ai-context-meter'
import type { CardPreview } from '@/docs/examples/types'

const MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理', hue: 'periwinkle' },
  { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: '编程', hue: 'peach' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '快速', hue: 'mint' },
]

const preview: CardPreview = ({ toast }) => (
  <AiPromptBarCard
    models={MODELS}
    suggestions={['排查线上延迟毛刺', '生成本周营收摘要', '编写单元测试']}
    onSubmitPrompt={(prompt) => toast({ title: '已发送', description: prompt, status: 'info' })}
  />
)

export default preview
