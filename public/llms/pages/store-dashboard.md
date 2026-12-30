# StoreDashboardPage

> Page 58 · Store Dashboard — The home page of a small stationery shop.

- Pick a figure to change the chart
- Pages for orders, products, and customers
- Clear to-dos in place

- Install: `npx shadcn@latest add @glaze/page-store-dashboard`
- Import: `import { StoreDashboardPage } from '@/components/pages/store-dashboard-page'`
- Category: dashboard
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/store-dashboard?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-store-dashboard.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { StoreDashboardPage } from '@/components/pages/store-dashboard-page'

export default function Page() {
  return <StoreDashboardPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [inline-edit](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/inline-edit.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
