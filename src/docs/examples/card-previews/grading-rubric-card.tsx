import { GradingRubricCard } from '@/components/cards/grading-rubric-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <GradingRubricCard
    student={{ name: '许安然', initials: '许', hue: 'peach' }}
    assignment="议论文 · 第三稿"
    criteria={[
      { id: 'claim', label: '观点', max: 5 },
      { id: 'evidence', label: '论据', max: 6 },
      { id: 'structure', label: '结构', max: 5 },
      { id: 'language', label: '语言', max: 4 },
    ]}
    defaultScores={{ claim: 4, evidence: 5, structure: 3 }}
    onSubmit={(_, total) => toast({ title: `已保存，${total} 分`, status: 'normal' })}
  />
)

export default preview
