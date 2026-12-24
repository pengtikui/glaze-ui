import { DonutChartCard } from '@/components/cards/donut-chart-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DonutChartCard
                  tone="white"
                  title="流量来源占比"
                  totalValue="100%"
                  totalLabel="总访问"
                  segments={[
                    { name: '自然搜索', value: 44, display: '44%', color: 'var(--glaze-periwinkle-500)' },
                    { name: '直接访问', value: 28, display: '28%', color: 'var(--glaze-aqua-500)' },
                    { name: '社区推荐', value: 18, display: '18%', color: 'var(--glaze-peach-500)' },
                    { name: '其他', value: 10, display: '10%', color: 'var(--glaze-rose-500)' },
                  ]}
                />
)

export default preview
