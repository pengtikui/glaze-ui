# KioskOrderPage

> Page 37 · Self-Order Kiosk — Touchscreen ordering in a restaurant, from menu to pickup number.

- A color per category, photos for signature dishes
- Large buttons for size and extras
- Pickup number that counts down to the next guest

- Install: `npx shadcn@latest add @glaze/page-kiosk-order`
- Import: `import { KioskOrderPage } from '@/components/pages/kiosk-order-page'`
- Category: commerce
- Color mode and palette: expressive / `warm-editorial` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/kiosk-order?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-kiosk-order.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { KioskOrderPage } from '@/components/pages/kiosk-order-page'

export default function Page() {
  return <KioskOrderPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
