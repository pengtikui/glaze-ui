# AuditLogBlock

> Audit Log — Searchable security audit table with row-click payload inspection drawer.

- Multi-facet filtering by category and outcome
- Row click opens a drawer with metadata and JSON payload
- Quick copy for resource IDs and source IPs

- Install: `npx shadcn@latest add @glaze/audit-log-block`
- Import: `import { AuditLogBlock } from '@/components/blocks/audit-log-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/audit-log-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/audit-log-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AuditLogBlock } from '@/components/blocks/audit-log-block'

export function Example() {
  return <AuditLogBlock />
}
```

## Props

### AuditLogBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Audit log'` | Block title |
| `subtitle?` | `string` | — | Subtitle |
| `events?` | `AuditEvent[]` | `DEFAULT_EVENTS` | Audit events |
| `pageSize?` | `number` | `5` | Default rows per page |
| `onSelectEvent?` | `(event: AuditEvent) => void` | — | Called with the event when its row or details button is clicked |

### Types

**`AuditEvent`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique event ID |
| `time` | `string` | Yes | Recorded time |
| `actor` | `string` | Yes | Actor |
| `action` | `string` | Yes | Action identifier |
| `resource` | `string` | Yes | Target resource |
| `category` | `string` | Yes | Event category key |
| `categoryLabel` | `string` | Yes | Event category display name |
| `status` | `Status` | Yes | Result status |
| `statusLabel` | `string` | Yes | Result display text |
| `ip` | `string` | Yes | Source IP |
| `payload` | `Record<string, unknown>` | Yes | Request payload details |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [data-table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [json-viewer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/json-viewer.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
