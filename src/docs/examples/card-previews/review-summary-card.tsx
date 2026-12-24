import { ReviewSummaryCard } from '@/components/cards/review-summary-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ReviewSummaryCard
    score={4.6}
    distribution={[1624, 412, 138, 46, 84]}
    keywords={[
      { label: '做工扎实', count: 386 },
      { label: '发货快', count: 271 },
      { label: '颜色好看', count: 198 },
      { label: '偏重', count: 64 },
    ]}
  />
)

export default preview
