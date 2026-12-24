# JsonViewer

> Structured JSON viewer with syntax coloring, collapse counts, and JSONPath copy.

- Install: `npx shadcn@latest add @glaze/json-viewer`
- Import from: `@/components/ui/json-viewer`
- Exports: `JsonViewer`
- npm dependencies: `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/copy-button`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/json-viewer.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/json-viewer-demo.json

## Usage

```tsx
import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      data={{
        service: 'order-api',
        healthy: true,
        latencyMs: { p50: 14, p95: 42, p99: 118 },
      }}
    />
  )
}
```

## Examples

### Expand depth and root name

defaultExpandDepth sets initial expansion depth and rootName labels the root node; hover any node to copy its JSONPath.

```tsx
import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      rootName="payload"
      defaultExpandDepth={1}
      data={{
        requestId: 'req_01J9X4K2',
        status: 200,
        pagination: { page: 1, pageSize: 20, total: 148 },
        items: [
          { id: 'ord_101', amount: 299, paid: true },
          { id: 'ord_102', amount: 520, paid: false },
        ],
      }}
    />
  )
}
```

### White surface and fully collapsed

Use surface="white" on the page background or pastel tiles, and defaultExpandDepth={0} to collapse all levels initially.

```tsx
import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      surface="white"
      rootName="config"
      defaultExpandDepth={0}
      data={{
        region: 'cn-shanghai',
        retries: 3,
        tls: true,
        fallback: null,
        endpoints: ['https://a.example.com', 'https://b.example.com'],
      }}
    />
  )
}
```

## When to Use & Alternatives

- Inspecting webhook payloads, API responses, debug panels, or raw tool-call arguments
- Collapsible tree nodes with one-click JSONPath copy

| Alternative | When to Choose It Instead |
| --- | --- |
| [KeyValueList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md) | Flat, user-facing property lists |
| [AiCodeBlock](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-code-block.md) | Full source code snippets or CLI output |

## API Reference

### JsonViewer

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `unknown` | — | Any JSON data to display |
| `defaultExpandDepth?` | `number` | `2` | Default expanded depth |
| `rootName?` | `string` | — | Root node name (no key shown when omitted) |
| `surface?` | `'soft' \| 'white'` | `'soft'` | Surface: soft light gray block, white plain white block |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-surface` | Surface background (soft | white) |
