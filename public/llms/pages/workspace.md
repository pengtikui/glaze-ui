# WorkspaceDemoPage

> Page 11 · Engineering Workspace — Three-view engineering workspace for project overview, approvals, onboarding, and file reviews.

- Three views: Project Overview, Approvals & Onboarding, and Files & Reviews
- Includes CI/CD pipeline runs, approval cards, and team polls
- Integrates file browser, onboarding checklist, and review threads

- Install: `npx shadcn@latest add @glaze/page-workspace`
- Import: `import { WorkspaceDemoPage } from '@/components/pages/workspace-demo'`
- Category: workspace
- Color mode and palette: harmonious / `glaze-studio` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/workspace?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-workspace.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { WorkspaceDemoPage } from '@/components/pages/workspace-demo'

export default function Page() {
  return <WorkspaceDemoPage />
}
```

## Built from

- Blocks: [file-browser-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/file-browser-block.md), [workspace-approval-center-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-approval-center-block.md), [workspace-onboarding-hub-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-onboarding-hub-block.md), [workspace-review-comments-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-review-comments-block.md)
- Cards: [alert-banner-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/alert-banner-card.md), [approval-request-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/approval-request-card.md), [calendar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/calendar-card.md), [checklist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/checklist-card.md), [code-deploy-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/code-deploy-card.md), [data-table-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/data-table-card.md), [event-timeline-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/event-timeline-card.md), [gantt-schedule-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/gantt-schedule-card.md), [heatmap-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/heatmap-card.md), [hero-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hero-metric-card.md), [kanban-mini-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kanban-mini-card.md), [members-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/members-card.md), [phase-timeline-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/phase-timeline-card.md), [pipeline-run-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/pipeline-run-card.md), [poll-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/poll-card.md), [ring-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ring-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [radio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio.md), [radio-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`
