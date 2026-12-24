import { BarTrendCard } from '@/components/cards/bar-trend-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BarTrendCard
    tone="white"
    title="本周工单处理"
    totalValue="342"
    unit="单"
    xKey="day"
    stacked
    data={[
      { day: '一', done: 42, doing: 18 },
      { day: '二', done: 54, doing: 14 },
      { day: '三', done: 48, doing: 22 },
      { day: '四', done: 61, doing: 16 },
      { day: '五', done: 52, doing: 15 },
    ]}
    series={[
      { dataKey: 'done', label: '已解决', hue: 'mint' },
      { dataKey: 'doing', label: '处理中', hue: 'peach' },
    ]}
  />
)

export default preview
