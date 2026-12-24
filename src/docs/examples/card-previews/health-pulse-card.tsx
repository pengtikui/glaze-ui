import { HealthPulseCard } from '@/components/cards/health-pulse-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HealthPulseCard tone="rose" bpm={64} zone="静息 · 正常" />
)

export default preview
