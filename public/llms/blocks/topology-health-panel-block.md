# TopologyHealthPanelBlock

> Topology & Health Panel Block — Service topology map paired with health metrics and fault simulation.

- Fault drill toggle updates both topology and health cards live
- ELK auto-layout with animated traffic edges
- Paired with a 30-day SLA uptime strip

- Install: `npx shadcn@latest add @glaze/topology-health-panel-block`
- Import: `import { TopologyHealthPanelBlock } from '@/components/blocks/topology-health-panel-block'`
- Category: ops
- Preview route on the docs site: `/view/blocks/topology-health-panel-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/topology-health-panel-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { TopologyHealthPanelBlock } from '@/components/blocks/topology-health-panel-block'

export function Example() {
  return <TopologyHealthPanelBlock />
}
```

## Props

### TopologyHealthPanelBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Block title (optional; shows a header bar when set) |
| `subtitle?` | `string` | — | Subtitle (cluster or region status) |
| `nodes?` | `TopologyFlowNode[]` | `DEFAULT_NODES` | Topology nodes |
| `edges?` | `TopologyFlowEdge[]` | `DEFAULT_EDGES` | Topology edges |
| `faultTargetNodeId?` | `string` | `'redis'` | Target node ID for fault injection drills |
| `faultTargetLabel?` | `string` | `'Redis'` | Target service name for fault injection drills |
| `faultInjected?` | `boolean` | — | Whether the fault drill is running; pass it together with onFaultInjectedChange to control it |
| `defaultFaultInjected?` | `boolean` | `false` | Whether fault injection is initially active |
| `uptimeService?` | `string` | `'Core API and Edge Gateway · 30-day uptime'` | Service name in the bottom uptime bar |
| `uptimePct?` | `string` | `'99.97%'` | Uptime percentage text at the bottom |
| `uptimeDays?` | `('ok' \| 'warn' \| 'down')[]` | `DEFAULT_SLA_30` | Daily uptime status for the last 30 days |
| `onFaultInjectedChange?` | `(injected: boolean, eventDetails: TopologyHealthPanelBlockChangeEventDetails) => void` | — | Called with the next state when the fault drill is toggled |

### Types

- `TopologyHealthPanelBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- Cards: [node-health-chain-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/node-health-chain-card.md), [status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/status-card.md), [uptime-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/uptime-strip-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [topology-canvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md), [topology-controls](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-controls.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `cn`
