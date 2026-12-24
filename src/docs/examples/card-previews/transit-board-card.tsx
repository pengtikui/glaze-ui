import { TransitBoardCard } from '@/components/cards/transit-board-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TransitBoardCard
    stop="常德路北京西路"
    subtitle="步行 3 分钟"
    departures={[
      { line: '15', destination: '天钥桥路', minutes: 0, following: 11, hue: 'mint' },
      { line: '21', destination: '东方渔人码头', minutes: 4, following: 16, hue: 'sky' },
      { line: '23', destination: '打浦桥', minutes: 7, following: 19, hue: 'peach' },
      { line: '40', destination: '上海火车站', minutes: 12, hue: 'lilac' },
      { line: '304', destination: '静安寺', minutes: 18, hue: 'rose' },
    ]}
  />
)

export default preview
