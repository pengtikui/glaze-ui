import { PhotoAdjustCard } from '@/components/cards/photo-adjust-card'
import { SCENES } from '@/lib/scenes'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PhotoAdjustCard src={SCENES.lake} alt="湖上帆船" defaultAdjustments={{ exposure: 12, saturation: 24 }} />
)

export default preview
