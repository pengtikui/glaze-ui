import { ReceivablesAgingCard } from '@/components/cards/receivables-aging-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ReceivablesAgingCard
    bands={[
      { label: '未到期', customers: [{ name: '云杉供应链', amount: 186000 }, { name: '海岚餐饮集团', amount: 98000 }] },
      { label: '1–30 天', customers: [{ name: '青禾超市', amount: 74500, overdueDays: 12 }, { name: '南屿酒店', amount: 41200, overdueDays: 21 }] },
      { label: '31–60 天', customers: [{ name: '木棉家居', amount: 52800, overdueDays: 46 }] },
      { label: '60 天以上', customers: [{ name: '启明印务', amount: 38600, overdueDays: 83 }, { name: '远山文具', amount: 16900, overdueDays: 67 }] },
    ]}
    onRemind={(customer) => toast({ title: `已给${customer.name}发催款单`, status: 'normal' })}
  />
)

export default preview
