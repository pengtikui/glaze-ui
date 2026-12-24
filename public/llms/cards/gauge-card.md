# GaugeCard

> Arc Gauge (S7) — Label · arc gauge · percentage

- Install: `npx shadcn@latest add @glaze/gauge-card`
- Import: `import { GaugeCard } from '@/components/cards/gauge-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/gauge-card.json

## Usage

```tsx
import { GaugeCard } from '@/components/cards/gauge-card'

export function Example() {
  return <GaugeCard tone="aqua" label="CPU load" percent={34} description="4 cores · 42°C" />
}
```

## Props

### GaugeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Metric label |
| `subLabel?` | `string` | — | Secondary label in the top-right corner |
| `percent` | `number` | — | Current percentage (0–100) |
| `description?` | `string` | — | Caption at the bottom |
| `hue?` | `Hue` | — | Gauge accent hue (defaults to the card accent) |

## Built from

- UI components: [radial-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radial-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
