import { LeaveBalanceCard } from '@/components/cards/leave-balance-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LeaveBalanceCard
    items={[
      { label: '年假', left: 7, total: 12 },
      { label: '病假', left: 4, total: 5, hue: 'mint' },
      { label: '调休', left: 1.5, total: 3, hue: 'peach' },
    ]}
  />
)

export default preview
