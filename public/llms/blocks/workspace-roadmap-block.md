# WorkspaceRoadmapBlock

> Project Roadmap & Milestones — Quarter-filtered phase timeline, Gantt schedule, milestone banner, and activity feed.

- Quarter switcher updates milestones and schedule bars together
- Dual PhaseTimeline and Gantt lane views
- Accompanied by a live team activity feed

- Install: `npx shadcn@latest add @glaze/workspace-roadmap-block`
- Import: `import { WorkspaceRoadmapBlock } from '@/components/blocks/workspace-roadmap-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-roadmap-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-roadmap-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceRoadmapBlock } from '@/components/blocks/workspace-roadmap-block'

export function Example() {
  return <WorkspaceRoadmapBlock />
}
```

## Props

### WorkspaceRoadmapBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Product roadmap'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (data or status) |
| `quarters?` | `RoadmapQuarterData[]` | `DEFAULT_QUARTERS` | Roadmap datasets per quarter |
| `defaultQuarter?` | `string` | — | Initially selected quarter ID |
| `defaultOwner?` | `string` | `'all'` | Initially selected owner filter (`'all'` means everyone) |
| `onFilterChange?` | `(filter: { quarter: string; owner: string }) => void` | — | Called when the quarter or owner filter changes |
| `onSync?` | `(quarter: RoadmapQuarterData) => void` | — | Called with the quarter on screen when the sync button is pressed |
| `onMilestoneOpen?` | `(milestone: RoadmapMilestoneItem) => void` | — | Called with the milestone when its card is clicked |

### Types

**`RoadmapGanttLane`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Task name |
| `owner` | `string` | Yes | Owner name |
| `startPct` | `number` | Yes | Start offset percentage (0–100) |
| `widthPct` | `number` | Yes | Width percentage (0–100) |
| `hue` | `Hue` | Yes | Task hue |

**`RoadmapMilestoneItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique milestone ID |
| `version` | `string` | Yes | Version tag |
| `title` | `string` | Yes | Milestone title |
| `progress` | `number` | Yes | Current completion percentage (0–100) |
| `dueDate` | `string` | Yes | Target delivery date |
| `owners` | `{ name: string; initials: string; hue: Hue }[]` | Yes | Assigned members |
| `tone` | `TileTone` | No | Card background |

**`RoadmapActivityItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `user` | `string` | Yes | Actor name |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |
| `action` | `string` | Yes | Action description |
| `target` | `string` | Yes | Related goal |
| `time` | `string` | Yes | Occurred at |

**`RoadmapQuarterData`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Quarter ID |
| `label` | `string` | Yes | Quarter label |
| `phaseSubtitle` | `string` | Yes | Phase timeline subtitle |
| `phases` | `PhaseItem[]` | Yes | Phase nodes |
| `weeks` | `string[]` | Yes | Gantt chart week ticks |
| `lanes` | `RoadmapGanttLane[]` | Yes | Gantt chart task lanes |
| `milestones` | `RoadmapMilestoneItem[]` | Yes | Key milestones |
| `feed` | `RoadmapActivityItem[]` | Yes | Recent milestone activity |

## Built from

- Cards: [activity-feed-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/activity-feed-card.md), [gantt-schedule-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/gantt-schedule-card.md), [milestone-banner-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/milestone-banner-card.md), [phase-timeline-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/phase-timeline-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
