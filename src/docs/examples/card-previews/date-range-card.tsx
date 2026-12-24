import { DateRangeCard } from '@/components/cards/date-range-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DateRangeCard
    tone="white"
    title="统计周期"
    accent="periwinkle"
    defaultFrom={new Date(2026, 10, 12)}
    defaultTo={new Date(2026, 10, 26)}
  />
)

export default preview
