# ControlChartCard

> Control Chart (W82) — Measurements · control limits · points out of limits

- Install: `npx shadcn@latest add @glaze/control-chart-card`
- Import: `import { ControlChartCard } from '@/components/cards/control-chart-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: industry
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/control-chart-card.json

## Usage

```tsx
import { ControlChartCard } from '@/components/cards/control-chart-card'

const VALUES = [12.01, 11.98, 12.03, 12.0, 11.96, 12.02, 12.05, 12.01, 11.97, 12.04, 12.06, 12.11, 12.03, 11.99, 12.0, 11.95, 12.02, 12.04]

export function Example() {
  return (
    <ControlChartCard
      title="Bearing diameter"
      unit="mm"
      target={12}
      limits={[11.92, 12.08]}
      samples={VALUES.map((value, i) => ({ label: `${8 + Math.floor(i / 2)}:${i % 2 ? '30' : '00'}`, value }))}
    />
  )
}
```

## Props

### ControlChartCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | What is measured |
| `unit?` | `string` | — | Unit of the measurements |
| `samples` | `ControlChartSample[]` | — | Measurements in order |
| `target` | `number` | — | Value the process aims for |
| `limits` | `[lower: number, upper: number]` | — | Lower and upper control limit |
| `digits?` | `number` | `2` | Decimal places of the values |

### Types

**`ControlChartSample`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Time or batch of the sample |
| `value` | `number` | Yes | — |

## Built from

- UI components: [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
