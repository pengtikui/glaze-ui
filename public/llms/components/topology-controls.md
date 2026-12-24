# TopologyControls

> Toolbar, legend, and minimap controls for the topology canvas.

- Install: `npx shadcn@latest add @glaze/topology-controls`
- Import from: `@/components/ui/topology-controls`
- Exports: `TopologyToolbar`, `TopologyToolbarGroup`, `TopologyToolbarSeparator`, `TopologyToolbarButton`, `TopologyToolbarSearch`, `TopologyToolbarStatusFilter`, `TopologyToolbarDirectionToggle`, `TopologyToolbarFlowToggle`, `TopologyToolbarDensityToggle`, `TopologyToolbarCollapseToggle`, `TopologyToolbarZoom`, `TopologyLegend`, `TopologyLegendItem`, `TopologyMinimap`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `@xyflow/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/status-dot`, `@glaze/style`, `@glaze/tokens`, `@glaze/tooltip`, `@glaze/topology`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-controls.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-controls-demo.json

## Usage

```tsx
import * as React from 'react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyMinimap,
  TopologyToolbar,
  TopologyToolbarDirectionToggle,
  TopologyToolbarFlowToggle,
  TopologyToolbarGroup,
  TopologyToolbarSearch,
  TopologyToolbarSeparator,
  TopologyToolbarStatusFilter,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { Status } from '@/lib/tokens'
import type { TopologyDirection, TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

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
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<'all' | Status>('all')

  return (
    <div className="h-[460px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        direction={direction}
        animateFlow={animateFlow}
        density="compact"
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        fitViewKey={direction}
      >
        <TopologyLegend position="top-left" />
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarSearch value={searchQuery} onValueChange={setSearchQuery} />
          <TopologyToolbarStatusFilter value={statusFilter} onValueChange={setStatusFilter} />
          <TopologyToolbarGroup>
            <TopologyToolbarDirectionToggle size="icon" onDirectionChange={setDirection} />
            <TopologyToolbarFlowToggle size="icon" onAnimateFlowChange={setAnimateFlow} />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
        <TopologyMinimap position="top-right" style={{ width: 128, height: 78 }} />
      </TopologyCanvas>
    </div>
  )
}
```

## Examples

### Density and grouping

```tsx
import * as React from 'react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyToolbar,
  TopologyToolbarCollapseToggle,
  TopologyToolbarDensityToggle,
  TopologyToolbarGroup,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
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
  const [density, setDensity] = React.useState<'compact' | 'detailed'>('compact')
  return (
    <div className="h-[400px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density={density}>
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarGroup>
            <TopologyToolbarDensityToggle onDensityChange={setDensity} />
            <TopologyToolbarCollapseToggle />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}
```

### Custom legend and labeled toolbar buttons

TopologyLegendItem supports status, custom color, and dashed lines; direction buttons show labels at size="sm", and TopologyToolbarButton supports tooltip.

```tsx
import * as React from 'react'
import { LightningIcon } from '@phosphor-icons/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyLegendItem,
  TopologyToolbar,
  TopologyToolbarButton,
  TopologyToolbarDirectionToggle,
  TopologyToolbarFlowToggle,
  TopologyToolbarGroup,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { TopologyDirection, TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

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
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  return (
    <div className="h-[360px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        direction={direction}
        animateFlow={animateFlow}
        density="compact"
        fitViewKey={direction}
      >
        <TopologyLegend position="top-left">
          <TopologyLegendItem status="normal">Primary link</TopologyLegendItem>
          <TopologyLegendItem status="warning">Latency alert</TopologyLegendItem>
          <TopologyLegendItem color="var(--glaze-accent-500)" dashed>Async replication</TopologyLegendItem>
        </TopologyLegend>
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarGroup>
            <TopologyToolbarDirectionToggle size="sm" onDirectionChange={setDirection} />
            <TopologyToolbarFlowToggle size="sm" onAnimateFlowChange={setAnimateFlow} />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarButton tooltip="Run health check" aria-label="Run health check">
            <LightningIcon size={15} weight="bold" />
          </TopologyToolbarButton>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}
```

## When to Use & Alternatives

- Find nodes, filter by status, or adjust the topology view
- Pass the same query to the value prop of TopologyToolbarSearch and the searchQuery prop of TopologyCanvas

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | In the search field, jump to the next matching node |
| `Shift + Enter` | In the search field, jump to the previous matching node |
| `Esc` | Clear the selection. In a nonempty search field, clear the query first |

## API Reference

### TopologyToolbar

No props.

### TopologyToolbarGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyToolbarSeparator

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyToolbarButton

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tooltip?` | `React.ReactNode` | — | Tooltip |

### TopologyToolbarSearch

Also takes the props of [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input). Narrowed as `Omit<React.ComponentProps<'input'>, 'value' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | `''` | Search text (controlled) |
| `onValueChange?` | `(value: string) => void` | — | Called with the new text when the user types or clears it |

### TopologyToolbarStatusFilter

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `'all' \| Status` | `'all'` | Selected health status (controlled) |
| `onValueChange?` | `(value: 'all' \| Status) => void` | — | Called with the status when a filter is clicked |

### TopologyToolbarDirectionToggle

Also takes the props of `TopologyToolbarButton` (this page). Narrowed as `Omit<TopologyToolbarButtonProps, 'children' \| 'size'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onDirectionChange?` | `(direction: TopologyDirection) => void` | — | Called on click with the direction to switch to |
| `size?` | `'sm' \| 'icon'` | `'sm'` | sm shows text (from medium screens up), icon shows only the icon |

### TopologyToolbarFlowToggle

Also takes the props of `TopologyToolbarButton` (this page). Narrowed as `Omit<TopologyToolbarButtonProps, 'children' \| 'size'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onAnimateFlowChange?` | `(animated: boolean) => void` | — | Called on click with whether the flow animation should play |
| `size?` | `'sm' \| 'icon'` | `'sm'` | sm shows text (from medium screens up), icon shows only the icon |

### TopologyToolbarDensityToggle

Also takes the props of `TopologyToolbarButton` (this page). Narrowed as `Omit<TopologyToolbarButtonProps, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onDensityChange?` | `(density: 'compact' \| 'detailed') => void` | — | Called on click with the density to switch to |

### TopologyToolbarCollapseToggle

Also takes the props of `TopologyToolbarButton` (this page). Narrowed as `Omit<TopologyToolbarButtonProps, 'children'>`.

### TopologyToolbarZoom

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TopologyLegend

No props.

### TopologyLegendItem

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | — | Uses a status dot as the marker |
| `color?` | `string` | — | Marker color, used when `status` isn't passed |
| `dashed?` | `boolean` | `false` | Uses a dashed line as the marker, for backup or logical links |

### TopologyMinimap

No props.

### Types

- `TopologyToolbarProps` = `PanelProps`
- `TopologyLegendProps` = `PanelProps`
- `TopologyMinimapProps` = `MiniMapProps<TopologyFlowNode>`

### CSS Variables

- `--glaze-shadow-overlay`
