import { SeatMapCard } from '@/components/cards/seat-map-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SeatMapCard
    title="长安三万里"
    subtitle="今天 19:40 · 3 号激光厅"
    rows={7}
    blocks={[2, 6, 2]}
    price={48}
    taken={['1-4', '1-5', '3-3', '3-4', '4-5', '4-6', '4-7', '5-1', '5-2', '5-8', '6-4', '6-5', '7-9', '7-10']}
    defaultSelected={['5-5', '5-6']}
    onConfirm={(seats) => toast({ title: `已锁定 ${seats.length} 个座位`, status: 'normal' })}
  />
)

export default preview
