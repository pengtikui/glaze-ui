import { SparkMetricCard } from '@/components/cards/spark-metric-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SparkMetricCard
    tone="sky"
    label="今日活跃会话"
    value="18.4"
    unit="k"
    delta="+14.2%"
    points={[24, 32, 29, 44, 52, 48, 66, 74]}
  />
)

export default preview
