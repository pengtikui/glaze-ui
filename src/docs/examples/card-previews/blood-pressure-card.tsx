import { BloodPressureCard } from '@/components/cards/blood-pressure-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BloodPressureCard systolic={118} diastolic={76} pulse={68} measuredAt="今天 07:40" />
)

export default preview
