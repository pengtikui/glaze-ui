# ComposedChartCard

> Dual-Axis Composed Chart (L13) — Bar, area, and line series with dual Y-axes · supports L/F sizes

- Install: `npx shadcn@latest add @glaze/composed-chart-card`
- Import: `import { ComposedChartCard } from '@/components/cards/composed-chart-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/composed-chart-card.json

## Usage

```tsx
import { ComposedChartCard } from '@/components/cards/composed-chart-card'

export function Example() {
  return (
    <ComposedChartCard
      tone="white"
      title="Revenue and gross margin"
      delta="+3.2pt"
      xKey="q"
      leftYTickFormatter={(v) => `$${v}K`}
      rightYTickFormatter={(v) => `${v}%`}
      data={[
        { q: 'Q1', ent: 210, pro: 100, rate: 66 },
        { q: 'Q2', ent: 248, pro: 117, rate: 69 },
        { q: 'Q3', ent: 282, pro: 130, rate: 71 },
        { q: 'Q4', ent: 318, pro: 145, rate: 74 },
      ]}
      series={[
        { type: 'bar', dataKey: 'ent', label: 'Enterprise', hue: 'periwinkle', yAxisId: 'left', stackId: 's', unit: 'K' },
        { type: 'bar', dataKey: 'pro', label: 'Pro', hue: 'sky', yAxisId: 'left', stackId: 's', unit: 'K' },
        { type: 'line', dataKey: 'rate', label: 'Gross margin', hue: 'coral', yAxisId: 'right', unit: '%' },
      ]}
    />
  )
}
```

## Props

### ComposedChartCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (data range or metric definition) |
| `delta?` | `string` | — | Single-metric change pill in the top-right corner (common at L size) |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of the change pill |
| `highlights?` | `ComposedChartHighlight[]` | — | Multi-metric summary in the top-right corner (common at F size) |
| `data` | `readonly object[]` | — | Chart data |
| `xKey` | `string` | — | X-axis field key |
| `series` | `ComposedSeries[]` | — | Bar/area/line series config |
| `leftYTickFormatter?` | `(value: unknown) => string` | — | Left Y-axis tick formatter |
| `rightYTickFormatter?` | `(value: unknown) => string` | — | Right Y-axis tick formatter |

### Types

**`ComposedChartHighlight`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Metric name |
| `value` | `string` | Yes | Metric value |
| `hue` | `Hue` | No | Value accent hue |

## Built from

- UI components: [composed-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/composed-chart.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
