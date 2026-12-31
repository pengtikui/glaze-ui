# StatusCard

> System Status (S1) — Label · large status text · status dot

- Install: `npx shadcn@latest add @glaze/status-card`
- Import: `import { StatusCard } from '@/components/cards/status-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/status-card.json

## Usage

```tsx
import { StatusCard } from '@/components/cards/status-card'

export function Example() {
  return <StatusCard tone="mint" label="System status" statusText="All good" status="normal" description="14 services up" animated />
}
```

## Props

### StatusCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Name of what is being monitored |
| `statusText` | `string` | — | Current state, shown large |
| `description` | `string` | — | Detail line under the state |
| `status?` | `Status` | `'normal'` | State shown by the dot |
| `tone?` | `TileTone` | `'mint'` | Card background |
| `animated?` | `boolean` | `true` | Adds a ripple to the status dot |
| `onClick?` | `() => void` | — | Called on click; setting it makes the card interactive |

## Built from

- UI components: [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
