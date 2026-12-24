import { EvChargingCard } from '@/components/cards/ev-charging-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <EvChargingCard
    tone="aqua"
    station="龙阳路超充站 · 06 号桩"
    level={64}
    target={90}
    timeLeft="还需 18 分钟"
    stats={[
      { label: '功率', value: '142 kW' },
      { label: '已充', value: '31.6 kWh' },
      { label: '单价', value: '¥1.28 / kWh' },
      { label: '费用', value: '¥40.45' },
    ]}
    onStop={() => toast({ title: '已停止充电', status: 'info' })}
  />
)

export default preview
