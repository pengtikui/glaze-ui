# TopologyNode

> Architecture node for servers, databases, and network devices.

- Install: `npx shadcn@latest add @glaze/topology-node`
- Import from: `@/components/ui/topology-node`
- Exports: `TopologyKindIcon`, `TopologyNodeCard`, `TopologyNodeHeader`, `TopologyNodeIcon`, `TopologyNodeTitle`, `TopologyNodeDescription`, `TopologyNodeStatusDot`, `TopologyNodeMetrics`, `TopologyNodeMetric`, `TopologyNodeFooter`, `TopologyNodeBadge`, `TopologyNodeCount`, `TopologyNodeToolbar`, `TopologyNodeHandle`, `useTopologyNodeState`, `TopologyNode`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `@xyflow/react`, `cn`
- Registry dependencies: `@glaze/count-badge`, `@glaze/hue-tag`, `@glaze/item-icon`, `@glaze/status-dot`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-node.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-node-demo.json

## Usage

```tsx
import { StatusPill } from '@/components/ui/status-pill'
import {
  TopologyNodeBadge,
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeFooter,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeMetric,
  TopologyNodeMetrics,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'

export function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <TopologyNodeCard kind="gateway" tone="ink" hue="sky">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>API Gateway</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>10.20.0.10 · TLS 1.3</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="QPS" value="12.4k" />
          <TopologyNodeMetric label="P99" value="14ms" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <TopologyNodeBadge>HA ×2</TopologyNodeBadge>
        </TopologyNodeFooter>
      </TopologyNodeCard>

      <TopologyNodeCard kind="service" hue="accent" status="warning" selected>
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Order Service</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>k8s · 12 pods</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="CPU" value="76%" status="warning" />
          <TopologyNodeMetric label="P95" value="68ms" status="warning" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <span />
          <StatusPill status="warning" size="sm">
            High latency
          </StatusPill>
        </TopologyNodeFooter>
      </TopologyNodeCard>

      <TopologyNodeCard kind="switch" hue="aqua">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Core 10GbE switch</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>192.168.10.2 · 8×SFP+</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="Throughput" value="11.8G" />
          <TopologyNodeMetric label="Temp" value="43°C" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <TopologyNodeBadge>LACP 20G</TopologyNodeBadge>
        </TopologyNodeFooter>
      </TopologyNodeCard>
    </div>
  )
}
```

## Examples

### Custom node

Compose parts into a custom node, register it under a new key in nodeTypes, and mix it with built-in nodes.

```tsx
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyNodeBadge,
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeFooter,
  TopologyNodeHandle,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
  useTopologyNodeState,
  type TopologyNodeProps,
} from '@/components/ui/topology-node'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

function ServiceNode({ id, data, selected }: TopologyNodeProps) {
  const state = useTopologyNodeState(id, { selected, status: data.status })
  const metric = data.metrics?.[0]
  return (
    <TopologyNodeCard
      kind={data.kind}
      hue={data.hue}
      status={state.status}
      selected={state.selected}
      dimmed={state.dimmed}
      density="compact"
      className="w-[176px] cursor-pointer"
    >
      <TopologyNodeHandle type="target" />
      <TopologyNodeHeader className="items-center">
        <TopologyNodeIcon />
        <div className="min-w-0 flex-1">
          <TopologyNodeTitle className="block">{data.label}</TopologyNodeTitle>
          <TopologyNodeDescription>{data.subtitle}</TopologyNodeDescription>
        </div>
      </TopologyNodeHeader>
      {metric && (
        <TopologyNodeFooter>
          <TopologyNodeBadge>
            {metric.label} {metric.value}
          </TopologyNodeBadge>
          <TopologyNodeStatusDot />
        </TopologyNodeFooter>
      )}
      <TopologyNodeHandle type="source" />
    </TopologyNodeCard>
  )
}

// Define outside the component so it isn’t recreated on every render
const nodeTypes = { service: ServiceNode }

const nodes: TopologyFlowNode[] = [
  {
    id: 'c-web',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Storefront', subtitle: 'Next.js · 6 pods', kind: 'client', hue: 'sky', metrics: [{ label: 'P95', value: '180ms' }] },
  },
  // Size differs from the built-in card; set width / height so auto layout uses it
  {
    id: 'c-order',
    type: 'service',
    position: { x: 0, y: 0 },
    width: 176,
    height: 88,
    data: { label: 'Order service', subtitle: 'k8s · 8 pods', kind: 'service', hue: 'accent', status: 'warning', metrics: [{ label: 'CPU', value: '74%', status: 'warning' }] },
  },
  {
    id: 'c-pay',
    type: 'service',
    position: { x: 0, y: 0 },
    width: 176,
    height: 88,
    data: { label: 'Payment service', subtitle: 'k8s · 4 pods', kind: 'service', hue: 'mint', metrics: [{ label: 'Success rate', value: '99.8%' }] },
  },
  {
    id: 'c-pg',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Orders DB', subtitle: 'PostgreSQL 16', kind: 'database', hue: 'peach', metrics: [{ label: 'Connections', value: '284/500' }] },
  },
]

const edges: TopologyFlowEdge[] = [
  { id: 'ce-1', source: 'c-web', target: 'c-order', type: 'topologyEdge', data: { label: '1.2k rps' } },
  { id: 'ce-2', source: 'c-order', target: 'c-pay', type: 'topologyEdge', data: { label: 'gRPC', status: 'normal' } },
  { id: 'ce-3', source: 'c-order', target: 'c-pg', type: 'topologyEdge', data: { label: '11ms', status: 'warning' } },
]

export function Example() {
  return (
    <div className="h-[300px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} nodeTypes={nodeTypes} />
    </div>
  )
}
```

