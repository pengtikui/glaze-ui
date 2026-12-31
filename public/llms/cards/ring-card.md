# RingCard

> Ring Progress & Score (S4) — Single or multi-ring radial progress · center metric · legend

- Install: `npx shadcn@latest add @glaze/ring-card`
- Import: `import { RingCard } from '@/components/cards/ring-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ring-card.json

## Usage

```tsx
import { RingCard } from '@/components/cards/ring-card'

export function Example() {
  return <RingCard tone="white" label="Completion" numerator={42} denominator={50} description="8 tasks left this week" />
}
```

## Props

### RingCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Metric label |
| `numerator?` | `number` | — | Single-ring numerator (completed amount) |
| `denominator?` | `number` | — | Single-ring denominator (target amount) |
| `percent?` | `number` | — | Single-ring percentage (0–100, used when numerator/denominator are not passed) |
| `description?` | `string` | — | Single-ring caption at the bottom |
| `rings?` | `RadialChartItem[]` | — | Multi-ring data (switches to multi-ring radial score mode when passed) |
| `score?` | `string \| number` | — | Main score in the multi-ring center |
| `scoreLabel?` | `string` | `'Overall'` | Secondary label in the multi-ring center |
| `badge?` | `string` | — | Extra label in the top-right corner for multi-ring mode (e.g. `3 dimensions`) |

## Built from

- UI components: [radial-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radial-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
