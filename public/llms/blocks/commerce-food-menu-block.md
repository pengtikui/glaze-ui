# CommerceFoodMenuBlock

> Food Menu — Dishes by category with a running order.

- Item counts on each category
- Steppers shared by the menu and the order
- Sold-out dishes cannot be added

- Install: `npx shadcn@latest add @glaze/commerce-food-menu-block`
- Import: `import { CommerceFoodMenuBlock } from '@/components/blocks/commerce-food-menu-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/commerce-food-menu-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/commerce-food-menu-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CommerceFoodMenuBlock } from '@/components/blocks/commerce-food-menu-block'

export function Example() {
  return <CommerceFoodMenuBlock />
}
```

## Props

### CommerceFoodMenuBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Willow Kitchen'` | Restaurant name |
| `subtitle?` | `string` | `'Dine in · Table 12'` | Table number or pickup method |
| `categories?` | `FoodCategory[]` | `DEFAULT_CATEGORIES` | Menu categories, each with its dishes |
| `cart?` | `Record<string, number>` | — | Quantity by dish ID; pass it together with onCartChange to control the cart |
| `defaultCart?` | `Record<string, number>` | `{ 'beef-noodles': 1, soda: 2 }` | Quantity by dish ID the cart starts with when the block manages it itself |
| `onCartChange?` | `(cart: Record<string, number>, eventDetails: CommerceFoodMenuBlockChangeEventDetails) => void` | — | Called with the next quantities when a dish is added or removed, or the order is placed |
| `currency?` | `string` | `'$'` | Currency symbol before every price |
| `onOrder?` | `(cart: Record<string, number>, total: number) => void` | — | Called with the quantities when the order is placed |

### Types

**`FoodCategory`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `label` | `string` | Yes | Name on the category tab |
| `dishes` | `FoodDish[]` | Yes | — |

**`FoodDish`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `note` | `string` | No | Main ingredients |
| `price` | `number` | Yes | — |
| `tag` | `string` | No | Short label such as a bestseller mark |
| `icon` | `React.ReactNode` | Yes | Icon element drawn in the dish thumbnail |
| `hue` | `Hue` | Yes | Background color of the thumbnail |
| `soldOut` | `boolean` | No | Dims the dish and hides its stepper |

- `CommerceFoodMenuBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [count-badge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
