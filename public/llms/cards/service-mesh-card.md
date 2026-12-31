# ServiceMeshCard

> Service Mesh (L18) — Core KPI strip · compact interactive topology preview

- Install: `npx shadcn@latest add @glaze/service-mesh-card`
- Import: `import { ServiceMeshCard } from '@/components/cards/service-mesh-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/service-mesh-card.json

## Usage

```tsx
import { ServiceMeshCard } from '@/components/cards/service-mesh-card'

export function Example() {
  return (
    <ServiceMeshCard
      title="Checkout service"
      badge="MESH"
      status="normal"
      statusLabel="4/4 up"
      metrics={[
        { label: 'P99 latency', value: '18ms' },
        { label: 'Throughput', value: '9.4k rps' },
        { label: 'Error rate', value: '0.02%' },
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
}
```

## Props

### ServiceMeshCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `badge?` | `string` | — | Optional badge text |
| `badgeHue?` | `Hue` | `'accent'` | Badge hue |
| `status?` | `Status` | `'normal'` | Health status |
| `statusLabel?` | `string` | `'Healthy'` | Health status text |
| `metrics?` | `ServiceMeshCardMetric[]` | — | Compact summary metrics shown above the mini topology |
| `nodes` | `TopologyFlowNode[]` | — | Compact nodes list (recommended 3-6 nodes for 2×2 card) |
| `edges` | `TopologyFlowEdge[]` | — | Links between nodes |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`ServiceMeshCardMetric`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `string` | Yes |
| `status` | `Status` | No |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [topology-canvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `cn`
