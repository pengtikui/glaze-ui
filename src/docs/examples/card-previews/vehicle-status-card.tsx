import { VehicleStatusCard } from '@/components/cards/vehicle-status-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <VehicleStatusCard
    name="配送车 7 号"
    plate="沪A·D8820"
    range={286}
    level={64}
    tires={{ 'front-left': 2.5, 'front-right': 2.4, 'rear-left': 2.1, 'rear-right': 2.5 }}
    stats={[
      { label: '总里程', value: '42,618 公里' },
      { label: '车内', value: '24°' },
    ]}
    onLockedChange={(locked) => toast({ title: locked ? '已上锁' : '已解锁', status: 'normal' })}
  />
)

export default preview
