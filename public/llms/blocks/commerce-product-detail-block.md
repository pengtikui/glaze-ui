# CommerceProductDetailBlock

> Product Detail — Gallery, color and size pickers, and add to cart.

- Switching color swaps the gallery
- Stock and sold-out states per size
- Collapsible specs, shipping, and returns

- Install: `npx shadcn@latest add @glaze/commerce-product-detail-block`
- Import: `import { CommerceProductDetailBlock } from '@/components/blocks/commerce-product-detail-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/commerce-product-detail-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/commerce-product-detail-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CommerceProductDetailBlock } from '@/components/blocks/commerce-product-detail-block'

export function Example() {
  return <CommerceProductDetailBlock />
}
```

## Props

### CommerceProductDetailBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `product?` | `ProductDetail` | `DEFAULT_PRODUCT` | Product shown on the page |
| `favorite?` | `boolean` | — | Whether the product is a favorite; pass it together with onFavoriteChange to control it |
| `defaultFavorite?` | `boolean` | `false` | Whether the product starts as a favorite when the block manages the state itself |
| `onFavoriteChange?` | `(favorite: boolean, eventDetails: CommerceProductDetailBlockChangeEventDetails) => void` | — | Called with the next state when the favorite button is pressed |
| `onAddToCart?` | `(selection: ProductSelection) => void` | — | Called with the chosen color, size and quantity when the add to cart button is pressed |

### Types

**`ProductDetail`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `price` | `string` | Yes | Formatted price |
| `originalPrice` | `string` | No | Formatted price before the discount |
| `rating` | `number` | Yes | — |
| `reviewCount` | `number` | Yes | — |
| `colors` | `ProductDetailColor[]` | Yes | — |
| `sizes` | `ProductDetailSize[]` | Yes | — |
| `sections` | `{ id: string; title: string; content: string }[]` | Yes | Collapsible sections below the purchase buttons |

**`ProductDetailColor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `images` | `string[]` | No | Pictures of this color; a drawn placeholder is shown without them |

**`ProductDetailSize`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | — |
| `stock` | `number` | Yes | Units left; 0 disables the size |

**`ProductSelection`**

| Field | Type | Required |
| --- | --- | --- |
| `color` | `ProductDetailColor` | Yes |
| `size` | `ProductDetailSize` | Yes |
| `quantity` | `number` | Yes |

- `CommerceProductDetailBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
