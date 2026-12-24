import { WaterIntakeCard } from '@/components/cards/water-intake-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WaterIntakeCard tone="sky" defaultValue={5} goal={8} />
)

export default preview
