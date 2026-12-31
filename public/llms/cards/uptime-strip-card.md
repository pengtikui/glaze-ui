# UptimeStripCard

> 30-Day Uptime (W11) — 30 daily availability bars · hover tooltip

- Install: `npx shadcn@latest add @glaze/uptime-strip-card`
- Import: `import { UptimeStripCard } from '@/components/cards/uptime-strip-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/uptime-strip-card.json

## Usage

```tsx
import { UptimeStripCard } from '@/components/cards/uptime-strip-card'

const OK_30: ('ok' | 'warn' | 'down')[] = Array.from({ length: 30 }, (_, i) =>
  i === 14 ? 'warn' : i === 22 ? 'down' : 'ok',
)

export function Example() {
  return <UptimeStripCard tone="white" service="Billing gateway" uptimePct="99.94%" days={OK_30} />
}
```

## Props

### UptimeStripCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `service` | `string` | — | Name of the service |
| `uptimePct` | `string` | — | Preformatted uptime, e.g. `99.98%` |
| `days` | `('ok' \| 'warn' \| 'down')[]` | — | One state per day, oldest first |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
