import { BankCardCard } from '@/components/cards/bank-card-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BankCardCard
    tone="ink"
    bank="招商银行 · 一卡通"
    network="UnionPay"
    holder="林清野"
    number="6225 8801 3672 4821"
    expiry="09/29"
    balance="128,460.52"
  />
)

export default preview
