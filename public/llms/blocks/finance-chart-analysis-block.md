# FinanceChartAnalysisBlock

> Candlestick Analysis — A dark candlestick chart with averages, volume and price alerts.

- Draggable alert lines
- Moving averages
- Symbol switcher

- Install: `npx shadcn@latest add @glaze/finance-chart-analysis-block`
- Import: `import { FinanceChartAnalysisBlock } from '@/components/blocks/finance-chart-analysis-block'`
- Category: finance
- Preview route on the docs site: `/view/blocks/finance-chart-analysis-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/finance-chart-analysis-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FinanceChartAnalysisBlock } from '@/components/blocks/finance-chart-analysis-block'

export function Example() {
  return <FinanceChartAnalysisBlock />
}
```

## Props

### FinanceChartAnalysisBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `symbols?` | `ChartSymbol[]` | `DEFAULT_SYMBOLS` | Symbols in the tab strip, each with its candles per interval |
| `defaultSymbol?` | `string` | `symbols[0]?.code` | Symbol shown first |
| `alerts?` | `Record<string, number[]>` | — | Alert prices keyed by symbol code; pass it together with onAlertsChange to control them |
| `defaultAlerts?` | `Record<string, number[]>` | — | Alert prices the block starts with when it manages them itself |
| `onAlertsChange?` | `( alerts: Record<string, number[]>, eventDetails: FinanceChartAnalysisBlockChangeEventDetails, ) => void` | — | Called with the alert prices of every symbol when one is added, moved, or removed |

### Types

**`ChartSymbol`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | Yes | Ticker code; identifies the symbol |
| `name` | `string` | Yes | Display name |
| `candles` | `Record<ChartInterval, CandlestickPoint[]>` | Yes | Candles per interval, oldest first; the last one is the current price |

- `FinanceChartAnalysisBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'drag' \| 'keyboard'>`
- `ChartInterval` = `'hour' \| 'day' \| 'week'`

## Built from

- UI components: [candlestick-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/candlestick-chart.md), [menubar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menubar.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toolbar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toolbar.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
