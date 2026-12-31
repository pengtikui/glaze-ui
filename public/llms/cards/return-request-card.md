# ReturnRequestCard

> Return Request (L56) — Pick items and quantity · reason · refund amount

- Install: `npx shadcn@latest add @glaze/return-request-card`
- Import: `import { ReturnRequestCard } from '@/components/cards/return-request-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/return-request-card.json

## Usage

```tsx
import ScarfIcon from 'kubai-icons-react/icons/scarf'
import ShirtIcon from 'kubai-icons-react/icons/shirt'
import SockIcon from 'kubai-icons-react/icons/sock'
import { ReturnRequestCard } from '@/components/cards/return-request-card'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ReturnRequestCard
      orderNo="20261014-3382"
      defaultPicked={['shirt']}
      shipping={10}
      items={[
        { id: 'shirt', name: 'Linen shirt', variant: 'Off-white, M', price: 259, quantity: 1, picture: <FeatureIcon hue="sky" size="md"><ShirtIcon /></FeatureIcon> },
        { id: 'sock', name: 'Wool socks', variant: 'Charcoal', price: 39, quantity: 3, picture: <FeatureIcon hue="peach" size="md"><SockIcon /></FeatureIcon> },
        { id: 'scarf', name: 'Checked scarf', variant: 'Burgundy', price: 189, quantity: 1, picture: <FeatureIcon hue="rose" size="md"><ScarfIcon /></FeatureIcon> },
      ]}
      reasons={['Wrong size', 'Color is off', 'Faulty', 'Changed my mind']}
      onSubmit={({ refund }) => toast({ title: `$${refund} refund under review`, status: 'normal' })}
    />
  )
}
```

## Props

### ReturnRequestCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orderNo` | `string` | — | Order the items belong to |
| `items` | `ReturnableItem[]` | — | Items that can still be sent back |
| `reasons` | `string[]` | — | Reasons to choose from |
| `defaultPicked?` | `string[]` | `[]` | Ids of the items picked at first |
| `shipping?` | `number` | `0` | Return shipping taken off the refund |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `onSubmit?` | `(request: ReturnRequest) => void` | — | Called with the request when it is submitted |

### Types

**`ReturnableItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `variant` | `string` | No | — |
| `price` | `number` | Yes | Price paid per piece |
| `quantity` | `number` | Yes | Pieces that can be returned |
| `picture` | `React.ReactNode` | No | Picture of the item |

**`ReturnRequest`**

| Field | Type | Required |
| --- | --- | --- |
| `items` | `{ id: string; quantity: number }[]` | Yes |
| `reason` | `string` | Yes |
| `refund` | `number` | Yes |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
