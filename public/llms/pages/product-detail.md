# ProductDetailPage

> Page 22 · Product Detail — Product pictures, variants, reviews, and related items.

- Stock follows color and size
- Reviews filtered by stars
- Cart drawer with a live count

- Install: `npx shadcn@latest add @glaze/page-product-detail`
- Import: `import { ProductDetailPage } from '@/components/pages/product-detail-page'`
- Category: commerce
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/product-detail?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-product-detail.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { ProductDetailPage } from '@/components/pages/product-detail-page'

export default function Page() {
  return <ProductDetailPage />
}
```

## Built from

- Blocks: [commerce-product-detail-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/commerce-product-detail-block.md), [commerce-product-reviews-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/commerce-product-reviews-block.md)
- Cards: [cart-summary-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/cart-summary-card.md), [product-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/product-card.md)
- UI components: [breadcrumb](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/breadcrumb.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [count-badge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
