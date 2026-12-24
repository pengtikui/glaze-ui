import { PowerFlowCard } from '@/components/cards/power-flow-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PowerFlowCard
    solarKw={4.8}
    batteryKw={1.6}
    batteryPct={82}
    gridKw={-0.7}
    homeKw={2.5}
  />
)

export default preview
