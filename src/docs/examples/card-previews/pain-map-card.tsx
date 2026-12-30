import { PainMapCard } from '@/components/cards/pain-map-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PainMapCard defaultSide="back" defaultLevels={{ 'back-waist': 3, 'back-shoulder-b': 1, 'back-neck': 2, 'front-knee-a': 1 }} />
)

export default preview
