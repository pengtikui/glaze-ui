import { ScheduleAgendaCard } from '@/components/cards/schedule-agenda-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ScheduleAgendaCard
                  tone="sky"
                  dateLabel="11月27日 · 日程"
                  events={[
                    { time: '10:00', title: '产品双周评审', room: '会议室 3A', hue: 'periwinkle' },
                    { time: '14:00', title: '首页性能排查', room: '腾讯会议', hue: 'aqua' },
                    { time: '16:30', title: 'Q4 目标复盘', room: '大圆桌', hue: 'peach' },
                  ]}
                />
)

export default preview
