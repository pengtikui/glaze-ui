# ErrorGroupCard

> Error Groups (L40) — Error and source · trend of events · affected users · mark as resolved

- Install: `npx shadcn@latest add @glaze/error-group-card`
- Import: `import { ErrorGroupCard } from '@/components/cards/error-group-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/error-group-card.json

## Usage

```tsx
import { ErrorGroupCard } from '@/components/cards/error-group-card'

export function Example() {
  return (
    <ErrorGroupCard
      range="24 hours"
      groups={[
        {
          message: "TypeError: Cannot read properties of null (reading 'id')",
          source: 'checkout/summary.tsx:84',
          events: 1284,
          users: 312,
          trend: [12, 18, 22, 40, 86, 140, 210, 188, 164, 172, 120, 112],
          lastSeen: '2 min ago',
        },
        {
          message: 'TimeoutError: payment-gateway 5000ms',
          source: 'POST /api/orders',
          events: 436,
          users: 98,
          trend: [8, 12, 60, 92, 48, 20, 16, 24, 40, 52, 36, 28],
          lastSeen: '11 min ago',
        },
        {
          message: 'ChunkLoadError: Loading chunk 42 failed',
          source: 'app/router.ts:17',
          events: 152,
          users: 87,
          trend: [30, 24, 20, 16, 12, 10, 9, 8, 7, 6, 6, 4],
          lastSeen: '1 hr ago',
        },
        {
          message: 'RangeError: Invalid time value',
          source: 'reports/export.ts:203',
          events: 41,
          users: 9,
          trend: [0, 0, 2, 4, 3, 6, 2, 8, 5, 4, 3, 4],
          lastSeen: '3 hr ago',
        },
        {
          message: 'AbortError: The user aborted a request',
          source: 'search/suggest.ts:58',
          events: 28,
          users: 21,
          trend: [4, 2, 3, 1, 2, 3, 2, 1, 4, 2, 3, 1],
          lastSeen: '5 hr ago',
        },
      ]}
    />
  )
}
```

## Props

### ErrorGroupCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Unresolved errors'` | Heading of the card |
| `range?` | `string` | — | Time range of the counts, e.g. 24 hours; omit to hide it |
| `groups` | `ErrorGroup[]` | — | Error groups; those marked as resolved are removed from the list |
| `onResolve?` | `(group: ErrorGroup) => void` | — | Called when a group is marked as resolved |

### Types

**`ErrorGroup`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `message` | `string` | Yes | Error type and message |
| `source` | `string` | Yes | File or route it comes from |
| `events` | `number` | Yes | Number of events in the range |
| `users` | `number` | Yes | Number of affected users |
| `trend` | `number[]` | Yes | Events over time, oldest first |
| `lastSeen` | `string` | Yes | Last time it happened |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
