# AnalyticsDemoPage

> Page 13 · SaaS Revenue & Finance — Revenue overview, growth cohorts, P&L flow reports, and product billing analytics.

- Four views: Overview, Growth & Cohorts, P&L Flow, and Product & Billing
- Quarter selector dynamically updates KPIs, bullet charts, and NPS
- Includes cohort retention, A/B experiments, waterfall, and Sankey flow

- Install: `npx shadcn@latest add @glaze/page-analytics`
- Import: `import { AnalyticsDemoPage } from '@/components/pages/analytics-demo'`
- Category: dashboard
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/analytics?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-analytics.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { AnalyticsDemoPage } from '@/components/pages/analytics-demo'

export default function Page() {
  return <AnalyticsDemoPage />
}
```

## Built from

- Blocks: [analytics-financial-report-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/analytics-financial-report-block.md), [analytics-growth-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/analytics-growth-block.md), [billing-usage-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/billing-usage-block.md), [commerce-product-catalog-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/commerce-product-catalog-block.md)
- Cards: [budget-meter-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/budget-meter-card.md), [bullet-target-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bullet-target-card.md), [composed-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/composed-chart-card.md), [distribution-bar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/distribution-bar-card.md), [funnel-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/funnel-card.md), [globe-visitors-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/globe-visitors-card.md), [grouped-bar-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/grouped-bar-chart-card.md), [interactive-analytics-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/interactive-analytics-card.md), [kpi-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kpi-strip-card.md), [leaderboard-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/leaderboard-card.md), [line-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/line-trend-card.md), [metric-comparison-table-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-comparison-table-card.md), [multi-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/multi-metric-card.md), [nps-score-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/nps-score-card.md), [pricing-plans-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/pricing-plans-card.md), [quote-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/quote-card.md), [rating-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/rating-card.md), [spark-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/spark-metric-card.md)
- UI components: [bullet-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [quarter-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/quarter-picker.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
