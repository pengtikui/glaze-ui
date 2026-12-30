# WarehousePickingPage

> Page 48 · Warehouse Picking — Pick an order along its route and confirm each item by scan.

- Large bin codes with a route map
- Confirm by scan or by hand
- Report a shortage and move on

- Install: `npx shadcn@latest add @glaze/page-warehouse-picking`
- Import: `import { WarehousePickingPage } from '@/components/pages/warehouse-picking-page'`
- Category: commerce
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/warehouse-picking?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-warehouse-picking.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { WarehousePickingPage } from '@/components/pages/warehouse-picking-page'

export default function Page() {
  return <WarehousePickingPage />
}
```

## Built from

- UI components: [alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md), [barcode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/barcode.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [key-value-list](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`, `motion`
