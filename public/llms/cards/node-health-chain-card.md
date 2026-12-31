# NodeHealthChainCard

> Service Chain (W29) — Upstream dependency chain with hop latency

- Install: `npx shadcn@latest add @glaze/node-health-chain-card`
- Import: `import { NodeHealthChainCard } from '@/components/cards/node-health-chain-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/node-health-chain-card.json

## Usage

```tsx
import { NodeHealthChainCard } from '@/components/cards/node-health-chain-card'

export function Example() {
  return (
    <NodeHealthChainCard
      tone="white"
      title="Payment path"
      summaryStatus="normal"
      summaryLabel="End to end 14ms"
      nodes={[
        { id: 'c1', label: 'Edge ALB', kind: 'load-balancer', hue: 'sky', status: 'normal', latency: '4ms' },
        { id: 'c2', label: 'Checkout', kind: 'service', hue: 'periwinkle', status: 'normal', latency: '6ms' },
        { id: 'c3', label: 'Redis', kind: 'cache', hue: 'mint', status: 'normal', latency: '1ms' },
        { id: 'c4', label: 'Postgres', kind: 'database', hue: 'peach', status: 'normal', latency: '3ms' },
      ]}
    />
  )
}
```

## Props

### NodeHealthChainCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Call chain'` | Heading of the card |
| `summaryStatus?` | `Status` | `'normal'` | Status color of the summary pill |
| `summaryLabel?` | `string` | — | Text of the summary pill, e.g. the end-to-end latency; omit to hide the pill |
| `nodes` | `HealthChainNode[]` | — | Services of the chain in call order, left to right |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`HealthChainNode`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `label` | `string` | Yes |
| `kind` | `TopologyNodeKind` | Yes |
| `hue` | `Hue` | Yes |
| `status` | `Status` | Yes |
| `latency` | `string` | Yes |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [topology-node](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-node.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `@phosphor-icons/react`, `cn`
