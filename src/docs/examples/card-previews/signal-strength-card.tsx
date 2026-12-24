import { SignalStrengthCard } from '@/components/cards/signal-strength-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SignalStrengthCard tone="white" ssid="Studio-6G" bars={4} latency="1.2 ms" band="Wi-Fi 6E" />
)

export default preview
