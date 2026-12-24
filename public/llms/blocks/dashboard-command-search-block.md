# DashboardCommandSearchBlock

> Global Search & Faceted Filter — Dark command bar, resource type filters, grouped results, and live right-side preview.

- Live fuzzy keyword matching with resource category filters
- Result items show shortcut hints and metadata previews
- Integrates CommandPaletteBarCard modal trigger

- Install: `npx shadcn@latest add @glaze/dashboard-command-search-block`
- Import: `import { DashboardCommandSearchBlock } from '@/components/blocks/dashboard-command-search-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/dashboard-command-search-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dashboard-command-search-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { DashboardCommandSearchBlock } from '@/components/blocks/dashboard-command-search-block'

export function Example() {
  return <DashboardCommandSearchBlock />
}
```

## Props

### DashboardCommandSearchBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Search'` | Block title |
| `subtitle?` | `string` | — | Block subtitle (shows the match count when omitted) |
| `items?` | `SearchResultItem[]` | `DEFAULT_ITEMS` | Searchable resource items |
| `quickActions?` | `{ label: string; shortcut: string }[]` | `DEFAULT_QUICK_ACTIONS` | Quick actions in the command bar at the top |
| `defaultCategory?` | `SearchResourceCategory` | `'all'` | Initial resource type filter |
| `onSelectResult?` | `(item: SearchResultItem) => void` | — | Called with the result when it is opened by a click or Enter |
| `onQuickAction?` | `(label: string) => void` | — | Called with the label of the quick action pressed in the command bar |

### Types

**`SearchResultItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique result ID |
| `type` | `SearchResourceType` | Yes | Resource type |
| `title` | `string` | Yes | Title |
| `subtitle` | `string` | Yes | Subtitle or path |
| `summary` | `string` | Yes | Summary details |
| `owner` | `string` | Yes | Owner or author |
| `ownerInitials` | `string` | Yes | Owner initials (used for the avatar on member items) |
| `hue` | `Hue` | Yes | Accent color |
| `status` | `{ label: string; kind: Status }` | No | Status label (optional) |
| `updatedAt` | `string` | Yes | Last updated time |
| `path` | `string` | Yes | Link path or ID |
| `shortcut` | `string` | Yes | Shortcut key hint |
| `meta` | `{ label: string; value: string }[]` | Yes | Key attribute key-value pairs |
| `tags` | `string[]` | Yes | Tags |

- `SearchResourceType` = `'page' \| 'ticket' \| 'member' \| 'doc'`
- `SearchResourceCategory` = `'all' \| SearchResourceType`

## Built from

- Cards: [command-palette-bar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/command-palette-bar-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [kbd](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/kbd.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
