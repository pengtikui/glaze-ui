import { MarketSentimentCard } from '@/components/cards/market-sentiment-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MarketSentimentCard tone="white" score={68} label="贪婪" yesterday={62} lastWeek={74} />
)

export default preview
