import { WarehouseMapCard } from '@/components/cards/warehouse-map-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WarehouseMapCard
    name="嘉定仓 · 1 层"
    defaultBin="C-05"
    aisles={['A', 'B', 'C', 'D', 'E', 'F'].map((label, aisle) => ({
      label,
      bins: Array.from({ length: 16 }, (_, i) => {
        const fill = (aisle * 37 + i * 29 + ((i * aisle) % 5) * 11) % 118
        return fill > 100 ? 100 : fill < 12 ? 0 : fill
      }),
    }))}
  />
)

export default preview
