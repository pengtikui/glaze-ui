import { SubscriptionPlanCard } from '@/components/cards/subscription-plan-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SubscriptionPlanCard
    tone="white"
    planName="团队专业版"
    status="normal"
    statusLabel="生效中"
    price="¥699"
    cycle="/ 月"
    renewalDate="2026-12-27"
    seatsUsed={17}
    seatsTotal={20}
    upgradeLabel="升级席位"
    onUpgrade={() => toast({ title: '正在打开套餐管理', status: 'info' })}
  />
)

export default preview
