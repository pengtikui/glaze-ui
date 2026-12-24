import { ComposedChartCard } from '@/components/cards/composed-chart-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ComposedChartCard
    tone="white"
    title="季度收入与毛利率"
    delta="+3.2pt"
    xKey="q"
    leftYTickFormatter={(v) => `¥${v}万`}
    rightYTickFormatter={(v) => `${v}%`}
    data={[
      { q: 'Q1', ent: 210, pro: 100, rate: 66 },
      { q: 'Q2', ent: 248, pro: 117, rate: 69 },
      { q: 'Q3', ent: 282, pro: 130, rate: 71 },
      { q: 'Q4', ent: 318, pro: 145, rate: 74 },
    ]}
    series={[
      { type: 'bar', dataKey: 'ent', label: '企业版', hue: 'periwinkle', yAxisId: 'left', stackId: 's', unit: '万' },
      { type: 'bar', dataKey: 'pro', label: '专业版', hue: 'sky', yAxisId: 'left', stackId: 's', unit: '万' },
      { type: 'line', dataKey: 'rate', label: '毛利率', hue: 'coral', yAxisId: 'right', unit: '%' },
    ]}
  />
)

export default preview
