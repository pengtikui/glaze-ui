import { MiniCalendarDayCard } from '@/components/cards/mini-calendar-day-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MiniCalendarDayCard tone="rose" month="11 月" day={27} weekday="周五" eventsCount={4} />
)

export default preview
