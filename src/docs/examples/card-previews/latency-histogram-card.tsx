import { LatencyHistogramCard } from '@/components/cards/latency-histogram-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LatencyHistogramCard
    title="下单接口"
    bucketSize={20}
    counts={[40, 320, 1180, 2460, 3120, 2740, 2010, 1420, 980, 690, 470, 350, 260, 190, 150, 120, 90, 80, 60, 50, 60, 40, 30, 30, 20, 20, 10, 20, 10, 10]}
    percentiles={[
      { label: 'P50', value: 104 },
      { label: 'P95', value: 268 },
      { label: 'P99', value: 412 },
    ]}
  />
)

export default preview
