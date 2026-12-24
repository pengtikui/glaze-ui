# CloudOpsDemoPage

> Page 15 · Cloud Native Observability — Cluster observability, incident on-call command, release pipelines, and service topology.

- Four views: Cluster Overview, Incident Command, Release Pipeline, and Topology
- Overview includes on-call rotation, TLS certs, and dark live log stream
- Integrates SLO error budgets, hold-to-rollback, and CI/CD console

- Install: `npx shadcn@latest add @glaze/page-cloud-ops`
- Import: `import { CloudOpsDemoPage } from '@/components/pages/cloud-ops-demo'`
- Category: ops
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/cloud-ops?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-cloud-ops.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { CloudOpsDemoPage } from '@/components/pages/cloud-ops-demo'

export default function Page() {
  return <CloudOpsDemoPage />
}
```

## Built from

- Blocks: [devops-release-gate-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/devops-release-gate-block.md), [ops-cicd-console-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/ops-cicd-console-block.md), [ops-incident-command-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/ops-incident-command-block.md), [topology-health-panel-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/topology-health-panel-block.md)
- Cards: [code-deploy-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/code-deploy-card.md), [command-palette-bar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/command-palette-bar-card.md), [contact-list-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/contact-list-card.md), [disk-partitions-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/disk-partitions-card.md), [gauge-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/gauge-card.md), [incident-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/incident-log-card.md), [line-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/line-trend-card.md), [live-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/live-log-card.md), [multi-radar-compare-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/multi-radar-compare-card.md), [on-call-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/on-call-card.md), [progress-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/progress-card.md), [release-changelog-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/release-changelog-card.md), [resource-allocation-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/resource-allocation-card.md), [scatter-bubble-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/scatter-bubble-card.md), [server-rack-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/server-rack-card.md), [server-resource-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/server-resource-card.md), [service-status-matrix-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/service-status-matrix-card.md), [ssl-cert-expiry-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ssl-cert-expiry-card.md), [uptime-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/uptime-strip-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`
