import { LabResultsCard } from '@/components/cards/lab-results-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LabResultsCard
    title="血脂与血糖"
    takenAt="10 月 12 日"
    tests={[
      { name: '空腹血糖', value: 5.4, unit: 'mmol/L', range: [3.9, 6.1] },
      { name: '总胆固醇', value: 5.9, unit: 'mmol/L', range: [2.8, 5.2] },
      { name: '甘油三酯', value: 1.3, unit: 'mmol/L', range: [0.5, 1.7] },
      { name: '尿酸', value: 446, unit: 'μmol/L', range: [208, 428] },
      { name: '血红蛋白', value: 138, unit: 'g/L', range: [130, 175] },
    ]}
  />
)

export default preview
