# AnalyticsFinancialReportBlock

> Financial P&L & Flow Report — Quarterly P&L waterfall, revenue Sankey flow, and cost treemap breakdown.

- Quarter selector updates all four financial views
- Revenue-to-net-income waterfall bridge and Sankey flow
- Cost structure treemap with one-click export

- Install: `npx shadcn@latest add @glaze/analytics-financial-report-block`
- Import: `import { AnalyticsFinancialReportBlock } from '@/components/blocks/analytics-financial-report-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/analytics-financial-report-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/analytics-financial-report-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AnalyticsFinancialReportBlock } from '@/components/blocks/analytics-financial-report-block'

export function Example() {
  return <AnalyticsFinancialReportBlock />
}
```

## Props

### AnalyticsFinancialReportBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Quarterly financials'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (fiscal year and currency basis) |
| `fiscalYear?` | `string` | `'FY2026'` | Fiscal year label |
| `defaultQuarter?` | `FinancialQuarter` | `'Q3'` | Quarter selected by default |
| `dataByQuarter?` | `Partial<Record<FinancialQuarter, FinancialQuarterDataset>>` | — | Financial report datasets overridden per quarter |
| `onQuarterChange?` | `(quarter: FinancialQuarter) => void` | — | Called with the quarter when another one is picked |
| `onExport?` | `(quarter: FinancialQuarter) => void` | — | Called with the quarter on screen when the export button is clicked |

### Types

**`FinancialQuarterDataset`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kpis` | `{ label: string; value: string; delta: string; status: Status; sub?: string }[]` | Yes | The 4 key financial metrics at the top |
| `waterfallDelta` | `string` | Yes | Profit bridge change description |
| `waterfallStatus` | `Status` | Yes | Profit bridge status semantics |
| `waterfall` | `WaterfallItem[]` | Yes | Profit bridge waterfall chart data |
| `costTotal` | `string` | Yes | Displayed total of costs and expenses |
| `costs` | `TreemapNode[]` | Yes | Cost breakdown treemap data |
| `sankeyTotalLabel` | `string` | Yes | Revenue flow summary label |
| `sankeyNodes` | `SankeyNodeData[]` | Yes | Sankey chart nodes |
| `sankeyLinks` | `SankeyLinkData[]` | Yes | Sankey chart links |

- `FinancialQuarter` = `'Q1' \| 'Q2' \| 'Q3' \| 'Q4'`

## Built from

- Cards: [kpi-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kpi-strip-card.md), [sankey-flow-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/sankey-flow-card.md), [treemap-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/treemap-card.md), [waterfall-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/waterfall-chart-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [sankey-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sankey-chart.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [treemap-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/treemap-chart.md), [waterfall-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/waterfall-chart.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
