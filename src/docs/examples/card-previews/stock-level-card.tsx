import { StockLevelCard } from '@/components/cards/stock-level-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <StockLevelCard
    title="门店库存"
    items={[
      { name: '桂花乌龙茶', sku: 'TEA-012', stock: 18, safety: 40, capacity: 160, dailySales: 9 },
      { name: '粗陶马克杯', sku: 'MUG-204', stock: 86, safety: 30, capacity: 120, dailySales: 4 },
      { name: '胡桃木托盘', sku: 'TRY-031', stock: 12, safety: 20, capacity: 80, dailySales: 2 },
      { name: '亚麻餐巾', sku: 'NAP-118', stock: 142, safety: 50, capacity: 200, dailySales: 6 },
      { name: '手冲滤纸', sku: 'FLT-007', stock: 210, safety: 80, capacity: 300, dailySales: 15 },
    ]}
    onReorder={(item) => toast({ title: `已提交补货：${item.name}`, status: 'normal' })}
  />
)

export default preview
