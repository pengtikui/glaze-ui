# ServerResourceCard

> Server Resources (W16) — Node name · status · resource usage rings

- Install: `npx shadcn@latest add @glaze/server-resource-card`
- Import: `import { ServerResourceCard } from '@/components/cards/server-resource-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/server-resource-card.json

## Usage

```tsx
import { ServerResourceCard } from '@/components/cards/server-resource-card'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <ServerResourceCard
      tone="white"
      nodeName="k8s-worker-02"
      description="8 vCPU · 32 GB · New York A"
      status={<StatusPill status="normal" size="sm">Running</StatusPill>}
      metrics={[
        { label: 'CPU', value: 38, detail: '3 / 8 vCPU' },
        { label: 'Memory', value: 84, detail: '26.9 / 32 GB' },
        { label: 'Disk', value: 49, detail: '245 / 500 GB' },
      ]}
    />
  )
}
```

## Props

### ServerResourceCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodeName` | `React.ReactNode` | — | Node or host name |
| `description?` | `React.ReactNode` | — | Line under the name, e.g. spec or zone; hidden when omitted |
| `status?` | `React.ReactNode` | — | Top-right slot, e.g. a StatusPill; hidden when omitted |
| `metrics` | `ServerResourceMetric[]` | — | One ring per metric |
| `thresholds?` | `Partial<Record<'warning' \| 'error', number>>` | `DEFAULT_THRESHOLDS` | Usage (% of max) at which a ring switches to the warning / error color; pass `{}` to turn off |

### Types

**`ServerResourceMetric`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | Stable key; required when `label` is not a string |
| `label` | `React.ReactNode` | Yes | Metric name, e.g. "CPU" |
| `value` | `number` | Yes | Current usage |
| `max` | `number` | No | Upper bound of `value`; 100 means `value` is a percentage |
| `detail` | `React.ReactNode` | No | Second line, e.g. "24.6 / 64 GB" |
| `hue` | `ProgressHue` | No | Ring color; overrides `thresholds`. Follows the card's main color when omitted |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
