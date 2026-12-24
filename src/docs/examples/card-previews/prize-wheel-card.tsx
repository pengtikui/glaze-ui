import { PrizeWheelCard } from '@/components/cards/prize-wheel-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PrizeWheelCard
    title="满 88 元，转一次"
    prizes={[
      { name: '8 折券', hue: 'lemon' },
      { name: '帆布袋', hue: 'mint' },
      { name: '再接再厉', hue: 'sky', blank: true },
      { name: '免单', hue: 'coral' },
      { name: '10 元券', hue: 'peach' },
      { name: '贴纸', hue: 'lilac' },
      { name: '下次再来', hue: 'aqua', blank: true },
      { name: '热可可', hue: 'rose' },
    ]}
  />
)

export default preview
