import { ReadingStackCard } from '@/components/cards/reading-stack-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ReadingStackCard
    articles={[
      { title: '为什么老城区的树更高', source: '街道笔记', minutes: 8, hue: 'peach' },
      { title: '一家书店的三次搬家', source: '城市周刊', minutes: 12, hue: 'mint' },
      { title: '夜班公交上的人', source: '南风窗口', minutes: 6, hue: 'periwinkle' },
      { title: '给阳台番茄的一封信', source: '小园记', minutes: 4, hue: 'lemon' },
    ]}
  />
)

export default preview
