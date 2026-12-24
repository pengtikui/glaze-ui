import { HeroMetricCard } from '@/components/cards/hero-metric-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <HeroMetricCard
                  tone="sky-dark"
                  label="月活跃用户"
                  value="128,490"
                  delta="环比 +14.2%"
                  subMetrics={[
                    { label: '日活', value: '42.6k' },
                    { label: '次日留存', value: '68.4%' },
                    { label: '平均时长', value: '14.2m' },
                  ]}
                />
)

export default preview
