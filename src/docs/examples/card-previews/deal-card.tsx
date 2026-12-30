import { DealCard } from '@/components/cards/deal-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => {
  const stages = [
    { label: '初步接触', probability: 10 },
    { label: '需求确认', probability: 30 },
    { label: '方案报价', probability: 50 },
    { label: '商务谈判', probability: 75 },
    { label: '签约', probability: 100 },
  ]
  return (
    <DealCard
      company="云杉供应链"
      name="仓储系统三年合作"
      amount={480000}
      stages={stages}
      defaultStage={2}
      closeDate="11 月 20 日"
      daysInStage={18}
      stuckAfter={14}
      onStageChange={(index) => toast({ title: `已移到${stages[index].label}`, status: 'normal' })}
    />
  )
}

export default preview
