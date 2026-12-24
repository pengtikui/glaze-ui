import { JsonInspectorCard } from '@/components/cards/json-inspector-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <JsonInspectorCard
    tone="white"
    title="订单回调载荷"
    subtitle="POST /webhooks/payment · 42ms"
    badge="200 OK"
    rootName="payload"
    defaultExpandDepth={2}
    data={{
      event: 'order.paid',
      orderId: 'ORD-20261127-8841',
      amount: 29800,
      currency: 'CNY',
      customer: {
        id: 'cus_92a8f1',
        name: '星云科技',
        region: '上海',
      },
      items: [
        { sku: 'pro-seat', qty: 10, price: 2980 },
      ],
      paidAt: '2026-11-27T14:22:08Z',
    }}
  />
)

export default preview
