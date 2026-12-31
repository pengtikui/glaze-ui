# HeroMetricCard

> Hero Metric (L1) — Dark surface · trend line · 3 secondary metrics

- Install: `npx shadcn@latest add @glaze/hero-metric-card`
- Import: `import { HeroMetricCard } from '@/components/cards/hero-metric-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/hero-metric-card.json

## Usage

```tsx
import { HeroMetricCard } from '@/components/cards/hero-metric-card'

export function Example() {
  return (
    <HeroMetricCard
      tone="sky-dark"
      label="Monthly active users"
      value="128,490"
      delta="+14.2% MoM"
      points={[18, 22, 16, 28, 46, 38, 24, 48, 82, 74, 96, 102]}
      subMetrics={[
        { label: 'DAU', value: '42.6k' },
        { label: 'Day-1 retention', value: '68.4%' },
        { label: 'Avg session', value: '14.2m' },
      ]}
    />
  )
}
```

## Props

### HeroMetricCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Name of the metric |
| `value` | `string \| number` | — | Current value, shown large |
| `delta?` | `string` | — | Formatted change shown in a pill beside the value |
| `points` | `number[]` | — | Values of the area chart, oldest first |
| `subMetrics` | `HeroSubMetric[]` | — | Secondary figures shown in equal columns below the chart |
| `tone?` | `TileTone` | `'sky'` | Card background |

### Types

**`HeroSubMetric`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `string \| number` | Yes |

## Built from

- UI components: [area-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/area-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
