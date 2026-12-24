import { SinceLastVisitCard } from '@/components/cards/since-last-visit-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SinceLastVisitCard
    lastVisitTime="昨天 18:40"
    lastVisitPoint="昨天 18时"
    highlights={[
      { label: '+14 条提交', hue: 'mint' },
      { label: '+2 条告警', hue: 'peach' },
    ]}
    data={[
      { label: '昨天 06时', value: 180 },
      { label: '昨天 12时', value: 240 },
      { label: '昨天 18时', value: 210 },
      { label: '今日 00时', value: 165 },
      { label: '今日 06时', value: 295 },
      { label: '今日 12时', value: 368 },
    ]}
  />
)

export default preview
