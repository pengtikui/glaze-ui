import { ReceiptCard } from '@/components/cards/receipt-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ReceiptCard
    store="禾木烘焙"
    time="2026-12-24 08:12"
    number="A0318-2247"
    items={[
      { name: '海盐可颂', quantity: 2, price: 16 },
      { name: '全麦吐司', quantity: 1, price: 28 },
      { name: '热美式', quantity: 1, price: 18 },
    ]}
    adjustments={[{ label: '会员优惠', amount: -7.8 }]}
    payment="微信支付"
  />
)

export default preview
