import { GroupedBarChartCard } from '@/components/cards/grouped-bar-chart-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <GroupedBarChartCard
                  tone="white"
                  title="季度营收对比"
                  legendA="今年"
                  legendB="去年"
                  groups={[
                    { label: 'Q1', a: 280, b: 210 },
                    { label: 'Q2', a: 340, b: 255 },
                    { label: 'Q3', a: 390, b: 295 },
                    { label: 'Q4', a: 460, b: 340 },
                  ]}
                />
)

export default preview
