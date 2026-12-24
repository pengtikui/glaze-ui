import { BulletTargetCard } from '@/components/cards/bullet-target-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <BulletTargetCard
    tone="white"
    title="季度核心指标"
    subtitle="截至 11 月 27 日"
    items={[
      { label: '新签收入', value: 462, target: 420, max: 550, ranges: [250, 380, 550], unit: '万', hue: 'periwinkle' },
      { label: '净留存率', value: 118, target: 115, max: 140, ranges: [90, 110, 140], unit: '%', hue: 'mint' },
      { label: '工单首响', value: 84, target: 90, max: 100, ranges: [60, 80, 100], unit: '%', hue: 'peach' },
    ]}
  />
)

export default preview
