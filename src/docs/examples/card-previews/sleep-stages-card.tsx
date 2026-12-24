import { SleepStagesCard } from '@/components/cards/sleep-stages-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SleepStagesCard
    start="23:36"
    end="07:12"
    stages={[
      { kind: 'awake', minutes: 8 },
      { kind: 'light', minutes: 34 },
      { kind: 'deep', minutes: 48 },
      { kind: 'light', minutes: 42 },
      { kind: 'rem', minutes: 22 },
      { kind: 'light', minutes: 38 },
      { kind: 'deep', minutes: 36 },
      { kind: 'light', minutes: 46 },
      { kind: 'rem', minutes: 34 },
      { kind: 'awake', minutes: 6 },
      { kind: 'light', minutes: 52 },
      { kind: 'rem', minutes: 44 },
      { kind: 'light', minutes: 36 },
      { kind: 'awake', minutes: 10 },
    ]}
  />
)

export default preview
