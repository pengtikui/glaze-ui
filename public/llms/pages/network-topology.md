# NetworkTopologyDemoPage

> Page 08 · Network & Architecture Topology — Cloud architecture and datacenter topology paired with health diagnostics and live logs.

- Cloud and physical VLAN canvases plus health and log views
- Clicking a node highlights upstream/downstream paths and opens the inspector
- Fault simulation syncs health cards, live logs, and JSON payloads

- Install: `npx shadcn@latest add @glaze/page-network-topology`
- Import: `import { NetworkTopologyDemoPage } from '@/components/pages/network-topology-demo'`
- Category: ops
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/network-topology?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-network-topology.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { NetworkTopologyDemoPage } from '@/components/pages/network-topology-demo'

export default function Page() {
  return <NetworkTopologyDemoPage />
}
```

## Built from

- Blocks: [topology-health-panel-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/topology-health-panel-block.md)
- Cards: [json-inspector-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/json-inspector-card.md), [live-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/live-log-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [topology-canvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md), [topology-controls](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-controls.md), [topology-inspector](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-inspector.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
