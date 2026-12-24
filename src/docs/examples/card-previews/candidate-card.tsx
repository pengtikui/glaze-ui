import { CandidateCard } from '@/components/cards/candidate-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <CandidateCard
    name="顾清和"
    initials="顾"
    hue="lilac"
    position="高级产品设计师"
    stages={['筛选', '初面', '作品', '终面']}
    currentStage={2}
    facts={[
      { label: '经验', value: '7 年' },
      { label: '最近公司', value: '山海出行' },
      { label: '期望薪资', value: '35–40K' },
      { label: '最快到岗', value: '两周内' },
    ]}
    skills={['设计系统', '用户研究', '动效']}
    onAdvance={() => toast({ title: '已进入终面', status: 'normal' })}
    onReject={() => toast({ title: '已淘汰', status: 'info' })}
  />
)

export default preview
