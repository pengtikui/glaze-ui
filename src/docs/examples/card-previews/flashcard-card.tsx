import { FlashcardCard } from '@/components/cards/flashcard-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FlashcardCard
    tone="lemon"
    words={[
      { term: 'serendipity', hint: '/ˌserənˈdɪpəti/', meaning: '意外发现美好事物的运气' },
      { term: 'resilient', hint: '/rɪˈzɪliənt/', meaning: '有韧性的，能很快恢复的' },
      { term: 'ambiguous', hint: '/æmˈbɪɡjuəs/', meaning: '含糊的，可作多种解释的' },
    ]}
  />
)

export default preview
