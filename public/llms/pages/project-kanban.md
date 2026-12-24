# ProjectKanbanPage

> Page 16 · Project Kanban & Sprint Planner — Kanban board, priority backlog, shift roster, roadmap, document reviews, and approvals.

- Six views: Kanban, Priority, Roster, Roadmap, Reviews, and Approvals
- Dragging cards updates sprint metrics and opens task detail Drawer
- Covers the delivery workflow from planning to review and approval

- Install: `npx shadcn@latest add @glaze/page-project-kanban`
- Import: `import { ProjectKanbanPage } from '@/components/pages/project-kanban-page'`
- Category: workspace
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/project-kanban?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-project-kanban.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { ProjectKanbanPage } from '@/components/pages/project-kanban-page'

export default function Page() {
  return <ProjectKanbanPage />
}
```

## Built from

- Blocks: [kanban-board-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/kanban-board-block.md), [schedule-assign-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/schedule-assign-block.md), [sortable-list-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/sortable-list-block.md), [workspace-approval-center-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-approval-center-block.md), [workspace-review-comments-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-review-comments-block.md), [workspace-roadmap-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/workspace-roadmap-block.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`
