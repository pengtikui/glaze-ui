# InventoryPage

> Page 25 · Inventory — Stock across warehouses, movements, and restocking.

- Filter by warehouse and stock level
- Safety stock line and days left
- Orders count as incoming stock

- Install: `npx shadcn@latest add @glaze/page-inventory`
- Import: `import { InventoryPage } from '@/components/pages/inventory-page'`
- Category: commerce
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: flows inside your page frame
- Preview route on the docs site: `/view/pages/inventory?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-inventory.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { InventoryPage } from '@/components/pages/inventory-page'

export default function Page() {
  return <InventoryPage />
}
```

## Built from

- Cards: [kpi-strip-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/kpi-strip-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [line-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/line-chart.md), [meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
