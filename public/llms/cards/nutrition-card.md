# NutritionCard

> Nutrition (T25) — Calories left · protein, carbs, and fat · meals of the day

- Install: `npx shadcn@latest add @glaze/nutrition-card`
- Import: `import { NutritionCard } from '@/components/cards/nutrition-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/nutrition-card.json

## Usage

```tsx
import { NutritionCard } from '@/components/cards/nutrition-card'

export function Example() {
  return (
    <NutritionCard
      calories={1320}
      goal={1900}
      nutrients={[
        { label: 'Protein', value: 72, goal: 110, hue: 'accent' },
        { label: 'Carbs', value: 148, goal: 210, hue: 'peach' },
        { label: 'Fat', value: 41, goal: 60, hue: 'aqua' },
      ]}
      meals={[
        { name: 'Breakfast', items: 'Oatmeal, boiled eggs', calories: 410 },
        { name: 'Lunch', items: 'Chicken salad, whole wheat bread', calories: 620 },
        { name: 'Snack', items: 'Apple, mixed nuts', calories: 290 },
      ]}
    />
  )
}
```

## Props

### NutritionCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Today’s intake'` | Heading of the card |
| `calories` | `number` | — | Calories eaten today |
| `goal` | `number` | — | Calorie goal of the day |
| `nutrients` | `Nutrient[]` | — | Protein, carbs and fat in grams |
| `meals?` | `{ name: string; items: string; calories: number }[]` | `[]` | Meals of the day |

### Types

**`Nutrient`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `value` | `number` | Yes | Grams eaten |
| `goal` | `number` | Yes | Grams planned |
| `hue` | `Hue` | Yes | — |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
