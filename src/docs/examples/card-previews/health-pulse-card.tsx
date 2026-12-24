import { HealthPulseCard } from '@/components/cards/health-pulse-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HealthPulseCard
    tone="rose"
    bpm={64}
    points={[58, 58, 60, 74, 48, 62, 60, 60, 78, 50, 61, 59, 59]}
    zone="静息 · 正常"
  />
)

export default preview
