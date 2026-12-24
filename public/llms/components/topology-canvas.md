# TopologyCanvas

> Zoomable, pannable topology canvas with automatic layout and upstream/downstream highlighting.

- Install: `npx shadcn@latest add @glaze/topology-canvas`
- Import from: `@/components/ui/topology-canvas`
- Exports: `TopologyCanvas`
- npm dependencies: `@xyflow/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`, `@glaze/topology-edge`, `@glaze/topology-group`, `@glaze/topology-node`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-canvas.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-canvas-demo.json

## Usage

```tsx
import * as React from 'react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { TopologyLegend } from '@/components/ui/topology-controls'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

const nodes: TopologyFlowNode[] = [
  {
    id: 'g-prod',
    type: 'topologyGroup',
    position: { x: 290, y: 20 },
    style: { width: 516, height: 274 },
    data: { label: 'VPC Production · AZ-A', subtitle: '10.20.1.0/24', kind: 'vpc', badge: 'VPC', hue: 'accent', summary: '3 nodes online' },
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
      seriesLabel: 'Gateway P99 latency',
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
      statusLabel: 'High latency',
      badge: 'v4.2',
      metrics: [{ label: 'CPU', value: '74%', status: 'warning' }, { label: 'P95', value: '62ms', status: 'warning' }],
      series: [42, 46, 51, 54, 59, 61, 65, 62, 63, 60, 61, 62],
      seriesLabel: 'P95 latency',
      seriesUnit: 'ms',
      events: [{ id: 'ev1', time: '14:22:10', message: 'Connection pool above 80%, auto-scaling started', status: 'warning' }],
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
      metrics: [{ label: 'Hit rate', value: '98.4%' }, { label: 'Memory', value: '52%' }],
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
      metrics: [{ label: 'IOPS', value: '12.1k' }, { label: 'Connections', value: '284/500' }],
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
]

export function Example() {
  const [selection, setSelection] = React.useState<TopologySelection | null>({
    type: 'node',
    id: 'n-api',
  })
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        density="compact"
        selection={selection}
        onSelectionChange={setSelection}
      >
        <TopologyLegend position="top-left" />
      </TopologyCanvas>
    </div>
  )
}
```

## Examples

### Collapsible groups

```tsx
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyToolbar,
  TopologyToolbarCollapseToggle,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

// The canvas lays the graph out itself, so the positions are placeholders
const nodes: TopologyFlowNode[] = [
  { id: 'o-app', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'App tier', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'accent' } },
  { id: 'o-data', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'Data tier', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' } },
  { id: 'o-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API Gateway', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' } },
  { id: 'o-order', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Order service', subtitle: '8 instances', kind: 'service', status: 'warning', alerts: 3 } },
  { id: 'o-stock', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Inventory service', subtitle: '4 instances', kind: 'service', hue: 'mint' } },
  { id: 'o-pg', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Orders DB', subtitle: 'PostgreSQL 16', kind: 'database' } },
  { id: 'o-redis', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Inventory cache', subtitle: 'Redis · 6 shards', kind: 'cache' } },
  { id: 'o-mq', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Order events', subtitle: 'Kafka · 24 partitions', kind: 'queue' } },
  { id: 'o-pay', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Payment providers', subtitle: 'Stripe · PayPal', kind: 'external' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: 'Callback', bidirectional: true } },
]

export function Example() {
  return (
    <div className="h-[380px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        density="compact"
        defaultCollapsedGroupIds={['o-data']}
      >
        <TopologyToolbar position="bottom-right">
          <TopologyToolbarCollapseToggle />
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}
```

### Highlight path between nodes

