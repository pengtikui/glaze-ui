# CrmPipelinePage

> Page 03 · CRM & Order Pipeline — Order ledger, drag-and-drop deal Kanban, fulfillment tracking, and conversion analytics.

- Four views: Order Ledger, Deal Kanban, Fulfillment, and Analytics
- Modal CSV lead import wizard built in
- Combines funnel, dual-axis revenue, regional distribution, and NPS

- Install: `npx shadcn@latest add @glaze/page-crm-pipeline`
- Import: `import { CrmPipelinePage } from '@/components/pages/crm-pipeline-page'`
- Category: app
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/crm-pipeline?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-crm-pipeline.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { CrmPipelinePage } from '@/components/pages/crm-pipeline-page'

export default function Page() {
  return <CrmPipelinePage />
}
```

## Built from

- Blocks: [commerce-order-fulfillment-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/commerce-order-fulfillment-block.md), [csv-import-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/csv-import-block.md), [data-management-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/data-management-block.md), [kanban-board-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/kanban-board-block.md)
- Cards: [composed-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/composed-chart-card.md), [experiment-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/experiment-card.md), [funnel-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/funnel-card.md), [geo-region-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/geo-region-card.md), [nps-score-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/nps-score-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`
