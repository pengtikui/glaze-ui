import { FeatureFlagCard } from '@/components/cards/feature-flag-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FeatureFlagCard
    flagKey="checkout-one-page"
    description="单页结算"
    environment="生产"
    defaultRollout={25}
    segments={['内部员工', '上海']}
  />
)

export default preview
