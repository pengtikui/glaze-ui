# RatingCard

> Star Rating (S18) — Large score · 5-star display · review count

- Install: `npx shadcn@latest add @glaze/rating-card`
- Import: `import { RatingCard } from '@/components/cards/rating-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/rating-card.json

## Usage

```tsx
import { RatingCard } from '@/components/cards/rating-card'

export function Example() {
  return <RatingCard tone="lemon" label="App rating" score="4.9" reviews="2,184 reviews" />
}
```

## Props

### RatingCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Caption saying what is rated |
| `score` | `string` | — | Score out of 5 as text, e.g. 4.8; also fills the stars |
| `reviews` | `string` | — | Line under the stars, such as the review count |
| `tone?` | `TileTone` | `'lemon'` | Card background |

## Built from

- UI components: [rating](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rating.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
