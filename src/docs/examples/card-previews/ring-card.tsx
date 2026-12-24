import { RingCard } from '@/components/cards/ring-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <RingCard tone="white" label="完成率" numerator={42} denominator={50} description="本周剩余 8 项任务" />
)

export default preview
