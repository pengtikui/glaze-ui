# SignalStrengthCard

> Signal Strength (S23) — SSID · 4-bar signal indicator · latency

- Install: `npx shadcn@latest add @glaze/signal-strength-card`
- Import: `import { SignalStrengthCard } from '@/components/cards/signal-strength-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/signal-strength-card.json

## Usage

```tsx
import { SignalStrengthCard } from '@/components/cards/signal-strength-card'

export function Example() {
  return <SignalStrengthCard tone="white" ssid="Studio-6G" bars={4} latency="1.2 ms" band="Wi-Fi 6E" />
}
```

## Props

### SignalStrengthCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ssid` | `string` | — | Name of the wireless network |
| `bars` | `number` | — | Number of lit signal bars, from 0 to 4 |
| `latency` | `string` | — | Latency with its unit, e.g. 12 ms |
| `band` | `string` | — | Line under the network name, such as the frequency band |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
