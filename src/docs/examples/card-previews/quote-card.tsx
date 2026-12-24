import { QuoteCard } from '@/components/cards/quote-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <QuoteCard
    tone="white"
    symbol="600519"
    name="贵州茅台"
    price="1,688.50"
    change="+20.56"
    changePct="+1.23%"
    trend="up"
    marketStatus="交易中"
    points={[
      1667.9, 1671.2, 1669.4, 1673.8, 1676.5, 1674.1, 1672.6, 1678.3, 1681.7, 1679.2, 1683.4,
      1686.9, 1684.6, 1685.8, 1688.5,
    ]}
  />
)

export default preview