```tsx
import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { findTopologyPath, type TopologyFlowEdge, type TopologyFlowNode } from '@/lib/topology'

// The canvas lays the graph out itself, so the positions are placeholders
const nodes: TopologyFlowNode[] = [
  { id: 'o-app', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'App tier', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'accent' } },
  { id: 'o-data', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'Data tier', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' } },
  { id: 'o-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API Gateway', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' } },
  { id: 'o-order', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Order service', subtitle: '8 instances', kind: 'service', status: 'warning', alerts: 3 } },
  { id: 'o-stock', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Inventory service', subtitle: '4 instances', kind: 'service', hue: 'mint' } },
  { id: 'o-pg', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Orders DB', subtitle: 'PostgreSQL 16', kind: 'database' } },
  { id: 'o-redis', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Inventory cache', subtitle: 'Redis · 6 shards', kind: 'cache' } },
  { id: 'o-mq', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Order events', subtitle: 'Kafka · 24 partitions', kind: 'queue' } },
  { id: 'o-pay', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Payment providers', subtitle: 'Stripe · PayPal', kind: 'external' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: 'Callback', bidirectional: true } },
]

const targets = [
  { value: 'o-redis', label: 'Inventory cache' },
  { value: 'o-mq', label: 'Order events' },
  { value: 'o-pay', label: 'Payment providers' },
]

export function Example() {
  const [target, setTarget] = React.useState('o-redis')
  // Path with the fewest hops; returns null when unreachable and nothing is highlighted
  const path = React.useMemo(() => findTopologyPath(edges, 'o-gw', target), [target])

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl size="sm" value={target} onValueChange={setTarget} options={targets} />
      <div className="h-[360px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          highlight={path}
          traceOnSelect={false}
        />
      </div>
    </div>
  )
}
```

### Fault impact radius

Downstream nodes are marked as faulted when all upstreams fail, or degraded when alternate upstreams remain healthy.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { computeFaultImpact, type TopologyFlowEdge, type TopologyFlowNode } from '@/lib/topology'

