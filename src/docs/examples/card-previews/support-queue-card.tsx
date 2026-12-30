import { SupportQueueCard } from '@/components/cards/support-queue-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SupportQueueCard
    waiting={5}
    longestWait={164}
    targetWait={120}
    agents={[
      { name: '方晓晴', initials: '方', status: 'busy', since: '4:12' },
      { name: '宋以宁', initials: '宋', status: 'busy', since: '11:38' },
      { name: '罗一鸣', initials: '罗', status: 'busy', since: '2:05' },
      { name: '许安然', initials: '许', status: 'free', since: '0:20' },
      { name: '林书瑶', initials: '林', status: 'busy', since: '6:47' },
      { name: '周亦凡', initials: '周', status: 'away', since: '8:30' },
      { name: '陈屿', initials: '陈', status: 'busy', since: '0:52' },
      { name: '何清和', initials: '何', status: 'away', since: '3:16' },
    ]}
  />
)

export default preview
