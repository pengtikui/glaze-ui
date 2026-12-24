# CommerceOrderFulfillmentBlock

> Order & Shipment Fulfillment — Multi-status order list synced with horizontal shipment tracking and a refund detail drawer.

- Segmented filter for shipping, transit, delivered, and after-sales
- Selecting an order syncs the shipment milestone tracker
- Drawer for order inspection and refund processing

- Install: `npx shadcn@latest add @glaze/commerce-order-fulfillment-block`
- Import: `import { CommerceOrderFulfillmentBlock } from '@/components/blocks/commerce-order-fulfillment-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/commerce-order-fulfillment-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/commerce-order-fulfillment-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CommerceOrderFulfillmentBlock } from '@/components/blocks/commerce-order-fulfillment-block'

export function Example() {
  return <CommerceOrderFulfillmentBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { CommerceOrderFulfillmentBlock, type FulfillmentOrder } from '@/components/blocks/commerce-order-fulfillment-block'

export function Example({ initialOrders }: { initialOrders: FulfillmentOrder[] }) {
  const [orders, setOrders] = React.useState(initialOrders)
  return (
    <CommerceOrderFulfillmentBlock
      orders={orders}
      onOrdersChange={setOrders}
    />
  )
}
```

## Props

### CommerceOrderFulfillmentBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Order fulfillment'` | Block title |
| `subtitle?` | `string` | — | Block subtitle |
| `orders?` | `FulfillmentOrder[]` | — | Orders in the list; pass it together with onOrdersChange to control the list |
| `defaultOrders?` | `FulfillmentOrder[]` | `DEFAULT_ORDERS` | Orders the list starts with when it manages them itself |
| `onOrdersChange?` | `(orders: FulfillmentOrder[], eventDetails: CommerceOrderFulfillmentBlockChangeEventDetails) => void` | — | Called with the next list when an address is saved or a refund is submitted |
| `onSelectOrder?` | `(order: FulfillmentOrder) => void` | — | Called when an order is selected |
| `onSaveAddress?` | `(orderId: string, address: string) => void` | — | Called with the order ID and the new address when a shipping address is saved |
| `onRefund?` | `(orderId: string, reason: string) => void` | — | Called when a refund or after-sales request is submitted |

### Types

**`FulfillmentOrderItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Product name |
| `spec` | `string` | Yes | Variant description |
| `qty` | `number` | Yes | Quantity |
| `price` | `number` | Yes | Unit price (CNY) |

**`FulfillmentOrder`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique order ID |
| `orderNo` | `string` | Yes | Tracking or order number |
| `customer` | `string` | Yes | Customer name |
| `phone` | `string` | Yes | Phone number |
| `address` | `string` | Yes | Shipping address |
| `carrier` | `string` | Yes | Carrier |
| `eta` | `string` | Yes | Estimated delivery time |
| `fulfillmentStatus` | `FulfillmentOrderStatus` | Yes | Order status |
| `createdAt` | `string` | Yes | Order time |
| `amount` | `number` | Yes | Amount paid (CNY) |
| `currentStep` | `number` | Yes | Index of the current shipping step |
| `steps` | `OrderTrackingStep[]` | Yes | Shipping tracking steps |
| `items` | `FulfillmentOrderItem[]` | Yes | Line items |
| `refundReason` | `string` | No | After-sales reason (shown on after-sales orders) |

- `CommerceOrderFulfillmentBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`
- `FulfillmentOrderStatus` = `'pending' \| 'shipping' \| 'delivered' \| 'aftersale'`
- `FulfillmentFilterTab` = `'all' \| FulfillmentOrderStatus`

## Built from

- Cards: [order-tracking-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/order-tracking-card.md)
- UI components: [barcode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/barcode.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [drawer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/drawer.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/field.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [separator](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/separator.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
