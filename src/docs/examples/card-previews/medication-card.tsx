import { MedicationCard } from '@/components/cards/medication-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MedicationCard
    tone="mint"
    name="阿莫西林"
    dosage="0.5 g · 饭后"
    doses={[{ time: '08:00', taken: true }, { time: '13:00' }, { time: '20:00' }]}
  />
)

export default preview
