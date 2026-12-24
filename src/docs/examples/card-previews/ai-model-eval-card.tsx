import { AiModelEvalCard } from '@/components/cards/ai-model-eval-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <AiModelEvalCard
    rows={[
      { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理强', hue: 'periwinkle', ttft: '0.42s', throughput: '118 tok/s', costPer1M: '$1.25', reasoningScore: 96, codingScore: 95, status: 'normal' },
      { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: '擅长编码', hue: 'peach', ttft: '0.58s', throughput: '92 tok/s', costPer1M: '$3.00', reasoningScore: 93, codingScore: 97, status: 'normal' },
      { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '速度快', hue: 'mint', ttft: '0.21s', throughput: '185 tok/s', costPer1M: '$0.30', reasoningScore: 86, codingScore: 88, status: 'info' },
    ]}
    onSelectDefault={(id) => toast({ title: '已设为默认模型', description: id, status: 'normal' })}
  />
)

export default preview
