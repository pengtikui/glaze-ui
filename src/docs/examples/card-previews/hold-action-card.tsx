import { HoldActionCard } from '@/components/cards/hold-action-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <HoldActionCard
    tone="white"
    title="清空预发缓存"
    description="将刷新全部 Redis 热点键，短时延迟可能上升"
    actionLabel="长按清空"
    holdingLabel="继续按住…"
    confirmedLabel="已清空"
    variant="danger"
    duration={1200}
    onConfirm={() => toast({ title: '已清空预发缓存', status: 'warning' })}
  />
)

export default preview
