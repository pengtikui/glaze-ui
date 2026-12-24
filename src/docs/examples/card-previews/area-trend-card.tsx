import { AreaTrendCard } from '@/components/cards/area-trend-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AreaTrendCard tone="white" title="本周吞吐" summary="4.2k req/s · +18%" points={[18, 26, 22, 34, 30, 42, 39, 48]} axisLabels={['周一', '周三', '周五', '周日']} />
)

export default preview
