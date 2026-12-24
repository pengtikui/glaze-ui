import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <KpiStripCard
                  tone="white"
                  metrics={[
                    { label: '总营收', value: '¥462.8万', delta: '+21%', status: 'normal', sub: '目标 ¥380万' },
                    { label: '活跃客户', value: '1,284', delta: '+64', status: 'normal', sub: '月留存 96.4%' },
                    { label: '平均响应', value: '14 ms', delta: '-18%', status: 'info', sub: 'P95 · 近 7 天' },
                    { label: '满意度', value: '4.92', delta: '+0.1', status: 'normal', sub: '1,420 条评价' },
                  ]}
                />
)

export default preview
