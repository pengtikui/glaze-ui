import { MeetingRoomCard } from '@/components/cards/meeting-room-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <MeetingRoomCard
    room="望江"
    location="18 楼"
    capacity={12}
    now={13.4}
    bookings={[
      { start: 9.5, end: 11, title: '周会' },
      { start: 11.5, end: 12.5, title: '候选人面试' },
      { start: 14.5, end: 16, title: '预算评审' },
      { start: 17, end: 18, title: '客户演示' },
    ]}
    onBook={() => toast({ title: '已预订 13:30–14:30', status: 'normal' })}
  />
)

export default preview
