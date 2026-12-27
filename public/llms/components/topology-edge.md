# TopologyEdge

> Connection line between nodes with directional arrows, status styling, and animated traffic flow.

- Install: `npx shadcn@latest add @glaze/topology-edge`
- Import from: `@/components/ui/topology-edge`
- Exports: `TopologyEdgeLabel`, `useTopologyEdgeState`, `TopologyEdgeArrow`, `TopologyEdge`
- npm dependencies: `@xyflow/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-edge.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-edge-demo.json

## Usage

```tsx
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

const nodes: TopologyFlowNode[] = [
  { id: 's1', type: 'topologyNode', position: { x: 20, y: 20 }, data: { label: 'Core router', subtitle: '192.168.1.1', kind: 'router', hue: 'sky' } },
  { id: 't1', type: 'topologyNode', position: { x: 330, y: 20 }, data: { label: 'Aggregation switch', subtitle: 'SFP+ OK', kind: 'switch', hue: 'aqua' } },
  { id: 's2', type: 'topologyNode', position: { x: 20, y: 120 }, data: { label: 'Order service', subtitle: 'AZ-A', kind: 'service', hue: 'accent' } },
  { id: 't2', type: 'topologyNode', position: { x: 330, y: 120 }, data: { label: 'Primary database', subtitle: 'High write latency', kind: 'database', hue: 'peach', status: 'warning' } },
  { id: 's3', type: 'topologyNode', position: { x: 20, y: 220 }, data: { label: 'Backup ISP WAN2', subtitle: 'Hot standby', kind: 'internet', hue: 'mint' } },
  { id: 't3', type: 'topologyNode', position: { x: 330, y: 220 }, data: { label: 'Edge firewall', subtitle: 'Down', kind: 'firewall', hue: 'coral', status: 'error' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'ed-1', source: 's1', target: 't1', type: 'topologyEdge', data: { label: '10GbE · 0.2ms', status: 'normal', animated: true } },
  { id: 'ed-2', source: 's2', target: 't2', type: 'topologyEdge', data: { label: 'SQL · 68ms', status: 'warning', curve: 'bezier', animated: true } },
  { id: 'ed-3', source: 's3', target: 't3', type: 'topologyEdge', data: { label: 'Packet loss 100%', status: 'error', dashed: true, animated: true } },
]

export function Example() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density="compact" />
    </div>
  )
}
```

## Examples

### Direction and line styles

```tsx
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

const nodes: TopologyFlowNode[] = [
  { id: 'l-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API Gateway', kind: 'gateway', hue: 'sky' } },
  { id: 'l-pg', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Primary DB', kind: 'database' } },
  { id: 'l-replica', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Read replica', kind: 'database', hue: 'aqua' } },
  { id: 'l-sw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Core switch', kind: 'switch' } },
  { id: 'l-nas', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Storage', kind: 'nas' } },
  { id: 'l-ap', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '2F AP', kind: 'ap' } },
  { id: 'l-cam', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'Entrance camera', kind: 'camera' } },
]

const edges: TopologyFlowEdge[] = [
  // Arrow at the target end by default
  { id: 'le-1', source: 'l-gw', target: 'l-pg', type: 'topologyEdge', data: { label: 'One-way' } },
  { id: 'le-2', source: 'l-pg', target: 'l-replica', type: 'topologyEdge', data: { label: 'Two-way sync', bidirectional: true } },
  // Remove arrows for undirected links like cables
  { id: 'le-3', source: 'l-sw', target: 'l-nas', type: 'topologyEdge', data: { label: '10GbE', arrow: false, curve: 'straight' } },
  { id: 'le-4', source: 'l-sw', target: 'l-ap', type: 'topologyEdge', data: { label: '2.5GbE', arrow: false, curve: 'straight' } },
  { id: 'le-5', source: 'l-sw', target: 'l-cam', type: 'topologyEdge', data: { label: 'PoE', arrow: false, curve: 'straight', animated: false } },
]

export function Example() {
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density="compact" />
    </div>
  )
}
```

### Custom edge parts and disabled state

Compose useTopologyEdgeState, TopologyEdgeArrow, and TopologyEdgeLabel to register custom edges via edgeTypes; omitting label formats bandwidth and latency automatically.

```tsx
import { BaseEdge, getSmoothStepPath } from '@xyflow/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyEdgeArrow,
  TopologyEdgeLabel,
  useTopologyEdgeState,
  type TopologyEdgeProps,
} from '@/components/ui/topology-edge'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

function CustomBandwidthEdge(props: TopologyEdgeProps) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, selected } = props
  const state = useTopologyEdgeState(id, { selected, status: data?.status })
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16,
  })
  const angle = Math.atan2(targetY - sourceY, targetX - sourceX) * (180 / Math.PI)

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: state.stroke,
          strokeWidth: state.selected ? 2.5 : 1.75,
          opacity: state.dimmed ? 0.2 : 1,
          strokeDasharray: state.status === 'disabled' ? '5 5' : undefined,
        }}
      />
      <TopologyEdgeArrow x={targetX} y={targetY} angle={angle} stroke={state.stroke} />
      <TopologyEdgeLabel
        x={labelX}
        y={labelY}
        status={state.status}
        selected={state.selected}
        dimmed={state.dimmed}
      >
        {data?.label ?? data?.bandwidth ?? data?.protocol ?? 'link'}
      </TopologyEdgeLabel>
    </>
  )
}

const edgeTypes = { customBandwidth: CustomBandwidthEdge }

const nodes: TopologyFlowNode[] = [
  { id: 'ce-a', type: 'topologyNode', position: { x: 20, y: 40 }, data: { label: 'Ingress load balancer', kind: 'load-balancer', hue: 'sky' } },
  { id: 'ce-b', type: 'topologyNode', position: { x: 340, y: 20 }, data: { label: 'Primary cluster service', kind: 'service', hue: 'accent' } },
  { id: 'ce-c', type: 'topologyNode', position: { x: 340, y: 150 }, data: { label: 'Retired standby DB', kind: 'database', status: 'disabled' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'ce-1', source: 'ce-a', target: 'ce-b', type: 'customBandwidth', data: { label: 'Custom edge · 20GbE', status: 'info' } },
  { id: 'ce-2', source: 'ce-a', target: 'ce-c', type: 'topologyEdge', data: { bandwidth: '10GbE', latency: '4ms', status: 'disabled' } },
]

export function Example() {
  return (
    <div className="h-[280px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} edgeTypes={edgeTypes} density="compact" />
    </div>
  )
}
```

## API Reference

### TopologyEdgeLabel

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `x` | `number` | — | Canvas x of the label center, the labelX returned by `getSmoothStepPath` etc. |
| `y` | `number` | — | Canvas y of the label center, the labelY |
| `status?` | `Status` | `'normal'` | Link status |
| `selected?` | `boolean` | `false` | Selected |
| `dimmed?` | `boolean` | `false` | Dimmed during path tracing or filtering |

### useTopologyEdgeState

Hook; see the examples above.

### TopologyEdgeArrow

Also takes the props of [`<path>`](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path). Narrowed as `Omit<React.ComponentProps<'path'>, 'd'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `x` | `number` | — | Canvas coordinates of the arrow tip |
| `y` | `number` | — | Vertical canvas coordinate of the arrow tip |
| `angle` | `number` | — | Orientation in degrees: 0 points right, 90 points down |

### TopologyEdge

No props.

### Types

- `TopologyEdgeProps` = `EdgeProps<TopologyFlowEdge>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Link health status (normal | warning | error | disabled) |
| `data-selected` | Present when the link is selected |
