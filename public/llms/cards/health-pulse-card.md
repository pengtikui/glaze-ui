# HealthPulseCard

> Heart Rate (S21) — Large BPM value · ECG sparkline

- Install: `npx shadcn@latest add @glaze/health-pulse-card`
- Import: `import { HealthPulseCard } from '@/components/cards/health-pulse-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/health-pulse-card.json

## Usage

```tsx
import { HealthPulseCard } from '@/components/cards/health-pulse-card'

export function Example() {
  return (
    <HealthPulseCard
      tone="rose"
      bpm={64}
      points={[58, 58, 60, 74, 48, 62, 60, 60, 78, 50, 61, 59, 59]}
      zone="Resting · Normal"
    />
  )
}
```

## Props

### HealthPulseCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `string` | `'Resting HR'` | Caption in the card header, also the chart label |
| `bpm` | `number` | — | Heart rate in beats per minute |
| `points` | `number[]` | — | Recent readings in beats per minute for the line chart, oldest first |
| `zone` | `string` | — | Line under the chart describing the heart rate zone |
| `tone?` | `TileTone` | `'rose'` | Card background |

## Built from

- UI components: [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
