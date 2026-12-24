import { CalendarCard } from '@/components/cards/calendar-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CalendarCard tone="lilac" defaultYear={2026} defaultMonth={11} todayDay={27} eventDays={[4, 11, 18, 20, 27]} />
)

export default preview
