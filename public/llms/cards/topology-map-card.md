# TopologyMapCard

> Network Topology (F15) — Live traffic edges · upstream/downstream path trace · zoom toolbar

- Install: `npx shadcn@latest add @glaze/topology-map-card`
- Import: `import { TopologyMapCard } from '@/components/cards/topology-map-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-map-card.json

## Usage

```tsx
import { TopologyMapCard } from '@/components/cards/topology-map-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <TopologyMapCard
      title="Production network"
      subtitle="4 nodes · 3 links"
      tag="VPC-PROD"
      status="normal"
      statusLabel="All normal"
      onExpand={() => toast({ title: 'Opened full screen', status: 'info' })}
      nodes={[
        {
          id: 'tm-group',
          type: 'topologyGroup',
          position: { x: 274, y: 16 },
          style: { width: 512, height: 248 },
          data: { label: 'AZ-A · App subnet', subtitle: '10.20.1.0/24', kind: 'az', badge: 'AZ-A', hue: 'periwinkle', summary: '3 nodes up' },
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
}
```

## Props

### TopologyMapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card header title |
| `subtitle?` | `string` | — | Optional subtitle describing the architecture or subnet |
| `tag?` | `string` | — | Optional category tag |
| `tagHue?` | `Hue` | `'sky'` | Tag hue |
| `status?` | `Status` | `'normal'` | Overall health status pill |
| `statusLabel?` | `string` | `'Link health'` | Overall health status label |
| `nodes` | `TopologyFlowNode[]` | — | Topology graph nodes |
| `edges` | `TopologyFlowEdge[]` | — | Topology graph edges |
| `direction?` | `TopologyDirection` | `'LR'` | Initial layout orientation |
| `canvasHeight?` | `number` | `420` | Height of the embedded interactive canvas in px |
| `tone?` | `TileTone` | `'white'` | Card background tone |
| `onExpand?` | `() => void` | — | Optional callback for expanding into a dedicated full-screen workbench |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [topology-canvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md), [topology-controls](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-controls.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `@phosphor-icons/react`, `cn`
