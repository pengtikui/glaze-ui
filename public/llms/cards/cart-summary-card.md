# CartSummaryCard

> Cart Summary (T29) — Products and quantities · shipping · total · checkout button

- Install: `npx shadcn@latest add @glaze/cart-summary-card`
- Import: `import { CartSummaryCard } from '@/components/cards/cart-summary-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/cart-summary-card.json

## Usage

```tsx
import { CartSummaryCard } from '@/components/cards/cart-summary-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CartSummaryCard
      items={[
        { id: 'mug', name: 'Stoneware mug', variant: 'Off-white', price: 68, quantity: 2 },
        { id: 'tea', name: 'Osmanthus oolong', variant: '100 g', price: 86, quantity: 1 },
        { id: 'tray', name: 'Walnut tray', variant: 'Medium', price: 129, quantity: 1 },
      ]}
      freeShippingFrom={399}
      shipping={12}
      onCheckout={() => toast({ title: 'Order created', status: 'normal' })}
    />
  )
}
```

## Props

### CartSummaryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Cart'` | Heading of the card |
| `items` | `CartItem[]` | — | Products in the cart; setting a quantity to 0 removes the line |
| `currency?` | `string` | `'$'` | Currency sign shown before amounts |
| `freeShippingFrom?` | `number` | — | Order value from which shipping is free |
| `shipping?` | `number` | `0` | Shipping cost below that value |
| `onItemsChange?` | `(items: CartItem[]) => void` | — | Called with the new list when a quantity changes or a line is removed |
| `onCheckout?` | `(items: CartItem[]) => void` | — | Called with the cart lines when the checkout button is clicked |

### Types

**`CartItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `variant` | `string` | No | Size, color or other variant |
| `price` | `number` | Yes | — |
| `quantity` | `number` | Yes | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
