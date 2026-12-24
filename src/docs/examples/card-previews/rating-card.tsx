import { RatingCard } from '@/components/cards/rating-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <RatingCard tone="lemon" label="应用评分" score="4.9" reviews="2,184 条评价" />
)

export default preview
