import { TimesheetCard } from '@/components/cards/timesheet-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <TimesheetCard
    title="10 月 12 日 – 16 日"
    days={['周一', '周二', '周三', '周四', '周五']}
    rows={[
      { id: 'spruce', project: '云杉官网改版', hue: 'periwinkle', hours: [4, 5, 6, 3, 2] },
      { id: 'pos', project: '门店收银', hue: 'peach', hours: [3, 2, 4, 4, 4] },
      { id: 'hiring', project: '面试', hue: 'mint', hours: [1, 0, 1, 0, 2] },
    ]}
    onSubmit={() => toast({ title: '工时已提交', status: 'normal' })}
  />
)

export default preview
