# PortfolioSummaryCard

> Portfolio Summary (W36) — Total equity · PnL pill and return rate · timeframe switcher · NAV area chart

- Install: `npx shadcn@latest add @glaze/portfolio-summary-card`
- Import: `import { PortfolioSummaryCard } from '@/components/cards/portfolio-summary-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/portfolio-summary-card.json

## Usage

```tsx
import { PortfolioSummaryCard } from '@/components/cards/portfolio-summary-card'

export function Example() {
  return (
    <PortfolioSummaryCard
      tone="periwinkle"
      title="Total balance"
      defaultPeriod="day"
      stats={[
        { label: 'Holdings', value: '1,024,300.00' },
        { label: 'Buying power', value: '262,130.52' },
      ]}
      periods={[
        {
          id: 'day',
          label: '1D',
          total: '1,286,430.52',
          pnl: '+12,480.36',
          pnlPct: '+0.98%',
          trend: 'up',
          pnlLabel: 'P&L today',
          points: [
            1273950, 1276420, 1275180, 1278640, 1281300, 1279860, 1282540, 1284910, 1283370,
            1285220, 1286430,
          ],
        },
        {
          id: 'week',
          label: '1W',
          total: '1,286,430.52',
          pnl: '+28,915.20',
          pnlPct: '+2.30%',
          trend: 'up',
          pnlLabel: 'P&L this week',
          points: [1257515, 1264280, 1260930, 1271640, 1273950, 1286430],
        },
        {
          id: 'month',
          label: '1M',
          total: '1,286,430.52',
          pnl: '-18,642.75',
          pnlPct: '-1.43%',
          trend: 'down',
          pnlLabel: 'P&L this month',
          points: [
            1305073, 1311840, 1298620, 1302450, 1287310, 1271960, 1264280, 1258740, 1269530,
            1262180, 1273950, 1286430,
          ],
        },
        {
          id: 'year',
          label: '1Y',
          total: '1,286,430.52',
          pnl: '+186,204.18',
          pnlPct: '+16.92%',
          trend: 'up',
          pnlLabel: 'P&L YTD',
          points: [
            1100226, 1118400, 1096750, 1142380, 1175900, 1168240, 1214660, 1249870, 1305073,
            1262180, 1286430,
          ],
        },
      ]}
    />
  )
}
```

## Props

### PortfolioSummaryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card, also the name of the chart |
| `periods` | `PortfolioSummaryPeriod[]` | — | Switchable periods with their figures and chart points |
| `defaultPeriod?` | `string` | — | `id` of the initially selected period; defaults to the first one. |
| `currency?` | `string` | `'$'` | Currency sign shown before the total. |
| `stats?` | `PortfolioSummaryStat[]` | — | Up to two period-independent sub stats (e.g. position value / available cash). |
| `onPeriodChange?` | `(id: string) => void` | — | Fired when the user switches period. |

### Types

**`PortfolioSummaryPeriod`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | Short segmented-control label (e.g. D / W / M / Y). |
| `total` | `string` | Yes | Pre-formatted total assets at the end of the period, without currency sign. |
| `pnl` | `string` | Yes | Pre-formatted signed profit & loss for the period (e.g. `+12,480.36`). |
| `pnlPct` | `string` | Yes | Pre-formatted signed return (e.g. `+0.98%`). |
| `trend` | `'up' \| 'down' \| 'flat'` | Yes | Coloured through `TREND_HUES` (red up, green down by default); flat is neutral. |
| `points` | `number[]` | Yes | Net asset value series for the period; the chart is auto-scaled to its min / max. |
| `pnlLabel` | `string` | No | Caption after the P&L figures (e.g. "Today's P&L"). |

**`PortfolioSummaryStat`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `string` | Yes |

## Built from

- UI components: [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [spark-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/spark-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/finance`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
