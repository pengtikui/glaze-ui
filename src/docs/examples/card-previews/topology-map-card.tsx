import { TopologyMapCard } from '@/components/cards/topology-map-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <TopologyMapCard
    title="生产网络拓扑"
    subtitle="4 个节点 · 3 条链路"
    tag="VPC-PROD"
    status="normal"
    statusLabel="全部正常"
    onExpand={() => toast({ title: '已全屏打开', status: 'info' })}
    nodes={[
      {
        id: 'tm-group',
        type: 'topologyGroup',
        position: { x: 274, y: 16 },
        style: { width: 512, height: 248 },
        data: { label: 'AZ-A · 业务子网', subtitle: '10.20.1.0/24', kind: 'az', badge: 'AZ-A', hue: 'periwinkle', summary: '3 节点在线' },
      },
      {
        id: 'tm-edge',
        type: 'topologyNode',
        position: { x: 20, y: 98 },
        data: { label: 'Edge ALB', subtitle: '10.20.0.10', kind: 'load-balancer', tone: 'sky-dark', hue: 'sky' },
      },
      {
        id: 'tm-svc',
        type: 'topologyNode',
        parentId: 'tm-group',
        extent: 'parent',
        position: { x: 20, y: 84 },
        data: { label: 'Checkout API', subtitle: 'k8s · 10 pods', kind: 'service', hue: 'periwinkle' },
      },
      {
        id: 'tm-cache',
        type: 'topologyNode',
        parentId: 'tm-group',
        extent: 'parent',
        position: { x: 274, y: 46 },
        data: { label: 'Redis Cache', subtitle: '0.4ms', kind: 'cache', hue: 'rose' },
      },
      {
        id: 'tm-pg',
        type: 'topologyNode',
        parentId: 'tm-group',
        extent: 'parent',
        position: { x: 274, y: 146 },
        data: { label: 'PostgreSQL', subtitle: 'Primary RW', kind: 'database', hue: 'peach' },
      },
    ]}
    edges={[
      { id: 'tme-1', source: 'tm-edge', target: 'tm-svc', type: 'topologyEdge', data: { label: 'HTTPS · 1.8G' } },
      { id: 'tme-2', source: 'tm-svc', target: 'tm-cache', type: 'topologyEdge', data: { label: '0.4ms' } },
      { id: 'tme-3', source: 'tm-svc', target: 'tm-pg', type: 'topologyEdge', data: { label: 'SQL · 9ms' } },
    ]}
  />
)

export default preview
