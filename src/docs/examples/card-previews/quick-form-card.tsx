import { QuickFormCard } from '@/components/cards/quick-form-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <QuickFormCard
    tone="white"
    onSubmitValues={(v) =>
      toast({ title: '工单已提交', description: `${v.title} (${v.category})`, status: 'normal' })
    }
  />
)

export default preview
