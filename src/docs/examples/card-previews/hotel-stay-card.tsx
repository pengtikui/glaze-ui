import { HotelStayCard } from '@/components/cards/hotel-stay-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HotelStayCard
    hotel="青石客舍"
    address="杭州市西湖区满觉陇路 58 号"
    room="庭院大床房 · 含双早 · 2 位成人"
    checkIn={{ date: '10 月 16 日 周五', time: '14:00' }}
    checkOut={{ date: '10 月 18 日 周日', time: '12:00' }}
    nights={2}
  />
)

export default preview
