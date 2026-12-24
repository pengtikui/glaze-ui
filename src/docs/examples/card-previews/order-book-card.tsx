import { OrderBookCard } from '@/components/cards/order-book-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <OrderBookCard
    tone="white"
    symbol="600519"
    lastPrice={1688.2}
    changePct={1.24}
    asks={[
      { price: 1688.3, size: 12 },
      { price: 1688.5, size: 38 },
      { price: 1688.88, size: 126 },
      { price: 1689.0, size: 254 },
      { price: 1689.5, size: 87 },
    ]}
    bids={[
      { price: 1688.2, size: 46 },
      { price: 1688.0, size: 312 },
      { price: 1687.8, size: 95 },
      { price: 1687.5, size: 168 },
      { price: 1687.0, size: 221 },
    ]}
  />
)

export default preview
