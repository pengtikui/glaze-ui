# WaterfallChartCard

> Waterfall Chart (L25) — Positive/negative step bars and total columns for financial attribution

- Install: `npx shadcn@latest add @glaze/waterfall-chart-card`
- Import: `import { WaterfallChartCard } from '@/components/cards/waterfall-chart-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/waterfall-chart-card.json

## Usage

```tsx
import { WaterfallChartCard } from '@/components/cards/waterfall-chart-card'

export function Example() {
  return (
    <WaterfallChartCard
      tone="white"
      title="Q4 net new ARR"
      subtitle="In $K"
      delta="+$148K"
      deltaStatus="normal"
      totalHue="periwinkle"
      yTickFormatter={(v) => `$${v}K`}
      valueFormatter={(v, kind) =>
        kind === 'total' ? `$${v}K` : `${v > 0 ? '+' : ''}$${v}K`
      }
      data={[
        { label: 'Starting ARR', value: 620, isTotal: true },
        { label: 'New customers', value: 186 },
        { label: 'Expansion', value: 74 },
        { label: 'Contraction', value: -38 },
        { label: 'Churn', value: -74 },
        { label: 'Ending ARR', isTotal: true },
      ]}
    />
  )
}
```

## Props

### WaterfallChartCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (metric definition or time range) |
| `delta?` | `string` | — | Change pill text in the top-right corner |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of the change pill |
| `data` | `readonly WaterfallItem[]` | — | Waterfall data items |
| `totalHue?` | `Hue` | `'accent'` | Hue of the total bars |
| `yTickFormatter?` | `(value: unknown) => string` | — | Y-axis tick formatter |
| `valueFormatter?` | `(value: number, kind?: 'up' \| 'down' \| 'total') => string` | — | Formatter for value labels and tooltips |

## Built from

- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [waterfall-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/waterfall-chart.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
