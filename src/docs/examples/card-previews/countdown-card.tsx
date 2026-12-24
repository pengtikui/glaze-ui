import { CountdownCard } from '@/components/cards/countdown-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CountdownCard tone="sky-dark" label="版本发布倒计时" remaining={6} unit="天" deadlineText="12 月 3 日发布" totalSteps={10} elapsedSteps={4} />
)

export default preview
