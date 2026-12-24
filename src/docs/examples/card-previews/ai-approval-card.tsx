import { AiApprovalCard } from '@/components/cards/ai-approval-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <AiApprovalCard
    title="扩容生产网关"
    description="inference-gateway 副本 6 → 10，每月多 $420。"
    command="kubectl scale deploy/inference-gateway --replicas=10 -n prod-ai"
    risk="high"
    onDecision={(d) =>
      toast({
        title: d === 'approved' ? '已批准' : '已拒绝',
        status: d === 'approved' ? 'normal' : 'warning',
      })
    }
  />
)

export default preview
