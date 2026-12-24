import { PhaseTimelineCard } from '@/components/cards/phase-timeline-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PhaseTimelineCard
                  tone="white"
                  title="发布计划"
                  subtitle="4 个阶段 · 已完成 2 个"
                  phases={[
                    { name: '需求冻结', date: '11/01', state: 'done' },
                    { name: '设计定稿', date: '11/12', state: 'done' },
                    { name: '工程验收', date: '11/27', state: 'cur' },
                    { name: '全量上线', date: '12/05', state: 'todo' },
                  ]}
                />
)

export default preview
