import { ClockCard } from '@/components/cards/clock-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ClockCard tone="ink" weekday="上海 · 周五" live />
)

export default preview
