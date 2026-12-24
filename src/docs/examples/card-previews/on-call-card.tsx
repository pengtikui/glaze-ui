import { OnCallCard } from '@/components/cards/on-call-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <OnCallCard
    tone="white"
    team="核心基础设施"
    scheduleName="亚太区 P1 轮值"
    primary={{
      name: '陆远',
      role: '主值班 · SRE',
      initials: '陆',
      hue: 'sky',
      status: 'normal',
    }}
    secondary={{
      name: '沈清',
      initials: '沈',
      hue: 'mint',
    }}
    handoffIn="6 小时后交班"
    onPage={() => toast({ title: '已向主值班人陆远发送呼叫', status: 'warning' })}
  />
)

export default preview
