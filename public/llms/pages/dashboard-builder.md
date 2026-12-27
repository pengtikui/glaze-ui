# DashboardBuilderPage

> Page 17 · Drag-and-Drop Dashboard Builder — Card assembler, drag-and-drop grid editor, and global command search console.

- Add, remove, and reorder 21 mixed-size cards from the widget library
- Switch between editable grid mode and global command search view
- Persists layout locally with one-click reset to defaults

- Install: `npx shadcn@latest add @glaze/page-dashboard-builder`
- Import: `import { DashboardBuilderPage } from '@/components/pages/dashboard-builder-page'`
- Category: dashboard
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/dashboard-builder?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-dashboard-builder.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { DashboardBuilderPage } from '@/components/pages/dashboard-builder-page'

export default function Page() {
  return <DashboardBuilderPage />
}
```

## Built from

- Blocks: [dashboard-arrange-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/dashboard-arrange-block.md), [dashboard-command-search-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/dashboard-command-search-block.md)
- Cards: [activity-feed-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/activity-feed-card.md), [area-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/area-trend-card.md), [budget-meter-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/budget-meter-card.md), [bullet-target-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bullet-target-card.md), [donut-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/donut-chart-card.md), [funnel-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/funnel-card.md), [geo-region-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/geo-region-card.md), [kpi-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kpi-strip-card.md), [leaderboard-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/leaderboard-card.md), [line-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/line-trend-card.md), [live-log-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/live-log-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [nps-score-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/nps-score-card.md), [onboarding-checklist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/onboarding-checklist-card.md), [poll-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/poll-card.md), [progress-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/progress-card.md), [rating-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/rating-card.md), [sankey-flow-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/sankey-flow-card.md), [spark-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/spark-metric-card.md), [treemap-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/treemap-card.md), [waterfall-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/waterfall-chart-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@dnd-kit/helpers`, `@dnd-kit/react`, `@phosphor-icons/react`, `cn`
