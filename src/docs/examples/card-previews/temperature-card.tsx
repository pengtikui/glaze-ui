import { TemperatureCard } from '@/components/cards/temperature-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TemperatureCard tone="aqua" room="客厅空调" defaultValue={23} mode="制冷" />
)

export default preview
