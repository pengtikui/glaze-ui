import { GaugeCard } from '@/components/cards/gauge-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <GaugeCard tone="aqua" label="CPU 负载" percent={34} description="4 核心 · 42°C" />
)

export default preview
