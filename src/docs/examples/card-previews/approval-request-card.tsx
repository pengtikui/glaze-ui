import { ApprovalRequestCard } from '@/components/cards/approval-request-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ApprovalRequestCard
    tone="white"
    title="华东节点弹性扩容预算"
    category="费用审批"
    requester={{
      name: '陈晨',
      role: '基础设施负责人',
      initials: '陈',
      hue: 'lemon',
    }}
    summary="双十二大促期间临时增加 16 台计算节点，预计持续 14 天。"
    amountOrMeta="¥18,400"
    submittedAt="12 分钟前"
    onDecision={(d) =>
      toast({
        title: d === 'approved' ? '已批准该申请' : '已驳回该申请',
        status: d === 'approved' ? 'normal' : 'warning',
      })
    }
  />
)

export default preview
