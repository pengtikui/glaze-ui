# DashboardPeriodReportBlock

> Period Report — A print-style revenue report by week, month, quarter or year.

- Four period types
- Compared with the previous period
- Print

- Install: `npx shadcn@latest add @glaze/dashboard-period-report-block`
- Import: `import { DashboardPeriodReportBlock } from '@/components/blocks/dashboard-period-report-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/dashboard-period-report-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/dashboard-period-report-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { DashboardPeriodReportBlock } from '@/components/blocks/dashboard-period-report-block'

export function Example() {
  return <DashboardPeriodReportBlock />
}
```

## Props

### DashboardPeriodReportBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `company?` | `string` | `'Hillside Coffee'` | Name printed in the masthead |
| `defaultPeriod?` | `ReportPeriod` | `'month'` | Period selected at first |
| `defaultDate?` | `Date` | `new Date(2026, 10, 18)` | A day inside the period shown at first |
| `lines?` | `{ name: string; share: number }[]` | `DEFAULT_LINES` | Product lines and their share of revenue; shares add up to 1 |
| `getReport?` | `(period: ReportPeriod, date: Date) => PeriodReport` | `sampleReport` | Numbers of a period; replace it with your own query |
| `currency?` | `string` | `'$'` | Currency symbol before every amount |
| `onPeriodChange?` | `(period: ReportPeriod, date: Date) => void` | — | Called with the period and a day inside it when the reader picks another period or date |
| `onPrint?` | `(period: ReportPeriod, date: Date) => void` | — | Called with the period and date when the print button is pressed |

### Types

**`PeriodReport`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `points` | `{ label: string; revenue: number; previous: number }[]` | Yes | Revenue of each part of the period, next to the same part of the period before |
| `orders` | `number` | Yes | Orders in the period |
| `previousOrders` | `number` | Yes | Orders in the period before |

- `ReportPeriod` = `'week' \| 'month' \| 'quarter' \| 'year'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/chart.md), [month-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/month-picker.md), [quarter-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/quarter-picker.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [week-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/week-picker.md), [year-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/year-picker.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `date-fns`, `recharts`
