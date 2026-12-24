import { AiPromptBarCard } from '@/components/cards/ai-prompt-bar-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <AiPromptBarCard
    onSubmitPrompt={(prompt) => toast({ title: '已发送', description: prompt, status: 'info' })}
  />
)

export default preview
