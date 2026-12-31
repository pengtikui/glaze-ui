# AdminShellDemoPage

> Page 06 · Enterprise Admin Shell — Application shell with collapsible sidebar, ⌘K command search, and core workspace modules.

- Sub-routes wired to billing, permissions, audit, integrations, and growth blocks
- Toggle full-width vs. centered layout and expanded vs. icon sidebar
- ⌘K command palette paired with global search workbench

- Install: `npx shadcn@latest add @glaze/page-admin-shell`
- Import: `import { AdminShellDemoPage } from '@/components/pages/admin-shell-demo'`
- Category: app
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/admin-shell?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-admin-shell.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { AdminShellDemoPage } from '@/components/pages/admin-shell-demo'

export default function Page() {
  return <AdminShellDemoPage />
}
```

## Props

### AdminShellDemoPage

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultContentWidth?` | `AdminShellContentWidth` | `'full'` | Default main content width: 'full' full width, 'centered' centered with a 1360px max width (default 'full') |
| `defaultSidebarVariant?` | `AdminShellSidebarStyle` | `'floating'` | Default sidebar appearance: 'floating' floating, 'sidebar' flush with the edge (default 'floating') |

### Types

**`WorkspaceOption`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `plan` | `string` | Yes |
| `hue` | `Hue` | Yes |
| `code` | `string` | Yes |
| `members` | `number` | Yes |

**`ProjectSpace`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `hue` | `Hue` | Yes |
| `pinned` | `boolean` | Yes |
| `branch` | `string` | Yes |
| `updatedAt` | `string` | Yes |
| `openIssues` | `number` | Yes |

**`InboxItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `sender` | `string` | Yes |
| `senderInitial` | `string` | Yes |
| `senderHue` | `Hue` | Yes |
| `time` | `string` | Yes |
| `tag` | `string` | Yes |
| `tagHue` | `Hue` | Yes |
| `unread` | `boolean` | Yes |
| `preview` | `string` | Yes |

**`RouteMeta`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `section` | `string` | Yes |
| `parent` | `string` | No |
| `description` | `string` | No |

**`DeliveryRecord`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `group` | `string` | Yes |
| `groupHue` | `Hue` | Yes |
| `owner` | `string` | Yes |
| `ownerAvatar` | `string` | Yes |
| `ownerHue` | `Hue` | Yes |
| `progress` | `number` | Yes |
| `stateKey` | `'doing' \| 'done' \| 'risk'` | Yes |
| `stateLabel` | `string` | Yes |
| `status` | `Status` | Yes |
| `updatedAt` | `string` | Yes |
| `updatedRank` | `number` | Yes |
| `pr` | `string` | Yes |
| `targetDate` | `string` | Yes |
| `summary` | `string` | Yes |

**`ApiKeyRecord`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `prefix` | `string` | Yes |
| `env` | `'Production' \| 'Staging' \| 'Sandbox'` | Yes |
| `envHue` | `Hue` | Yes |
| `scope` | `string` | Yes |
| `calls30d` | `number` | Yes |
| `statusKey` | `'active' \| 'expiring' \| 'revoked'` | Yes |
| `statusLabel` | `string` | Yes |
| `status` | `Status` | Yes |
| `expiresAt` | `string` | Yes |
| `owner` | `string` | Yes |
| `lastUsed` | `string` | Yes |
| `ipAllowlist` | `string` | Yes |

- `AdminShellContentWidth` = `'full' \| 'centered'`
- `AdminShellSidebarStyle` = `Extract<SidebarVariant, 'floating' \| 'sidebar'>`

## Built from

- Blocks: [analytics-growth-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/analytics-growth-block.md), [audit-log-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/audit-log-block.md), [billing-usage-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/billing-usage-block.md), [dashboard-command-search-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/dashboard-command-search-block.md), [notifications-inbox-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/notifications-inbox-block.md), [roles-permissions-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/roles-permissions-block.md), [settings-api-webhooks-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/settings-api-webhooks-block.md), [settings-integrations-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/settings-integrations-block.md)
- Cards: [alert-banner-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/alert-banner-card.md), [area-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/area-trend-card.md), [checklist-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/checklist-card.md), [code-deploy-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/code-deploy-card.md), [event-timeline-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/event-timeline-card.md), [funnel-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/funnel-card.md), [hero-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hero-metric-card.md), [interactive-analytics-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/interactive-analytics-card.md), [kanban-mini-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kanban-mini-card.md), [kpi-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kpi-strip-card.md), [leaderboard-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/leaderboard-card.md), [line-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/line-trend-card.md), [members-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/members-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [progress-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/progress-card.md), [resource-allocation-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/resource-allocation-card.md), [status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/status-card.md)
- UI components: [action-bar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md), [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [breadcrumb](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/breadcrumb.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [command](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/command.md), [context-menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/context-menu.md), [count-badge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md), [data-table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [kbd](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/kbd.md), [menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menu.md), [popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [sidebar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sidebar.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
