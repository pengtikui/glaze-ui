import { BatteryCard } from '@/components/cards/battery-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BatteryCard tone="mint" device="MacBook Pro" percent={86} charging remaining="充电中 · 18 分钟充满" />
)

export default preview
