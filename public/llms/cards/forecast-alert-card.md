# ForecastAlertCard

> Quota Forecast Alert (W42) — Usage summary · alert pill · dashed forecast curve and quota threshold line

- Install: `npx shadcn@latest add @glaze/forecast-alert-card`
- Import: `import { ForecastAlertCard } from '@/components/cards/forecast-alert-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/forecast-alert-card.json

## Usage

```tsx
import { ForecastAlertCard } from '@/components/cards/forecast-alert-card'

export function Example() {
  return (
    <ForecastAlertCard
      title="API quota"
      usageText="78.4K / 100K calls"
      alertLabel="Over limit in ~5 days"
      limit={100}
      todayPoint="Dec 20"
      data={[
        { label: 'Dec 10', actual: 32 },
        { label: 'Dec 15', actual: 54 },
        { label: 'Dec 20', actual: 78.4, forecast: 78.4 },
        { label: 'Dec 25', forecast: 102 },
        { label: 'Dec 30', forecast: 126 },
      ]}
    />
  )
}
```

## Props

### ForecastAlertCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `usageText` | `string` | — | Current usage summary, e.g. "82.4 / 100 GB" |
| `alertLabel` | `string` | — | Forecast alert pill text, e.g. "Over limit in 6 days" |
| `status?` | `Status` | `'warning'` | Status color of the alert pill |
| `data` | `ForecastAlertPoint[]` | — | Trend and forecast series |
| `limit` | `number` | — | Quota limit line |
| `todayPoint?` | `string` | — | Forecast start point (matches data.label) |
| `hue?` | `Hue` | `'peach'` | Color of the dashed forecast line |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`ForecastAlertPoint`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `actual` | `number` | No |
| `forecast` | `number` | No |

## Built from

- UI components: [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
