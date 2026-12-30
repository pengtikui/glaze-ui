import { TableMapCard } from '@/components/cards/table-map-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TableMapCard
    room="一楼大厅"
    defaultTable="A5"
    tables={[
      { id: 'A1', seats: 2, x: 12, y: 20, status: 'seated', minutes: 18 },
      { id: 'A2', seats: 2, x: 12, y: 50, status: 'free' },
      { id: 'A3', seats: 2, x: 12, y: 80, status: 'dirty' },
      { id: 'A4', seats: 4, x: 36, y: 28, status: 'seated', minutes: 42 },
      { id: 'A5', seats: 4, x: 36, y: 72, status: 'seated', minutes: 76 },
      { id: 'B1', seats: 4, x: 60, y: 28, status: 'free' },
      { id: 'B2', seats: 4, x: 60, y: 72, status: 'dirty' },
      { id: 'C1', seats: 8, x: 85, y: 28, status: 'seated', minutes: 31 },
      { id: 'C2', seats: 8, x: 85, y: 72, status: 'free' },
    ]}
  />
)

export default preview
