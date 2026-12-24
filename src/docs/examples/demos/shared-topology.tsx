import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

export const SAMPLE_NODES: TopologyFlowNode[] = [
  {
    id: 'g-prod',
    type: 'topologyGroup',
    position: { x: 290, y: 20 },
    style: { width: 516, height: 274 },
    data: {
      label: 'VPC 生产区 · AZ-A',
      subtitle: '10.20.1.0/24',
      kind: 'vpc',
      badge: 'VPC',
      hue: 'accent',
      summary: '3 节点在线',
    },
  },
  {
    id: 'n-gw',
    type: 'topologyNode',
    position: { x: 20, y: 112 },
    data: {
      label: 'API Gateway',
      subtitle: '10.20.0.10 · TLS 1.3',
      kind: 'gateway',
      tone: 'ink',
      hue: 'sky',
      status: 'normal',
      badge: 'HA ×2',
      metrics: [
        { label: 'QPS', value: '12.4k' },
        { label: 'P99', value: '14ms' },
      ],
      series: [11, 12, 13, 14, 15, 13, 14, 15, 14, 13, 14, 14],
      seriesLabel: '网关 P99 延迟',
      seriesUnit: 'ms',
    },
  },
  {
    id: 'n-api',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 20, y: 92 },
    data: {
      label: 'Order Service',
      subtitle: 'k8s · 8 pods',
      kind: 'service',
      hue: 'accent',
      status: 'warning',
      statusLabel: '延迟偏高',
      badge: 'v4.2',
      metrics: [
        { label: 'CPU', value: '74%', status: 'warning' },
        { label: 'P95', value: '62ms', status: 'warning' },
      ],
      series: [42, 46, 51, 54, 59, 61, 65, 62, 63, 60, 61, 62],
      seriesLabel: 'P95 延迟',
      seriesUnit: 'ms',
      events: [
        { id: 'ev1', time: '14:22:10', message: '连接池水位超过 80%，已触发自动扩容', status: 'warning' },
      ],
    },
  },
  {
    id: 'n-redis',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 274, y: 54 },
    data: {
      label: 'Redis Cluster',
      subtitle: '6 shards · 0.4ms',
      kind: 'cache',
      hue: 'rose',
      status: 'normal',
      metrics: [
        { label: '命中率', value: '98.4%' },
        { label: '内存', value: '52%' },
      ],
    },
  },
  {
    id: 'n-pg',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 274, y: 164 },
    data: {
      label: 'PostgreSQL Primary',
      subtitle: '16vCPU · NVMe',
      kind: 'database',
      hue: 'peach',
      status: 'normal',
      metrics: [
        { label: 'IOPS', value: '12.1k' },
        { label: '连接', value: '284/500' },
      ],
    },
  },
]

export const SAMPLE_EDGES: TopologyFlowEdge[] = [
  {
    id: 'e-gw-api',
    source: 'n-gw',
    target: 'n-api',
    type: 'topologyEdge',
    data: { label: 'gRPC · 62ms', protocol: 'gRPC mTLS', bandwidth: '4.8k rps', latency: '62ms', status: 'warning' },
  },
  {
    id: 'e-api-redis',
    source: 'n-api',
    target: 'n-redis',
    type: 'topologyEdge',
    data: { label: '0.4ms', protocol: 'RESP TLS', bandwidth: '16k ops/s', latency: '0.4ms', status: 'normal' },
  },
  {
    id: 'e-api-pg',
    source: 'n-api',
    target: 'n-pg',
    type: 'topologyEdge',
    data: { label: 'SQL · 11ms', protocol: 'PG SSL', bandwidth: '2.4k qps', latency: '11ms', status: 'normal' },
  },
]

// Order flow with two groups, for the collapse, path and fault examples
export const ORDER_NODES: TopologyFlowNode[] = [
  {
    id: 'o-app',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: { label: '应用层', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'accent' },
  },
  {
    id: 'o-data',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: { label: '数据层', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' },
  },
  {
    id: 'o-gw',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'API 网关', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' },
  },
  {
    id: 'o-order',
    type: 'topologyNode',
    parentId: 'o-app',
    position: { x: 0, y: 0 },
    data: { label: '订单服务', subtitle: '8 个实例', kind: 'service', status: 'warning', alerts: 3 },
  },
  {
    id: 'o-stock',
    type: 'topologyNode',
    parentId: 'o-app',
    position: { x: 0, y: 0 },
    data: { label: '库存服务', subtitle: '4 个实例', kind: 'service', hue: 'mint' },
  },
  {
    id: 'o-pg',
    type: 'topologyNode',
    parentId: 'o-data',
    position: { x: 0, y: 0 },
    data: { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database' },
  },
  {
    id: 'o-redis',
    type: 'topologyNode',
    parentId: 'o-data',
    position: { x: 0, y: 0 },
    data: { label: '库存缓存', subtitle: 'Redis · 6 分片', kind: 'cache' },
  },
  {
    id: 'o-mq',
    type: 'topologyNode',
    parentId: 'o-data',
    position: { x: 0, y: 0 },
    data: { label: '订单事件', subtitle: 'Kafka · 24 分区', kind: 'queue' },
  },
  {
    id: 'o-pay',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: '支付渠道', subtitle: '微信 · 支付宝', kind: 'external' },
  },
]

export const ORDER_EDGES: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: '回调', bidirectional: true } },
]

