# CommerceCheckoutFlowBlock

> Checkout & Payment Flow — Cart quantity steppers, promo code redemption, invoicing, and multi-method payment.

- Live total calculation on item quantity and promo code changes
- Supports card, QR code, and bank transfer payment methods
- Generates an order confirmation receipt on submission

- Install: `npx shadcn@latest add @glaze/commerce-checkout-flow-block`
- Import: `import { CommerceCheckoutFlowBlock } from '@/components/blocks/commerce-checkout-flow-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/commerce-checkout-flow-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/commerce-checkout-flow-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CommerceCheckoutFlowBlock } from '@/components/blocks/commerce-checkout-flow-block'

export function Example() {
  return <CommerceCheckoutFlowBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { CommerceCheckoutFlowBlock, type CheckoutCartItem } from '@/components/blocks/commerce-checkout-flow-block'

export function Example({ initialItems }: { initialItems: CheckoutCartItem[] }) {
  const [items, setItems] = React.useState(initialItems)
  return (
    <CommerceCheckoutFlowBlock
      items={items}
      onItemsChange={setItems}
    />
  )
}
```

## Props

### CommerceCheckoutFlowBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Review and pay'` | Block title |
| `subtitle?` | `string` | — | Block subtitle |
| `items?` | `CheckoutCartItem[]` | — | Cart items; pass it together with onItemsChange to control the list |
| `defaultItems?` | `CheckoutCartItem[]` | `DEFAULT_ITEMS` | Cart items the block starts with when it manages the list itself |
| `onItemsChange?` | `(items: CheckoutCartItem[], eventDetails: CommerceCheckoutFlowBlockChangeEventDetails) => void` | — | Called with the next cart when a quantity changes or an item is removed or restored |
| `address?` | `CheckoutAddress` | — | Shipping and billing address; pass it together with onAddressChange to control the form |
| `defaultAddress?` | `CheckoutAddress` | `DEFAULT_ADDRESS` | Initial shipping and billing address |
| `onAddressChange?` | `(address: CheckoutAddress, eventDetails: CommerceCheckoutFlowBlockChangeEventDetails) => void` | — | Called with the next address when one of its fields is edited |
| `paymentMethod?` | `CheckoutPaymentMethod` | — | Selected payment method; pass it together with onPaymentMethodChange to control it |
| `defaultPaymentMethod?` | `CheckoutPaymentMethod` | `'card'` | Initial payment method |
| `onPaymentMethodChange?` | `( paymentMethod: CheckoutPaymentMethod, eventDetails: CommerceCheckoutFlowBlockChangeEventDetails, ) => void` | — | Called with the next payment method when another one is picked |
| `defaultCard?` | `CreditCardValue` | `DEFAULT_CARD` | Card details the card form starts with |
| `paymentUrl?` | `string` | — | Link encoded in the wallet payment QR code; built from the total when omitted |
| `taxRate?` | `number` | `0.06` | Tax rate (0–1), defaults to 0.06 |
| `promoCode?` | `string` | `'GLAZE20'` | Valid coupon code (defaults to `GLAZE20`, 20% off) |
| `promoDiscountRate?` | `number` | `0.2` | Coupon discount ratio (0–1), defaults to 0.2 |
| `onCheckout?` | `(payload: CheckoutOrderPayload) => void` | — | Called after the order is submitted |

### Types

**`CheckoutCartItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique item ID |
| `name` | `string` | Yes | Product or plan name |
| `spec` | `string` | Yes | Variant or billing period |
| `price` | `number` | Yes | Unit price (CNY) |
| `quantity` | `number` | Yes | Quantity |
| `hue` | `Hue` | Yes | Icon hue |

**`CheckoutAddress`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `recipient` | `string` | Yes | Recipient or contact |
| `phone` | `string` | Yes | Phone number in international form, such as `+14155550168` |
| `email` | `string` | Yes | Billing email |
| `street` | `string` | Yes | Shipping or invoice address |
| `note` | `string` | No | Order note or invoice title |

**`CheckoutOrderPayload`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderNo` | `string` | Yes | Generated order number |
| `items` | `CheckoutCartItem[]` | Yes | Line items |
| `address` | `CheckoutAddress` | Yes | Shipping and billing info |
| `paymentMethod` | `CheckoutPaymentMethod` | Yes | Selected payment method |
| `appliedPromo` | `string` | No | Applied coupon code |
| `subtotal` | `number` | Yes | Item subtotal |
| `discount` | `number` | Yes | Discount amount |
| `tax` | `number` | Yes | Tax amount |
| `total` | `number` | Yes | Total paid |

- `CommerceCheckoutFlowBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'input-change' \| 'none'>`
- `CheckoutPaymentMethod` = `'card' \| 'digital' \| 'wire'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [credit-card-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/credit-card-field.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [phone-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/phone-field.md), [qr-code](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/qr-code.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [separator](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/separator.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@base-ui/react`, `@phosphor-icons/react`, `cn`, `kubai-icons-react`
