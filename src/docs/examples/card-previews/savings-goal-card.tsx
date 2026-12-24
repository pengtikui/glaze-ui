import { SavingsGoalCard } from '@/components/cards/savings-goal-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SavingsGoalCard
    tone="mint"
    title="备用金计划"
    saved={72000}
    target={100000}
    monthlyPlan="每月存入 ¥4,000"
    eta="预计 7 个月达成"
    hue="mint"
  />
)

export default preview
