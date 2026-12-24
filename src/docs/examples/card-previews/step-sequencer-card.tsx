import { StepSequencerCard } from '@/components/cards/step-sequencer-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <StepSequencerCard
    title="地下室节拍"
    tracks={[
      { name: '踩镲', hue: 'lemon', sound: 'hat', steps: [0, 2, 4, 6, 8, 10, 12, 14, 15] },
      { name: '军鼓', hue: 'rose', sound: 'snare', steps: [4, 12] },
      { name: '底鼓', hue: 'periwinkle', sound: 'kick', steps: [0, 3, 8, 10] },
      { name: '贝斯', hue: 'aqua', sound: 'bass', steps: [0, 6, 8, 14] },
    ]}
  />
)

export default preview
