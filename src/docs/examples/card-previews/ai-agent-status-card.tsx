import { AiAgentStatusCard } from '@/components/cards/ai-agent-status-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiAgentStatusCard
    agentName="代码助手"
    modelName="Gemini 3 Pro"
    status="normal"
    statusText="运行中"
    activeSubagents={3}
    ttft="0.42s"
    tone="mint"
  />
)

export default preview
