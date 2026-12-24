import { LiveStreamCard } from '@/components/cards/live-stream-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LiveStreamCard
    title="秋季新品首发"
    duration="01:24:36"
    viewers={12846}
    trend={[1200, 3800, 5200, 7600, 7100, 9400, 11800, 10900, 13600, 14200, 12100, 12846]}
    stats={[
      { label: '最高', value: '14,208' },
      { label: '点赞', value: '8.6 万' },
      { label: '成交', value: '¥36.2 万' },
    ]}
  />
)

export default preview
