import { ParkingCard } from '@/components/cards/parking-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ParkingCard
    place="前滩太古里停车场"
    spot="B2-117"
    elapsed="2 小时 18 分"
    fee="¥30"
    rate="¥10 / 小时"
    onPay={() => toast({ title: '已缴费，15 分钟内离场', status: 'normal' })}
  />
)

export default preview
