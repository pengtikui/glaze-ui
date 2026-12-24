import { EventTimelineCard } from '@/components/cards/event-timeline-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <EventTimelineCard
                  tone="white"
                  title="系统事件"
                  subtitle="今天"
                  events={[
                    { time: '14:20', text: '自动快照备份完成', status: 'normal' },
                    { time: '12:05', text: '发布 v2.0 候选版本', status: 'info' },
                    { time: '09:40', text: '节点 04 温度短时升高', status: 'warning' },
                    { time: '昨天', text: 'SSL 证书自动续期', status: 'normal' },
                  ]}
                />
)

export default preview
