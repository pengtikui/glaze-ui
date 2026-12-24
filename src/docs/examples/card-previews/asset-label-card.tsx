import { AssetLabelCard } from '@/components/cards/asset-label-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AssetLabelCard
    code="PMP-0427-A"
    name="离心泵 · 2 号冷却回路"
    notice="断电后检修"
    fields={[
      { label: '功率', value: '7.5 kW' },
      { label: '投用', value: '2025-03' },
      { label: '下次保养', value: '2027-01' },
    ]}
  />
)

export default preview
