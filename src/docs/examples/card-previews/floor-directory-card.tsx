import { FloorDirectoryCard } from '@/components/cards/floor-directory-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FloorDirectoryCard
    building="青柚百货"
    defaultFloor="3F"
    floors={[
      { label: '5F', name: '影院与餐厅', shops: ['光点影院', '小满火锅'], hue: 'lilac' },
      { label: '4F', name: '童装与玩具', shops: ['木马乐园', '积木工坊'], hue: 'rose' },
      { label: '3F', name: '家居', shops: ['一间家具', '北岸灯具', '纸杯咖啡'], hue: 'peach' },
      { label: '2F', name: '服装', shops: ['慢线', '禾木'], hue: 'lemon' },
      { label: '1F', name: '美妆与珠宝', shops: ['白鹭', '郁青'], hue: 'mint' },
      { label: 'B1', name: '超市与停车', shops: ['青柚生鲜', '停车场'], hue: 'aqua' },
    ]}
  />
)

export default preview
