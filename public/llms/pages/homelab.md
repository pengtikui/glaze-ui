# HomelabDemoPage

> Page 10 · Homelab Control Center — Self-hosted servers, NAS storage, container logs, certificates, and app launcher.

- NAS storage treemap, TLS cert expiry, and live container logs
- JSON cluster config inspector and hold-to-confirm reboot guard
- 4-column dense grid with a modal dialog to add services

- Install: `npx shadcn@latest add @glaze/page-homelab`
- Import: `import { HomelabDemoPage } from '@/components/pages/homelab-demo'`
- Category: dashboard
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/homelab?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-homelab.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { HomelabDemoPage } from '@/components/pages/homelab-demo'

export default function Page() {
  return <HomelabDemoPage />
}
```

## Built from

- Cards: [app-launcher-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/app-launcher-card.md), [area-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/area-trend-card.md), [bar-list-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bar-list-card.md), [disk-temp-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/disk-temp-card.md), [distribution-bar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/distribution-bar-card.md), [dot-matrix-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/dot-matrix-card.md), [gauge-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/gauge-card.md), [hierarchy-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hierarchy-card.md), [hold-action-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hold-action-card.md), [json-inspector-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/json-inspector-card.md), [live-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/live-log-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [progress-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/progress-card.md), [quick-entry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quick-entry-card.md), [server-rack-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/server-rack-card.md), [signal-strength-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/signal-strength-card.md), [ssl-cert-expiry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ssl-cert-expiry-card.md), [status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/status-card.md), [switch-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/switch-card.md), [treemap-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/treemap-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
