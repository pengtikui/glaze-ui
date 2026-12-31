# LineTrendCard

> Line Trend & Target (W2) — Dual-line comparison or target reference line · status pill

- Install: `npx shadcn@latest add @glaze/line-trend-card`
- Import: `import { LineTrendCard } from '@/components/cards/line-trend-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/line-trend-card.json

## Usage

```tsx
import { LineTrendCard } from '@/components/cards/line-trend-card'

export function Example() {
  return (
    <LineTrendCard
      tone="white"
      title="API P99 latency"
      currentValue="18 ms"
      targetValue={25}
      targetLabel="SLA limit"
      status="normal"
      statusLabel="Within SLA"
      xKey="t"
      data={[
        { t: '08:00', p99: 16, p50: 7 },
        { t: '10:00', p99: 22, p50: 9 },
        { t: '12:00', p99: 24, p50: 10 },
        { t: '14:00', p99: 19, p50: 8 },
        { t: '16:00', p99: 18, p50: 8 },
      ]}
      series={[
        { dataKey: 'p99', label: 'P99 latency', hue: 'periwinkle', unit: 'ms' },
        { dataKey: 'p50', label: 'P50 latency', hue: 'aqua', unit: 'ms', dashed: true },
      ]}
    />
  )
}
```

## Props

### LineTrendCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `currentValue?` | `string` | — | Current main value (common in target line mode) |
| `data` | `readonly object[]` | — | Structured data array |
| `xKey` | `string` | — | X-axis field key |
| `series` | `LineSeries[]` | — | Line series config (solid/dashed multi-series comparison) |
| `legends?` | `LineTrendLegend[]` | — | Optional custom legend with current values in the top-right corner (two-line comparison mode) |
| `targetValue?` | `number` | — | Optional horizontal target line value |
| `targetLabel?` | `string` | `'Target'` | Target line label |
| `status?` | `Status` | `'normal'` | Semantic status of meeting the target |
| `statusLabel?` | `string` | — | Status pill text |
| `showDots?` | `boolean` | — | Whether to show data points |
| `showYAxis?` | `boolean` | — | Whether to show the Y axis |

### Types

**`LineTrendLegend`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Series name |
| `current` | `string` | Yes | Current value |
| `hue` | `Hue` | Yes | Series hue |

## Built from

- UI components: [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
