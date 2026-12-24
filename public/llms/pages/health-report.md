# HealthReportPage

> Page 30 · Weekly Health Report — A week of steps, sleep, heart rate, and exercise.

- Compared with the week before
- Stacked sleep stages
- Run splits and habits

- Install: `npx shadcn@latest add @glaze/page-health-report`
- Import: `import { HealthReportPage } from '@/components/pages/health-report-page'`
- Category: life
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/health-report?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-health-report.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { HealthReportPage } from '@/components/pages/health-report-page'

export default function Page() {
  return <HealthReportPage />
}
```

## Built from

- Cards: [blood-pressure-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/blood-pressure-card.md), [habit-tracker-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/habit-tracker-card.md), [nutrition-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/nutrition-card.md), [run-splits-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/run-splits-card.md)
- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
