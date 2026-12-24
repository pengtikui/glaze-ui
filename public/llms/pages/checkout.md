# CheckoutPage

> Page 23 · Checkout — Address, shipping, payment, and order summary.

- Shipping and coupons update the total
- Bank card validation
- Delivery progress after payment

- Install: `npx shadcn@latest add @glaze/page-checkout`
- Import: `import { CheckoutPage } from '@/components/pages/checkout-page'`
- Category: commerce
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/checkout?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-checkout.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { CheckoutPage } from '@/components/pages/checkout-page'

export default function Page() {
  return <CheckoutPage />
}
```

## Built from

- Cards: [order-tracking-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/order-tracking-card.md)
- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [collapsible](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/collapsible.md), [credit-card-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/credit-card-field.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [radio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio.md), [radio-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