### Toolbar and alert badge

```tsx
import * as React from 'react'
import { ArrowClockwiseIcon, PowerIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { TopologyToolbarButton } from '@/components/ui/topology-controls'
import { TopologyNodeToolbar } from '@/components/ui/topology-node'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

// The count badge on the node comes from data.alerts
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
  const [selection, setSelection] = React.useState<TopologySelection | null>({
    type: 'node',
    id: 'o-order',
  })
  return (
    <div className="h-[380px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        density="compact"
        selection={selection}
        onSelectionChange={setSelection}
      >
        {/* Place it inside the canvas; it follows the selected node */}
        <TopologyNodeToolbar>
          <TopologyToolbarButton tooltip="Restart" aria-label="Restart">
            <ArrowClockwiseIcon size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="View logs" aria-label="View logs">
            <TerminalWindowIcon size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="Take offline" aria-label="Take offline">
            <PowerIcon size={15} />
          </TopologyToolbarButton>
        </TopologyNodeToolbar>
      </TopologyCanvas>
    </div>
  )
}
```

### Node kinds

```tsx
import { ItemIcon } from '@/components/ui/item-icon'
import { TopologyKindIcon } from '@/components/ui/topology-node'
import { TOPOLOGY_KIND_META, type TopologyNodeKind } from '@/lib/topology'

// kind sets the default icon and color; hue and icon override them
const kinds = Object.keys(TOPOLOGY_KIND_META) as TopologyNodeKind[]

export function Example() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {kinds.map((kind) => (
        <div key={kind} className="flex items-center gap-2.5 rounded-inner bg-glaze-n0 p-2.5">
          {/* Use the icon on its own */}
          <ItemIcon hue={TOPOLOGY_KIND_META[kind].defaultHue} size="sm" className="shrink-0">
            <TopologyKindIcon kind={kind} />
          </ItemIcon>
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-glaze-n900">{TOPOLOGY_KIND_META[kind].label}</div>
            <div className="truncate font-glaze-mono text-xs text-glaze-n600">{kind}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
```

### Error, dimmed, custom icons, and count badges

Demonstrates error and disabled states, dimmed styling, pastel tones, TopologyNodeIcon, and TopologyNodeCount badges.

```tsx
import { LightningIcon } from '@phosphor-icons/react'
import {
  TopologyNodeCard,
  TopologyNodeCount,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'

export function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <TopologyNodeCard kind="firewall" status="error" density="compact">
        <TopologyNodeCount count={5} />
        <TopologyNodeHeader>
          <TopologyNodeIcon><LightningIcon size={16} weight="bold" /></TopologyNodeIcon>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Edge firewall</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>Down · 5 alerts</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
      </TopologyNodeCard>

      <TopologyNodeCard kind="service" tone="accent" hue="accent" density="compact">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Pastel accent node</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>tone=&quot;accent&quot;</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
      </TopologyNodeCard>

      <TopologyNodeCard kind="database" status="disabled" dimmed density="compact">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Disabled dimmed node</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>status=&quot;disabled&quot; · dimmed</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
      </TopologyNodeCard>
    </div>
  )
}
```

## API Reference

### TopologyKindIcon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `TopologyNodeKind` | `'service'` | Node kind that picks the icon |
| `size?` | `number` | `18` | Icon size in px |

### TopologyNodeCard

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `TopologyNodeKind` | `'service'` | Node type; sets the default icon and color |
| `hue?` | `Hue` | — | Color of the icon and selection border; defaults to the node type's color |
| `tone?` | `TileTone` | `'white'` | Card background |
| `status?` | `Status` | `'normal'` | Health status |
| `selected?` | `boolean` | `false` | Selected |
| `dimmed?` | `boolean` | `false` | Dimmed during path tracing or filtering |
| `density?` | `'compact' \| 'detailed'` | `'detailed'` | Density: detailed shows metrics, compact shows only the title |

### TopologyNodeHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyNodeIcon

Also takes the props of [ItemIcon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md).

### TopologyNodeTitle

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TopologyNodeDescription

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyNodeStatusDot

Also takes the props of [StatusDot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md).

### TopologyNodeMetrics

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyNodeMetric

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Name of the metric |
| `value` | `React.ReactNode` | — | Current reading of the metric |
| `status?` | `Status` | — | Colors the value by status |

### TopologyNodeFooter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyNodeBadge

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TopologyNodeCount

Also takes the props of [CountBadge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md).

### TopologyNodeToolbar

No props.

### TopologyNodeHandle

Also takes the props of [React Flow Handle](https://reactflow.dev/api-reference). Narrowed as `Omit<React.ComponentProps<typeof Handle>, 'position'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position?` | `Position` | — | Placed left/right (LR) or top/bottom (TB) per canvas direction by default |

### useTopologyNodeState

Hook; see the examples above.

### TopologyNode

No props.

### Types

**`TopologyNodeContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `kind` | `TopologyNodeKind` | Yes |
| `hue` | `Hue` | Yes |
| `tone` | `TileTone` | Yes |
| `status` | `Status` | Yes |
| `selected` | `boolean` | Yes |
| `compact` | `boolean` | Yes |
| `dark` | `boolean` | Yes |

- `TopologyNodeToolbarProps` = `React.ComponentProps<typeof NodeToolbar>`
- `TopologyNodeProps` = `NodeProps<TopologyNodeItem>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-kind` | Node semantic kind (26 types including service | database | firewall | switch) |
| `data-status` | Current health status (normal | warning | error | info | disabled) |
| `data-selected` | Present when the node is selected |
| `data-dimmed` | Present when dimmed during path tracing or filtering |

### CSS Variables

- `--radius-inner`
