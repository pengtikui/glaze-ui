# ReviewSummaryCard

> Review Summary (T30) — Average score · distribution of five ratings · frequent keywords

- Install: `npx shadcn@latest add @glaze/review-summary-card`
- Import: `import { ReviewSummaryCard } from '@/components/cards/review-summary-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/review-summary-card.json

## Usage

```tsx
import { ReviewSummaryCard } from '@/components/cards/review-summary-card'

export function Example() {
  return (
    <ReviewSummaryCard
      score={4.6}
      distribution={[1624, 412, 138, 46, 84]}
      keywords={[
        { label: 'Well made', count: 386 },
        { label: 'Fast shipping', count: 271 },
        { label: 'Nice color', count: 198 },
        { label: 'A bit heavy', count: 64 },
      ]}
    />
  )
}
```

## Props

### ReviewSummaryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Reviews'` | Heading of the card |
| `score` | `number` | — | Average score out of 5 |
| `distribution` | `[number, number, number, number, number]` | — | Number of reviews for 5, 4, 3, 2 and 1 stars |
| `keywords?` | `{ label: string; count: number }[]` | `[]` | Points mentioned most often |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [rating](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rating.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `@phosphor-icons/react`, `cn`
