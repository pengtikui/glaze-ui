# SqlConsolePage

> Page 31 · SQL Console — Schema tree, SQL editor, result table, and chart.

- Run with ⌘↵ and keep a history
- Switch the result to a chart
- Export as CSV

- Install: `npx shadcn@latest add @glaze/page-sql-console`
- Import: `import { SqlConsolePage } from '@/components/pages/sql-console-page'`
- Category: ops
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/sql-console?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-sql-console.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { SqlConsolePage } from '@/components/pages/sql-console-page'

export default function Page() {
  return <SqlConsolePage />
}
```

## Built from

- UI components: [alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md), [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [kbd](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/kbd.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [tree-view](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
