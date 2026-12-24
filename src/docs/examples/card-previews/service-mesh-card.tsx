import { ServiceMeshCard } from '@/components/cards/service-mesh-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ServiceMeshCard
    title="交易服务"
    badge="MESH"
    status="normal"
    statusLabel="4/4 在线"
    metrics={[
      { label: 'P99 延迟', value: '18ms' },
      { label: '吞吐', value: '9.4k rps' },
      { label: '错误率', value: '0.02%' },
    ]}
    nodes={[
      {
        id: 'm-gw',
        type: 'topologyNode',
        position: { x: 16, y: 78 },
        data: { label: 'Ingress GW', subtitle: 'TLS 1.3', kind: 'gateway', tone: 'sky-dark', hue: 'sky' },
      },
      {
        id: 'm-api',
        type: 'topologyNode',
        position: { x: 256, y: 20 },
        data: { label: 'Order API', subtitle: '8 pods', kind: 'service', hue: 'periwinkle' },
      },
      {
        id: 'm-db',
        type: 'topologyNode',
        position: { x: 256, y: 136 },
        data: { label: 'PG Primary', subtitle: '12ms', kind: 'database', hue: 'peach' },
      },
    ]}
    edges={[
      { id: 'me-1', source: 'm-gw', target: 'm-api', type: 'topologyEdge', data: { label: 'gRPC · 6ms' } },
      { id: 'me-2', source: 'm-gw', target: 'm-db', type: 'topologyEdge', data: { label: 'Read · 9ms', dashed: true } },
    ]}
  />
)

export default preview
