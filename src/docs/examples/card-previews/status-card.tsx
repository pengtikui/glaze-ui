import { StatusCard } from '@/components/cards/status-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <StatusCard tone="mint" label="系统状态" statusText="全部正常" status="normal" description="14 服务在线" animated />
)

export default preview
