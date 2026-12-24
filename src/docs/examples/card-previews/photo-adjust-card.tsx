import { PhotoAdjustCard } from '@/components/cards/photo-adjust-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PhotoAdjustCard src="/photos/lake.svg" alt="湖上帆船" defaultAdjustments={{ exposure: 12, saturation: 24 }} />
)

export default preview
