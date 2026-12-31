# RecipeCard

> Recipe (T38) — Picture · servings that scale amounts · ingredients

- Install: `npx shadcn@latest add @glaze/recipe-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { RecipeCard } from '@/components/cards/recipe-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/recipe-card.json

## Usage

```tsx
import { RecipeCard } from '@/components/cards/recipe-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <RecipeCard
      picture={SCENES.dish}
      name="Soft egg salad"
      minutes={15}
      servings={2}
      ingredients={[
        { name: 'Eggs', amount: 2 },
        { name: 'Lettuce', amount: 150, unit: 'g' },
        { name: 'Cherry tomatoes', amount: 8 },
        { name: 'Sea salt' },
      ]}
    />
  )
}
```

## Props

### RecipeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `picture` | `string` | — | URL of the dish photo |
| `name` | `string` | — | Name of the dish |
| `minutes` | `number` | — | Cooking time in minutes |
| `servings` | `number` | — | Servings the amounts are written for |
| `ingredients` | `RecipeIngredient[]` | — | Ingredients to tick off, with amounts for the base servings |
| `onServingsChange?` | `(servings: number) => void` | — | Called with the new number of servings |

### Types

**`RecipeIngredient`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `amount` | `number` | No | Leave out for "to taste" |
| `unit` | `string` | No | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
