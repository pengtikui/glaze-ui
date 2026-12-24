import { OrderTrackingCard } from '@/components/cards/order-tracking-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <OrderTrackingCard
    tone="white"
    orderNo="SF1648290312"
    carrier="顺丰速运"
    status="info"
    statusLabel="派送中"
    eta="今天 18:00 前送达"
    currentStep={2}
    steps={[
      { label: '已揽收', time: '11-26 14:20' },
      { label: '上海转运中心', time: '11-27 04:15' },
      { label: '浦东营业部派件', time: '11-27 09:40' },
      { label: '签收' },
    ]}
  />
)

export default preview
