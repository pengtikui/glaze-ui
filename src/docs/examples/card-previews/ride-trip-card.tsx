import { RideTripCard } from '@/components/cards/ride-trip-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <RideTripCard
    status="司机正在赶来"
    etaMinutes={4}
    progress={62}
    driver={{ name: '周师傅', initials: '周', rating: 4.9, hue: 'sky' }}
    car="白色 比亚迪 汉"
    plate="沪A·D52816"
  />
)

export default preview