// The canvas lays the graph out itself, so the positions are placeholders
const nodes: TopologyFlowNode[] = [
  { id: 'o-app', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'App tier', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'accent' } },
  { id: 'o-data', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'Data tier', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' } },
  { id: 'o-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API Gateway', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' } },
  { id: 'o-order', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Order service', subtitle: '8 instances', kind: 'service', status: 'warning', alerts: 3 } },
  { id: 'o-stock', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Inventory service', subtitle: '4 instances', kind: 'service', hue: 'mint' } },
  { id: 'o-pg', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Orders DB', subtitle: 'PostgreSQL 16', kind: 'database' } },
  { id: 'o-redis', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Inventory cache', subtitle: 'Redis · 6 shards', kind: 'cache' } },
  { id: 'o-mq', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Order events', subtitle: 'Kafka · 24 partitions', kind: 'queue' } },
  { id: 'o-pay', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Payment providers', subtitle: 'Stripe · PayPal', kind: 'external' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: 'Callback', bidirectional: true } },
]

export function Example() {
  const [failed, setFailed] = React.useState(false)
  const impact = React.useMemo(
    () => computeFaultImpact(nodes, edges, failed ? ['o-order'] : []),
    [failed],
  )

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          variant={failed ? 'secondary' : 'danger'}
          onClick={() => setFailed((v) => !v)}
        >
          {failed ? 'Restore' : 'Fail order service'}
        </Button>
        {failed && (
          <StatusPill status="error" size="sm">
            Affects {impact.impactedCount} downstream nodes
          </StatusPill>
        )}
      </div>
      <div className="h-[360px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          nodeStatusOverrides={impact.nodeStatuses}
          edgeStatusOverrides={impact.edgeStatuses}
        />
      </div>
    </div>
  )
}
```

### Trace direction

traceDirection controls whether clicking a node highlights upstream, downstream, or both directions.

```tsx
import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

// The canvas lays the graph out itself, so the positions are placeholders
const nodes: TopologyFlowNode[] = [
  { id: 'o-app', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'App tier', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'accent' } },
  { id: 'o-data', type: 'topologyGroup', position: { x: 0, y: 0 }, data: { label: 'Data tier', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' } },
  { id: 'o-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API Gateway', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' } },
  { id: 'o-order', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Order service', subtitle: '8 instances', kind: 'service', status: 'warning', alerts: 3 } },
  { id: 'o-stock', type: 'topologyNode', parentId: 'o-app', position: { x: 0, y: 0 }, data: { label: 'Inventory service', subtitle: '4 instances', kind: 'service', hue: 'mint' } },
  { id: 'o-pg', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Orders DB', subtitle: 'PostgreSQL 16', kind: 'database' } },
  { id: 'o-redis', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Inventory cache', subtitle: 'Redis · 6 shards', kind: 'cache' } },
  { id: 'o-mq', type: 'topologyNode', parentId: 'o-data', position: { x: 0, y: 0 }, data: { label: 'Order events', subtitle: 'Kafka · 24 partitions', kind: 'queue' } },
  { id: 'o-pay', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Payment providers', subtitle: 'Stripe · PayPal', kind: 'external' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: 'Callback', bidirectional: true } },
]

export function Example() {
  const [traceDirection, setTraceDirection] = React.useState<'both' | 'upstream' | 'downstream'>('downstream')
  const [selection, setSelection] = React.useState<TopologySelection | null>({ type: 'node', id: 'o-order' })

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl
        size="sm"
        value={traceDirection}
        onValueChange={setTraceDirection}
        options={[
          { value: 'both', label: 'Both ways' },
          { value: 'upstream', label: 'Upstream' },
          { value: 'downstream', label: 'Downstream' },
        ]}
      />
      <div className="h-[340px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          traceDirection={traceDirection}
          selection={selection}
          onSelectionChange={setSelection}
        />
      </div>
    </div>
  )
}
```

### Layout algorithm, gridless transparent surface, and dragging

Switch layout via layoutOptions.algorithm; use surface="transparent" and showGrid={false} inside a white Tile, and enable node dragging with draggable.

```tsx
import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

const nodes: TopologyFlowNode[] = [
  {
    id: 'g-prod',
    type: 'topologyGroup',
    position: { x: 290, y: 20 },
    style: { width: 516, height: 274 },
    data: { label: 'VPC Production · AZ-A', subtitle: '10.20.1.0/24', kind: 'vpc', badge: 'VPC', hue: 'accent', summary: '3 nodes online' },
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
      seriesLabel: 'Gateway P99 latency',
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
      statusLabel: 'High latency',
      badge: 'v4.2',
      metrics: [{ label: 'CPU', value: '74%', status: 'warning' }, { label: 'P95', value: '62ms', status: 'warning' }],
      series: [42, 46, 51, 54, 59, 61, 65, 62, 63, 60, 61, 62],
      seriesLabel: 'P95 latency',
      seriesUnit: 'ms',
      events: [{ id: 'ev1', time: '14:22:10', message: 'Connection pool above 80%, auto-scaling started', status: 'warning' }],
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
      metrics: [{ label: 'Hit rate', value: '98.4%' }, { label: 'Memory', value: '52%' }],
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
      metrics: [{ label: 'IOPS', value: '12.1k' }, { label: 'Connections', value: '284/500' }],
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
]

export function Example() {
  const [algorithm, setAlgorithm] = React.useState<'layered' | 'mrtree'>('layered')
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl
        size="sm"
        value={algorithm}
        onValueChange={setAlgorithm}
        options={[
          { value: 'layered', label: 'Layered' },
          { value: 'mrtree', label: 'Tree (mrtree)' },
        ]}
      />
      <Tile tone="white" className="h-[340px] w-full overflow-hidden p-0">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          surface="transparent"
          showGrid={false}
          draggable
          layoutOptions={{ algorithm, rankGap: 72 }}
          fitViewKey={algorithm}
        />
      </Tile>
    </div>
  )
}
```

## When to Use & Alternatives

- Pannable, zoomable node-and-edge topology canvas for microservice dependencies, cloud architecture, or data pipelines (with elkjs auto-layout)

| Alternative | When to Choose It Instead |
| --- | --- |
| [SankeyChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sankey-chart.md) | Proportional flow volumes between stages rather than interactive node graphs |
| [TreeView](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md) | Pure hierarchical lists without a 2D connected canvas |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between nodes, edges, and toolbar controls |
| `Enter / Space` | Select or deselect the focused node or edge |
| `Enter` | In the search field, jump to the next matching node |
| `Shift + Enter` | In the search field, jump to the previous matching node |
| `Esc` | Clear the selection. In a nonempty search field, clear the query first |

## API Reference

### TopologyCanvas

Also takes the props of [React Flow ReactFlowProps](https://reactflow.dev/api-reference), [TopologyFlowNode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology.json), [TopologyFlowEdge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology.json). Narrowed as `Omit< ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>, 'nodes' \| 'edges' \| 'onSelectionChange' >`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `TopologyFlowNode[]` | — | Topology nodes (including optional `topologyGroup` parent containers) |
| `edges` | `TopologyFlowEdge[]` | — | Topology links connecting nodes |
| `direction?` | `TopologyDirection` | — | Active layout direction controlling port handle placement |
| `animateFlow?` | `boolean` | — | Toggle animated directional traffic flow on edges |
| `density?` | `'compact' \| 'detailed'` | — | Default visual density for device/service nodes |
| `selection?` | `TopologySelection \| null` | — | Controlled selection (node or edge) |
| `onSelectionChange?` | `(selection: TopologySelection \| null) => void` | — | Callback fired when selection changes |
| `traceOnSelect?` | `boolean` | — | Automatically trace and highlight upstream/downstream paths on selection |
| `traceDirection?` | `'both' \| 'upstream' \| 'downstream'` | — | Direction of path tracing when an item is selected |
| `highlight?` | `TopologyHighlight \| null` | — | Highlights the given nodes and edges and dims the rest; takes precedence over upstream/downstream tracing after selection; accepts the result of `findTopologyPath` directly |
| `focusOnSelect?` | `boolean` | — | Pans the viewport to the selected node when it is out of view |
| `collapsibleGroups?` | `boolean` | — | Shows a collapse button on group headers |
| `collapsedGroupIds?` | `string[]` | — | Collapsed groups (controlled) |
| `defaultCollapsedGroupIds?` | `string[]` | — | Groups collapsed initially |
| `onCollapsedGroupIdsChange?` | `(groupIds: string[]) => void` | — | Fired when a group is collapsed or expanded |
| `searchQuery?` | `string` | — | Optional search keyword dimming non-matching nodes |
| `statusFilter?` | `'all' \| Status` | — | Optional status filter ('all' | Status) dimming non-matching nodes |
| `nodeStatusOverrides?` | `Map<string, Status>` | — | External status overrides for nodes (e.g. fault impact simulation) |
| `edgeStatusOverrides?` | `Map<string, Status>` | — | External status overrides for edges |
| `showGrid?` | `boolean` | — | Show subtle Glaze dot grid background |
| `surface?` | `'canvas' \| 'transparent'` | — | Canvas surface mode ('canvas' uses var(--glaze-canvas), 'transparent' blends inside a Tile) |
| `draggable?` | `boolean` | — | Allow dragging nodes to adjust layout temporarily |
| `autoLayout?` | `boolean` | — | Automatically compute collision-free compound layout with Eclipse Layout Kernel (`elkjs`) |
| `layoutOptions?` | `Omit<TopologyLayoutOptions, 'direction' \| 'density'>` | — | Fine-grained ELK layout spacing & algorithm options when `autoLayout` is enabled |
| `fitViewKey?` | `string \| number` | — | Automatically re-fit viewport when `fitViewKey` changes |
| `className?` | `string` | — | Goes on the canvas container; change size, corner radius and background here; the container fills its parent by default |
| `nodeTypes?` | `ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>['nodeTypes']` | — | Custom node types, merged with the built-in `topologyNode` and `topologyGroup`; same names replace the built-ins. Auto layout reads each node's rendered size; `width` / `height` can be set as a first-frame estimate |
| `edgeTypes?` | `ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>['edgeTypes']` | — | Custom edge types, merged with the built-in `topologyEdge`; same names replace the built-in edge |
| `children?` | `React.ReactNode` | — | Floating overlay children (`TopologyToolbar`, `TopologyLegend`, `TopologyMinimap`, etc.) |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-surface` | Canvas background mode (canvas | transparent) |
| `data-direction` | Current layout direction (LR | TB) |

### CSS Variables

- `--glaze-canvas`
