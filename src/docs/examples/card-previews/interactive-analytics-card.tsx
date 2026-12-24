import { InteractiveAnalyticsCard } from '@/components/cards/interactive-analytics-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <InteractiveAnalyticsCard
                  tone="white"
                  title="业务增长"
                  summaries={[
                    { label: '累计活跃用户', value: '128.4k', delta: '+18.6%', status: 'normal' },
                    { label: '留存率', value: '68.4%', delta: '+2.4%', status: 'info' },
                    { label: '转化率', value: '12.8%', delta: '+1.5%', status: 'normal' },
                  ]}
                  xKey="m"
                  referenceLine={{ y: 500, label: '目标' }}
                  data={[
                    { m: '1月', active: 360, paid: 180 },
                    { m: '2月', active: 420, paid: 215 },
                    { m: '3月', active: 465, paid: 248 },
                    { m: '4月', active: 530, paid: 290 },
                    { m: '5月', active: 610, paid: 342 },
                    { m: '6月', active: 685, paid: 396 },
                  ]}
                  series={[
                    { dataKey: 'active', label: '活跃团队', hue: 'periwinkle', unit: '个' },
                    { dataKey: 'paid', label: '付费团队', hue: 'aqua', unit: '个' },
                  ]}
                />
)

export default preview
