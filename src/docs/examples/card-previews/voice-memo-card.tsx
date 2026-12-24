import { VoiceMemoCard } from '@/components/cards/voice-memo-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <VoiceMemoCard
    title="和装修队的电话"
    recordedAt="今天 10:24"
    duration={148}
    defaultPosition={56}
    levels={Array.from({ length: 72 }, (_, i) =>
      Math.min(1, 0.16 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23)) * 0.8 + (i % 7 === 0 ? 0.12 : 0)),
    )}
  />
)

export default preview
