# YearReviewPage

> Page 49 · Year in Review — A year of reading in days, books, and hours.

- All 365 days, with a filter for each state
- Reading by month, genre, and hour
- An image to share and save

- Install: `npx shadcn@latest add @glaze/page-year-review`
- Import: `import { YearReviewPage } from '@/components/pages/year-review-page'`
- Category: life
- Color mode and palette: expressive / `pastel-bento` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/year-review?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-year-review.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { YearReviewPage } from '@/components/pages/year-review-page'

export default function Page() {
  return <YearReviewPage />
}
```

## Built from

- Cards: [bar-trend-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bar-trend-card.md), [book-quote-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/book-quote-card.md), [donut-chart-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/donut-chart-card.md), [hero-metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/hero-metric-card.md), [ring-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ring-card.md), [streak-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/streak-card.md), [year-pixels-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/year-pixels-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`
