import { UptimeStripCard } from '@/components/cards/uptime-strip-card'
import type { CardPreview } from '@/docs/examples/types'

const OK_30: ('ok' | 'warn' | 'down')[] = Array.from({ length: 30 }, (_, i) =>
  i === 14 ? 'warn' : i === 22 ? 'down' : 'ok',
)

const preview: CardPreview = () => (
  <UptimeStripCard tone="white" service="结算网关" uptimePct="99.94%" days={OK_30} />
)

export default preview
