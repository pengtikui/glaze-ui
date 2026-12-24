import { MultiMetricCard } from '@/components/cards/multi-metric-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MultiMetricCard
    tone="mint"
    title="性能指标"
    items={[
      { label: '可用率', value: '99.98', unit: '%', delta: '+0.02%', hue: 'mint' },
      { label: 'P95 延迟', value: '14', unit: 'ms', bars: [28, 22, 19, 16, 14], hue: 'sky' },
      { label: '错误率', value: '0.02', unit: '%', hue: 'periwinkle' },
    ]}
  />
)

export default preview
