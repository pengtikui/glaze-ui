import { CartSummaryCard } from '@/components/cards/cart-summary-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <CartSummaryCard
    items={[
      { id: 'mug', name: '粗陶马克杯', variant: '米白', price: 68, quantity: 2 },
      { id: 'tea', name: '桂花乌龙茶', variant: '100 g', price: 86, quantity: 1 },
      { id: 'tray', name: '胡桃木托盘', variant: '中号', price: 129, quantity: 1 },
    ]}
    freeShippingFrom={399}
    shipping={12}
    onCheckout={() => toast({ title: '订单已生成', status: 'normal' })}
  />
)

export default preview
