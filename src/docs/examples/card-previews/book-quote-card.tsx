import { BookQuoteCard } from '@/components/cards/book-quote-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BookQuoteCard
    quote="她把地图折好放回抽屉，心想，迷路也是一种认识城市的办法。"
    highlight="迷路也是一种认识城市的办法"
    book="河岸散步"
    author="温以宁"
    page={86}
    defaultLiked
  />
)

export default preview
