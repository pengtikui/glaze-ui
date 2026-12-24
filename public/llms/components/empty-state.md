# EmptyState

> Placeholder view with prompt and actions for empty lists, tables, or chats.

- Install: `npx shadcn@latest add @glaze/empty-state`
- Import from: `@/components/ui/empty-state`
- Exports: `EmptyState`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions`
- npm dependencies: `cn`, `kubai-icons-react`
- Registry dependencies: `@glaze/feature-icon`, `@glaze/style`, `@glaze/tile`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/empty-state.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/empty-state-demo.json

## Usage

```tsx
import FolderIcon from 'kubai-icons-react/icons/folder'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState>
      <EmptyStateIcon><FolderIcon /></EmptyStateIcon>
      <EmptyStateTitle>No files yet</EmptyStateTitle>
      <EmptyStateDescription>Upload designs or create a folder to get started</EmptyStateDescription>
      <EmptyStateActions>
        <Button size="sm">Upload</Button>
        <Button size="sm" variant="secondary">New folder</Button>
      </EmptyStateActions>
    </EmptyState>
  )
}
```

## Examples

### Compact and soft surface

size="sm" fits cards and tables; surface="soft" adds a subtle gray fill.

```tsx
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState size="sm" surface="soft">
      <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
      <EmptyStateTitle>No matching results</EmptyStateTitle>
      <EmptyStateDescription>Try a different keyword</EmptyStateDescription>
    </EmptyState>
  )
}
```

### Full-page size and custom icon

Use size="lg" for full-page empty states; EmptyStateIcon shows an inbox when left empty.

```tsx
import { BellIcon } from '@phosphor-icons/react'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <EmptyState size="lg" surface="soft">
        <EmptyStateIcon hue="mint" className="rounded-full" />
        <EmptyStateTitle>Inbox zero</EmptyStateTitle>
        <EmptyStateDescription>All pending approvals are done</EmptyStateDescription>
      </EmptyState>
      <EmptyState size="md" surface="soft">
        <EmptyStateIcon>
          <BellIcon weight="duotone" />
        </EmptyStateIcon>
        <EmptyStateTitle>No alerts</EmptyStateTitle>
        <EmptyStateDescription>All nodes stable over the past 24 hours</EmptyStateDescription>
      </EmptyState>
    </div>
  )
}
```

### Dark tile adaptation

```tsx
import DatabaseIcon from 'kubai-icons-react/icons/database'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="max-w-sm">
      <EmptyState size="sm">
        <EmptyStateIcon surface="soft"><DatabaseIcon /></EmptyStateIcon>
        <EmptyStateTitle>No data source connected</EmptyStateTitle>
        <EmptyStateDescription>Connect a cluster to see live metrics here</EmptyStateDescription>
      </EmptyState>
    </Tile>
  )
}
```

## When to Use & Alternatives

- Placeholder message and next-step actions when lists, tables, searches, or chats are empty
- Consistent replacement for ad-hoc centered empty blocks

| Alternative | When to Choose It Instead |
| --- | --- |
| [Alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md) | Top-level warning or error notice when primary page content is still present |
| [Skeleton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/skeleton.md) | Data is still loading and not yet confirmed empty |

## API Reference

### EmptyState

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `EmptyStateSize` | `'md'` | Size: sm for tables or compact cards, md default, lg for full pages |
| `surface?` | `EmptyStateSurface` | `'transparent'` | Surface: transparent blends into the container, soft has a light gray background |

### EmptyStateIcon

No props.

### EmptyStateTitle

Also takes the props of [`<h3>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements).

### EmptyStateDescription

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### EmptyStateActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

- `EmptyStateSize` = `'sm' \| 'md' \| 'lg'`
- `EmptyStateSurface` = `'transparent' \| 'soft'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-size` | Size preset (sm | md | lg) |
| `data-surface` | Surface background (transparent | soft) |

### CSS Variables

- `--radius-inner`
