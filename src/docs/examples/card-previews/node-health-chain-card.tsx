import { NodeHealthChainCard } from '@/components/cards/node-health-chain-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <NodeHealthChainCard
    tone="white"
    title="支付链路"
    summaryStatus="normal"
    summaryLabel="端到端 14ms"
    nodes={[
      { id: 'c1', label: 'Edge ALB', kind: 'load-balancer', hue: 'sky', status: 'normal', latency: '4ms' },
      { id: 'c2', label: 'Checkout', kind: 'service', hue: 'periwinkle', status: 'normal', latency: '6ms' },
      { id: 'c3', label: 'Redis', kind: 'cache', hue: 'mint', status: 'normal', latency: '1ms' },
      { id: 'c4', label: 'Postgres', kind: 'database', hue: 'peach', status: 'normal', latency: '3ms' },
    ]}
  />
)

export default preview
