# TopologyInspector

> Detail panel opened when inspecting a selected node, group, or edge.

- Install: `npx shadcn@latest add @glaze/topology-inspector`
- Import from: `@/components/ui/topology-inspector`
- Exports: `TopologyInspectorContent`, `TopologyInspectorHeader`, `TopologyInspectorTitle`, `TopologyInspectorDescription`, `TopologyInspectorClose`, `TopologyInspectorBody`, `TopologyInspectorSection`, `TopologyInspectorLabel`, `TopologyInspectorMetrics`, `TopologyInspectorMetric`, `TopologyInspectorItem`, `TopologyInspectorFooter`, `TopologyInspector`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/hue-tag`, `@glaze/item-icon`, `@glaze/scroll-area`, `@glaze/spark-chart`, `@glaze/status-dot`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`, `@glaze/topology-node`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-inspector.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-inspector-demo.json

## Usage

```tsx
import * as React from 'react'
import { TopologyInspector } from '@/components/ui/topology-inspector'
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
  const [selection, setSelection] = React.useState<TopologySelection>({ type: 'node', id: 'n-api' })
  return <TopologyInspector nodes={nodes} edges={edges} selection={selection} onSelect={setSelection} />
}
```

## Examples

### Node, group, and edge views with fault injection

Switches detail views automatically based on selection; pass onToggleFault, onClose, and footerActions for fault simulation and custom actions.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyInspector } from '@/components/ui/topology-inspector'
import {
  computeFaultImpact,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologySelection,
} from '@/lib/topology'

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
  const [tab, setTab] = React.useState<'node' | 'group' | 'edge'>('node')
  const [faulted, setFaulted] = React.useState(false)
  const [closed, setClosed] = React.useState(false)

  const selection: TopologySelection | null = closed
    ? null
    : tab === 'node'
      ? { type: 'node', id: 'n-api' }
      : tab === 'group'
        ? { type: 'node', id: 'g-prod' }
        : { type: 'edge', id: 'e-gw-api' }

  const impact = React.useMemo(
    () => computeFaultImpact(nodes, edges, faulted ? ['n-api'] : []),
    [faulted],
  )

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          size="sm"
          value={tab}
          onValueChange={(next) => {
            setClosed(false)
            setTab(next)
          }}
          options={[
            { value: 'node', label: 'Node' },
            { value: 'group', label: 'Group' },
            { value: 'edge', label: 'Edge' },
          ]}
        />
        {closed && (
          <Button size="sm" variant="secondary" onClick={() => setClosed(false)}>
            Reopen panel
          </Button>
        )}
      </div>
      <TopologyInspector
        nodes={nodes}
        edges={edges}
        selection={selection}
        onClose={() => setClosed(true)}
        onSelect={(next) => {
          setClosed(false)
          setTab(next.type === 'edge' ? 'edge' : next.id === 'g-prod' ? 'group' : 'node')
        }}
        nodeStatusOverrides={impact.nodeStatuses}
        edgeStatusOverrides={impact.edgeStatuses}
        faultInjected={faulted}
        onToggleFault={() => setFaulted((v) => !v)}
        footerActions={
          <Button size="sm" variant="secondary">View logs</Button>
        }
      />
    </div>
  )
}
```

### Composable custom inspector

Build a tailored panel with TopologyInspectorContent, Header, Metrics, Section, Item, and Footer parts.

```tsx
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import {
  TopologyInspectorBody,
  TopologyInspectorClose,
  TopologyInspectorContent,
  TopologyInspectorDescription,
  TopologyInspectorFooter,
  TopologyInspectorHeader,
  TopologyInspectorItem,
  TopologyInspectorLabel,
  TopologyInspectorMetric,
  TopologyInspectorMetrics,
  TopologyInspectorSection,
  TopologyInspectorTitle,
} from '@/components/ui/topology-inspector'

export function Example() {
  return (
    <TopologyInspectorContent>
      <TopologyInspectorHeader>
        <div className="min-w-0">
          <TopologyInspectorTitle>edge-gateway-01</TopologyInspectorTitle>
          <TopologyInspectorDescription>10.20.0.10 · TLS 1.3</TopologyInspectorDescription>
        </div>
        <TopologyInspectorClose />
      </TopologyInspectorHeader>
      <TopologyInspectorBody>
        <TopologyInspectorSection>
          <TopologyInspectorLabel>Key metrics</TopologyInspectorLabel>
          <TopologyInspectorMetrics>
            <TopologyInspectorMetric label="QPS" value="12.4k" />
            <TopologyInspectorMetric label="CPU usage" value="78%" status="warning" />
          </TopologyInspectorMetrics>
        </TopologyInspectorSection>
        <TopologyInspectorSection>
          <TopologyInspectorLabel>Downstream dependencies</TopologyInspectorLabel>
          <TopologyInspectorItem>
            <span>Order Service</span>
            <StatusPill status="warning" size="sm">62ms</StatusPill>
          </TopologyInspectorItem>
        </TopologyInspectorSection>
      </TopologyInspectorBody>
      <TopologyInspectorFooter>
        <Button size="sm" variant="secondary">Export diagnostics</Button>
        <Button size="sm" variant="primary">Restart instance</Button>
      </TopologyInspectorFooter>
    </TopologyInspectorContent>
  )
}
```

## API Reference

### TopologyInspectorContent

Also takes the props of [`<aside>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside).

### TopologyInspectorHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyInspectorTitle

Also takes the props of [`<h3>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements).

### TopologyInspectorDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### TopologyInspectorClose

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md).

### TopologyInspectorBody

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyInspectorSection

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyInspectorLabel

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TopologyInspectorMetrics

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyInspectorMetric

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Name of the metric |
| `value` | `React.ReactNode` | — | Current reading of the metric |
| `status?` | `Status` | — | Colors the value by status |

### TopologyInspectorItem

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### TopologyInspectorFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyInspector

Also takes the props of [`<aside>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/aside). Narrowed as `Omit<React.ComponentProps<'aside'>, 'onSelect' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `TopologyFlowNode[]` | — | All nodes on the canvas |
| `edges` | `TopologyFlowEdge[]` | — | All edges on the canvas |
| `selection` | `TopologySelection \| null` | — | Currently selected node or edge; renders nothing when empty |
| `onClose?` | `() => void` | — | Close button click; the close button is hidden when omitted |
| `onSelect?` | `(selection: TopologySelection) => void` | — | Navigates when an upstream/downstream item, endpoint or group member is clicked |
| `nodeStatusOverrides?` | `Map<string, Status>` | — | Node status overrides, e.g. failure simulation |
| `edgeStatusOverrides?` | `Map<string, Status>` | — | Edge status overrides |
| `faultInjected?` | `boolean` | — | The selected node is in simulated failure |
| `onToggleFault?` | `(nodeId: string) => void` | — | When passed, a "Simulate failure / Restore node" button is shown at the bottom of node details |
| `footerActions?` | `React.ReactNode` | — | Other actions at the bottom of node details |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-kind` | Inspected element type (edge | group | node kind) |
| `data-status` | Current health status of the inspected element |

### CSS Variables

- `--radius-tile`
- `--radius-inner`
