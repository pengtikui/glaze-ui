# MultiMetricCard

> Multi-Metric (W6) — 3-column metrics · optional deltas and mini bars

- Install: `npx shadcn@latest add @glaze/multi-metric-card`
- Import: `import { MultiMetricCard } from '@/components/cards/multi-metric-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/multi-metric-card.json

## Usage

```tsx
import { MultiMetricCard } from '@/components/cards/multi-metric-card'

export function Example() {
  return (
    <MultiMetricCard
      tone="mint"
      title="Performance"
      items={[
        { label: 'Availability', value: '99.98', unit: '%', delta: '+0.02%', hue: 'mint' },
        { label: 'P95 latency', value: '14', unit: 'ms', bars: [28, 22, 19, 16, 14], hue: 'sky' },
        { label: 'Error rate', value: '0.02', unit: '%', hue: 'periwinkle' },
      ]}
    />
  )
}
```

## Props

### MultiMetricCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Optional title at the top of the card |
| `items` | `MultiMetricItem[]` | — | Metrics shown side by side (2–4 recommended) |

### Types

**`MultiMetricItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Metric label |
| `value` | `string \| number` | Yes | Metric value |
| `unit` | `string` | No | Optional unit |
| `delta` | `string` | No | Optional period-over-period text, e.g. +14.2% |
| `deltaStatus` | `Status` | No | Optional semantic status of the change |
| `bars` | `number[]` | No | Optional mini bar series |
| `hue` | `Hue` | No | Optional mini bar / accent hue |

## Built from

- UI components: [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
