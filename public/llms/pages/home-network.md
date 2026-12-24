# HomeNetworkDemoPage

> Page 09 · Home Network & Homelab Topology — Home network wiring topology paired with solar energy flow and device diagnostics.

- Dual WAN, soft router, 10GbE switch, and 4-VLAN topology graph
- Switch between network topology and energy/device diagnostic views
- Includes solar power flow, signal strength, SSL certs, and device switches

- Install: `npx shadcn@latest add @glaze/page-home-network`
- Import: `import { HomeNetworkDemoPage } from '@/components/pages/home-network-demo'`
- Category: ops
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/home-network?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-home-network.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { HomeNetworkDemoPage } from '@/components/pages/home-network-demo'

export default function Page() {
  return <HomeNetworkDemoPage />
}
```

## Built from

- Cards: [device-control-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/device-control-strip-card.md), [disk-temp-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/disk-temp-card.md), [power-flow-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/power-flow-card.md), [signal-strength-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/signal-strength-card.md), [ssl-cert-expiry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ssl-cert-expiry-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [topology-canvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md), [topology-controls](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-controls.md), [topology-inspector](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-inspector.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
