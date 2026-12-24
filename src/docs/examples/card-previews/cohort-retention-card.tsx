import { CohortRetentionCard } from '@/components/cards/cohort-retention-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CohortRetentionCard
    tone="white"
    title="周留存矩阵"
    subtitle="2026 年 10–11 月新注册团队"
    hue="periwinkle"
    headers={['第 0 周', '第 1 周', '第 2 周', '第 3 周', '第 4 周', '第 5 周']}
    rows={[
      { cohort: '10 月第 3 周', size: 1240, values: [100, 68, 56, 49, 44, 41] },
      { cohort: '10 月第 4 周', size: 1385, values: [100, 71, 59, 52, 47, null] },
      { cohort: '11 月第 1 周', size: 1510, values: [100, 73, 62, 54, null, null] },
      { cohort: '11 月第 2 周', size: 1620, values: [100, 75, 64, null, null, null] },
      { cohort: '11 月第 3 周', size: 1740, values: [100, 77, null, null, null, null] },
    ]}
  />
)

export default preview
