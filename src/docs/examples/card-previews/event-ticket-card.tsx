import { EventTicketCard } from '@/components/cards/event-ticket-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <EventTicketCard
    title="秋日音乐会"
    venue="上海东方艺术中心"
    details={[
      { label: '日期', value: '11 月 28 日' },
      { label: '入场', value: '19:00' },
      { label: '座位', value: '6 排 12 座' },
    ]}
    ticketNo="SH-2811-0612"
  />
)

export default preview