// The same graphs as source text, interpolated into the `code` of the topology examples

export const SAMPLE_GRAPH_CODE = `const nodes: TopologyFlowNode[] = [
  {
    id: 'g-prod',
    type: 'topologyGroup',
    position: { x: 290, y: 20 },
    style: { width: 516, height: 274 },
    data: { label: 'VPC 生产区 · AZ-A', subtitle: '10.20.1.0/24', kind: 'vpc', badge: 'VPC', hue: 'accent', summary: '3 节点在线' },
  },
  {
    id: 'n-gw',
    type: 'topologyNode',
    position: { x: 20, y: 112 },
    data: {
      label: 'API Gateway',
      subtitle: '10.20.0.10 · TLS 1.3',
      kind: 'gateway',
      tone: 'ink',
      hue: 'sky',
      status: 'normal',
      badge: 'HA ×2',
      metrics: [{ label: 'QPS', value: '12.4k' }, { label: 'P99', value: '14ms' }],
      series: [11, 12, 13, 14, 15, 13, 14, 15, 14, 13, 14, 14],
      seriesLabel: '网关 P99 延迟',
      seriesUnit: 'ms',
    },
  },
  {
    id: 'n-api',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 20, y: 92 },
    data: {
      label: 'Order Service',
      subtitle: 'k8s · 8 pods',
      kind: 'service',
      hue: 'accent',
      status: 'warning',
      statusLabel: '延迟偏高',
      badge: 'v4.2',
      metrics: [{ label: 'CPU', value: '74%', status: 'warning' }, { label: 'P95', value: '62ms', status: 'warning' }],
      series: [42, 46, 51, 54, 59, 61, 65, 62, 63, 60, 61, 62],
      seriesLabel: 'P95 延迟',
      seriesUnit: 'ms',
      events: [{ id: 'ev1', time: '14:22:10', message: '连接池水位超过 80%，已触发自动扩容', status: 'warning' }],
    },
  },
  {
    id: 'n-redis',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 274, y: 54 },
    data: {
      label: 'Redis Cluster',
      subtitle: '6 shards · 0.4ms',
      kind: 'cache',
      hue: 'rose',
      status: 'normal',
      metrics: [{ label: '命中率', value: '98.4%' }, { label: '内存', value: '52%' }],
    },
  },
  {
    id: 'n-pg',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 274, y: 164 },
    data: {
      label: 'PostgreSQL Primary',
      subtitle: '16vCPU · NVMe',
      kind: 'database',
      hue: 'peach',
      status: 'normal',
      metrics: [{ label: 'IOPS', value: '12.1k' }, { label: '连接', value: '284/500' }],
    },
  },
]

const edges: TopologyFlowEdge[] = [
  {
    id: 'e-gw-api',
    source: 'n-gw',
    target: 'n-api',
    type: 'topologyEdge',
    data: { label: 'gRPC · 62ms', protocol: 'gRPC mTLS', bandwidth: '4.8k rps', latency: '62ms', status: 'warning' },
  },
  {
    id: 'e-api-redis',
    source: 'n-api',
    target: 'n-redis',
    type: 'topologyEdge',
    data: { label: '0.4ms', protocol: 'RESP TLS', bandwidth: '16k ops/s', latency: '0.4ms', status: 'normal' },
  },
  {
    id: 'e-api-pg',
    source: 'n-api',
    target: 'n-pg',
    type: 'topologyEdge',
    data: { label: 'SQL · 11ms', protocol: 'PG SSL', bandwidth: '2.4k qps', latency: '11ms', status: 'normal' },
  },
]`

export const ORDER_GRAPH_CODE = `// The canvas lays the graph out itself, so the positions are placeholders
const nodes: TopologyFlowNode[] = [
  { id: 'o-app', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: '应用层', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'accent' } },
  { id: 'o-data', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: '数据层', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' } },
  { id: 'o-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API 网关', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' } },
  { id: 'o-order', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: '订单服务', subtitle: '8 个实例', kind: 'service', status: 'warning', alerts: 3 } },
  { id: 'o-stock', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: '库存服务', subtitle: '4 个实例', kind: 'service', hue: 'mint' } },
  { id: 'o-pg', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database' } },
  { id: 'o-redis', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: '库存缓存', subtitle: 'Redis · 6 分片', kind: 'cache' } },
  { id: 'o-mq', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: '订单事件', subtitle: 'Kafka · 24 分区', kind: 'queue' } },
  { id: 'o-pay', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '支付渠道', subtitle: '微信 · 支付宝', kind: 'external' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: '回调', bidirectional: true } },
]`
