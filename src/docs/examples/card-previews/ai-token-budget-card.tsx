import { AiTokenBudgetCard } from '@/components/cards/ai-token-budget-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiTokenBudgetCard
    label="上下文预算"
    usage={{
      usedTokens: 54_800,
      maxTokens: 200_000,
      inputTokens: 21_000,
      cachedTokens: 24_200,
      reasoningTokens: 5_800,
      outputTokens: 3_800,
      estimatedCost: '$0.16',
    }}
    cacheHitRate="64%"
    tone="white"
  />
)

export default preview
