import { MetricComparisonTableCard } from '@/components/cards/metric-comparison-table-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MetricComparisonTableCard
                  tone="white"
                  title="节点对比"
                  columns={['上海', '北京', '新加坡']}
                  rows={[
                    { metric: 'P99 延迟', values: ['12 ms', '16 ms', '34 ms'], bestIndex: 0 },
                    { metric: '峰值 QPS', values: ['18,400', '16,900', '19,200'], bestIndex: 2 },
                    { metric: '月可用率', values: ['99.99%', '99.97%', '99.98%'], bestIndex: 0 },
                  ]}
                />
)

export default preview
