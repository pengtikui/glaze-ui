# SalesForecastCard

> Sales Forecast (L47) — Quota line · closed, committed and possible deals stacked · gap

- Install: `npx shadcn@latest add @glaze/sales-forecast-card`
- Import: `import { SalesForecastCard } from '@/components/cards/sales-forecast-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sales-forecast-card.json

## Usage

```tsx
import { SalesForecastCard } from '@/components/cards/sales-forecast-card'

export function Example() {
  return (
    <SalesForecastCard
      title="East region forecast"
      period="Q4"
      quota={3600000}
      layers={[
        { label: 'Closed', amount: 1860000, deals: 14 },
        { label: 'Committed', amount: 1120000, deals: 6 },
        { label: 'Possible', amount: 940000, deals: 9 },
      ]}
    />
  )
}
```

## Props

### SalesForecastCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `period?` | `string` | — | Period the quota covers |
| `quota` | `number` | — | Amount to reach in the period |
| `layers` | `SalesForecastLayer[]` | — | Layers from certain to possible; each one is stacked on the ones before it |
| `defaultLayer?` | `number` | `1` | Index of the last layer counted in the forecast at first |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `onLayerChange?` | `(index: number) => void` | — | Called with the index of the last counted layer when another one is picked |

### Types

**`SalesForecastLayer`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `amount` | `number` | Yes | — |
| `deals` | `number` | No | Number of deals in the layer, not shown in `t` |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
