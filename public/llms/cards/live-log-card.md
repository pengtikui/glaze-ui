# LiveLogCard

> Live Log Stream (L30) — Dark monospace log stream · level filter · pause and clear controls

- Install: `npx shadcn@latest add @glaze/live-log-card`
- Import: `import { LiveLogCard } from '@/components/cards/live-log-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/live-log-card.json

## Usage

```tsx
import { LiveLogCard } from '@/components/cards/live-log-card'

export function Example() {
  return (
    <LiveLogCard
      tone="ink"
      title="Live logs"
      service="payment-gateway-02"
      entries={[
        { id: 'l1', time: '14:22:08.112', level: 'info', source: 'http', message: 'POST /v1/charges 200 18ms req=9a21f' },
        { id: 'l2', time: '14:22:09.405', level: 'info', source: 'cache', message: 'hit merchant:8841 ttl=284s' },
        { id: 'l3', time: '14:22:11.028', level: 'warn', source: 'pool', message: 'pg connection wait 142ms (active 28/32)' },
        { id: 'l4', time: '14:22:12.640', level: 'error', source: 'webhook', message: 'retry #3 timeout https://hooks.partner.io/pay' },
        { id: 'l5', time: '14:22:14.219', level: 'info', source: 'http', message: 'GET /v1/orders/8841 200 11ms req=9a224' },
        { id: 'l6', time: '14:22:15.890', level: 'info', source: 'worker', message: 'settlement batch #1042 committed (312 rows)' },
      ]}
    />
  )
}
```

## Props

### LiveLogCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Live logs'` | Card title |
| `service?` | `string` | — | Service or instance name |
| `entries` | `LiveLogEntry[]` | — | Log entries |
| `level?` | `LiveLogFilter` | — | Current level filter (controlled) |
| `defaultLevel?` | `LiveLogFilter` | `'all'` | Default level filter (uncontrolled) |
| `onLevelChange?` | `(level: LiveLogFilter) => void` | — | Called when the level filter changes |
| `paused?` | `boolean` | — | Whether output is paused (controlled) |
| `defaultPaused?` | `boolean` | `false` | Whether output is paused by default (uncontrolled) |
| `onPauseChange?` | `(paused: boolean) => void` | — | Called when output is paused or resumed |
| `onClear?` | `() => void` | — | Called when the clear button is clicked |
| `tone?` | `TileTone` | `'ink'` | Card background |

### Types

**`LiveLogEntry`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique log ID |
| `time` | `string` | Yes | Timestamp (e.g. "14:22:08.412") |
| `level` | `LiveLogLevel` | Yes | Log level |
| `message` | `string` | Yes | Log message |
| `source` | `string` | No | Source module or service name |

- `LiveLogLevel` = `'info' \| 'warn' \| 'error'`
- `LiveLogFilter` = `'all' \| LiveLogLevel`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
