import { TruckLoadCard } from '@/components/cards/truck-load-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TruckLoadCard
    plate="沪A·D8820"
    dock="3 号月台"
    departAt="18:30"
    capacity={24}
    stops={[
      { name: '杭州', pallets: 8, hue: 'periwinkle' },
      { name: '绍兴', pallets: 5, hue: 'peach' },
      { name: '宁波', pallets: 6, hue: 'mint' },
    ]}
  />
)

export default preview
