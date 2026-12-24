import { QuickFormCard } from '@/components/cards/quick-form-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <QuickFormCard
    tone="white"
    categories={[
      { value: 'incident', label: '线上告警' },
      { value: 'feature', label: '需求变更' },
      { value: 'access', label: '权限申请' },
    ]}
    onSubmitValues={(v) =>
      toast({ title: '工单已提交', description: `${v.title} (${v.category})`, status: 'normal' })
    }
  />
)

export default preview
