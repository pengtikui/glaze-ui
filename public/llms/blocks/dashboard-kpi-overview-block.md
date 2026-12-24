# DashboardKpiOverviewBlock

> Dashboard KPI Overview — Top-of-dashboard KPI card row with synchronized date range switching.

- One-click 7/30/90-day window refresh across all cards
- Embedded date range picker inside a Popover
- Drops cleanly into the top of any analytics dashboard

- Install: `npx shadcn@latest add @glaze/dashboard-kpi-overview-block`
- Import: `import { DashboardKpiOverviewBlock } from '@/components/blocks/dashboard-kpi-overview-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/dashboard-kpi-overview-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dashboard-kpi-overview-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { DashboardKpiOverviewBlock } from '@/components/blocks/dashboard-kpi-overview-block'

export function Example() {
  return <DashboardKpiOverviewBlock />
}
```

## Props

### DashboardKpiOverviewBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Key metrics'` | Block title |
| `subtitle?` | `string` | — | Subtitle (metric basis or data update time) |
| `rangeData?` | `Record<DashboardKpiRangeKey, DashboardKpiRangeData>` | `DEFAULT_RANGE_DATA` | Metric data per time window |
| `defaultRange?` | `DashboardKpiRangeKey` | `'30d'` | Time window selected by default |
| `defaultDateRange?` | `DateRange` | `DEFAULT_DATE_RANGE` | Date range selected by default |
| `onRangeChange?` | `(range: DashboardKpiRangeKey) => void` | — | Called when the time window changes |
| `onDateRangeChange?` | `(range: DateRange \| null) => void` | — | Called when the date range changes |
| `onExport?` | `(payload: { range: DashboardKpiRangeKey; dateRange: DateRange \| null }) => void` | — | Called when the export report button is clicked |

### Types

**`DashboardKpiRangeData`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `statusText` | `string` | Yes | Cluster status headline |
| `statusDesc` | `string` | Yes | Cluster status description |
| `mrr` | `string` | Yes | Recurring revenue value |
| `mrrDelta` | `string` | Yes | Recurring revenue change |
| `mrrPoints` | `number[]` | Yes | Recurring revenue sparkline series |
| `activeUsers` | `string` | Yes | Active team count |
| `throughputSummary` | `string` | Yes | Throughput summary |
| `throughputPoints` | `number[]` | Yes | Throughput area chart series |
| `axisLabels` | `string[]` | Yes | Throughput x-axis labels |
| `conversionRate` | `string` | No | Conversion rate (percentage value) |
| `p99Latency` | `string` | No | P99 latency (value in ms) |
| `npsScore` | `string` | No | NPS score |

- `DashboardKpiRangeKey` = `'7d' \| '30d' \| '90d'`

## Built from

- Cards: [area-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/area-trend-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md), [spark-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/spark-metric-card.md), [status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/status-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
