# MetricCard

> KPI Metric (S2) — Label · primary figure · unit · icon

- Install: `npx shadcn@latest add @glaze/metric-card`
- Import: `import { MetricCard } from '@/components/cards/metric-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/metric-card.json

## Usage

```tsx
import { WifiHighIcon } from '@phosphor-icons/react'
import { MetricCard } from '@/components/cards/metric-card'

export function Example() {
  return <MetricCard tone="sky" label="Requests today" value="48.2" unit="k" icon={<WifiHighIcon size={18} />} />
}
```

## Props

### MetricCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Name of the metric |
| `value` | `string \| number` | — | Current value of the metric |
| `unit?` | `string` | — | Unit after the value, omit to hide |
| `icon?` | `React.ReactNode` | — | Icon in the top right corner, a rising trend icon if omitted |
| `tone?` | `TileTone` | `'sky'` | Card background |
| `onClick?` | `() => void` | — | Called when the card is clicked, also makes the card interactive |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`
