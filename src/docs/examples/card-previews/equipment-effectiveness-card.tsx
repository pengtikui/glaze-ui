import { EquipmentEffectivenessCard } from '@/components/cards/equipment-effectiveness-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <EquipmentEffectivenessCard machine="3 号注塑机" period="今天早班" plannedMinutes={480} availability={88} performance={82} quality={97} target={80} />
)

export default preview
