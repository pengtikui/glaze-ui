import { TradeTicketCard } from '@/components/cards/trade-ticket-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TradeTicketCard
    tone="white"
    symbol="600036"
    name="招商银行"
    lastPrice={38.62}
    available={286500}
    holding={3200}
    lotSize={100}
    feeRate={0.0003}
    defaultQuantity={1000}
  />
)

export default preview
