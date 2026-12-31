# ProductCard

> Product (T28) — Picture · color options · price and rating · favorite · add to cart

- Install: `npx shadcn@latest add @glaze/product-card`
- Import: `import { ProductCard } from '@/components/cards/product-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/product-card.json

## Usage

```tsx
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import { ProductCard } from '@/components/cards/product-card'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ProductCard
      name="Noise-canceling headphones"
      price="$249"
      originalPrice="$299"
      rating={{ score: 4.8, count: '2,304' }}
      colors={[
        { name: 'Mist blue', hue: 'sky', media: <FeatureIcon hue="sky" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
        { name: 'Apricot', hue: 'peach', media: <FeatureIcon hue="peach" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
        { name: 'Sage', hue: 'mint', media: <FeatureIcon hue="mint" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
      ]}
      onAddToCart={(color) => toast({ title: `Added to cart: ${color.name}`, status: 'normal' })}
    />
  )
}
```

## Props

### ProductCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Name of the product |
| `price` | `string` | — | Price with its currency |
| `originalPrice?` | `string` | — | Price before the discount |
| `rating?` | `{ score: number; count: string }` | — | Average score and number of reviews |
| `colors` | `ProductColor[]` | — | Picture per color; the area behind it follows the color |
| `onAddToCart?` | `(color: ProductColor) => void` | — | Called with the selected color when the add to cart button is clicked |
| `onFavoriteChange?` | `(favorite: boolean) => void` | — | Called with the new state when the favorite button is toggled |

### Types

**`ProductColor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `media` | `React.ReactNode` | Yes | Photo or illustration of the product in this color |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
