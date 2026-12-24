# CommerceProductCatalogBlock

> Product & Inventory Catalog — Dual grid/table product catalog with inline price editing, publish toggles, and bulk actions.

- Switch between card grid and table layouts
- Edit product prices in place using InlineEdit
- Multi-selection opens a floating container bulk ActionBar

- Install: `npx shadcn@latest add @glaze/commerce-product-catalog-block`
- Import: `import { CommerceProductCatalogBlock } from '@/components/blocks/commerce-product-catalog-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/commerce-product-catalog-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/commerce-product-catalog-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CommerceProductCatalogBlock } from '@/components/blocks/commerce-product-catalog-block'

export function Example() {
  return <CommerceProductCatalogBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { CommerceProductCatalogBlock, type CatalogProduct } from '@/components/blocks/commerce-product-catalog-block'

export function Example({ initialProducts }: { initialProducts: CatalogProduct[] }) {
  const [products, setProducts] = React.useState(initialProducts)
  return (
    <CommerceProductCatalogBlock
      products={products}
      onProductsChange={setProducts}
    />
  )
}
```

## Props

### CommerceProductCatalogBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Products'` | Block title |
| `subtitle?` | `string` | — | Block subtitle (shows product and on-sale counts when omitted) |
| `products?` | `CatalogProduct[]` | — | Products in the catalog; pass it together with onProductsChange to control the list |
| `defaultProducts?` | `CatalogProduct[]` | `DEFAULT_PRODUCTS` | Products the catalog starts with when it manages the list itself |
| `onProductsChange?` | `( products: CatalogProduct[], eventDetails: CommerceProductCatalogBlockChangeEventDetails, ) => void` | — | Called with the next list when a price is edited or products are listed or unlisted |
| `defaultView?` | `'grid' \| 'table'` | `'grid'` | Initial view mode |
| `onPriceChange?` | `(productId: string, nextPrice: number) => void` | — | Called after a product's unit price changes |
| `onStatusChange?` | `(productIds: string[], active: boolean) => void` | — | Called when one or more products are listed or unlisted |

### Types

**`CatalogProduct`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique product ID |
| `sku` | `string` | Yes | SKU code |
| `name` | `string` | Yes | Product name |
| `category` | `string` | Yes | Category |
| `categoryHue` | `Hue` | Yes | Category label color |
| `price` | `number` | Yes | Unit sale price (CNY) |
| `stock` | `number` | Yes | Current stock count |
| `stockStatus` | `ProductStockStatus` | Yes | Stock status |
| `active` | `boolean` | Yes | Whether the product is listed for sale |
| `sales30d` | `number` | Yes | Sales in the last 30 days |
| `updatedAt` | `string` | Yes | Last updated time |

- `CommerceProductCatalogBlockChangeEventDetails` = `ChangeEventDetails< 'item-press' \| 'trigger-press' \| 'keyboard' \| 'input-blur' >` — `item-press` from switches and batch buttons; the other reasons come from the price editor
- `ProductStockStatus` = `'in_stock' \| 'low_stock' \| 'out_of_stock'`

## Built from

- UI components: [action-bar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [inline-edit](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/inline-edit.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
