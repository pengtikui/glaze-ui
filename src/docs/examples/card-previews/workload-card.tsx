import { WorkloadCard } from '@/components/cards/workload-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WorkloadCard
    title="设计组排期"
    currentWeek={0}
    weeks={['第 42 周', '第 43 周', '第 44 周', '第 45 周']}
    people={[
      { name: '林书瑶', initials: '林', role: '视觉设计', hue: 'rose', loads: [90, 125, 140, 80] },
      { name: '周亦凡', initials: '周', role: '交互设计', hue: 'sky', loads: [70, 85, 60, 40] },
      { name: '何清和', initials: '何', role: '插画', hue: 'lemon', loads: [100, 110, 0, 95] },
      { name: '许安然', initials: '许', role: '动效', hue: 'mint', loads: [55, 45, 75, 100] },
    ]}
  />
)

export default preview
