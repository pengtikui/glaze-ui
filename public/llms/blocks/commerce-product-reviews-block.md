# CommerceProductReviewsBlock

> Product Reviews — Rating distribution and a list of reviews.

- Click a rating bar to filter by stars
- Sort by helpfulness or score
- Rate and post a review in a dialog

- Install: `npx shadcn@latest add @glaze/commerce-product-reviews-block`
- Import: `import { CommerceProductReviewsBlock } from '@/components/blocks/commerce-product-reviews-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/commerce-product-reviews-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/commerce-product-reviews-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CommerceProductReviewsBlock } from '@/components/blocks/commerce-product-reviews-block'

export function Example() {
  return <CommerceProductReviewsBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { CommerceProductReviewsBlock, type ProductReview } from '@/components/blocks/commerce-product-reviews-block'

type Props = React.ComponentProps<typeof CommerceProductReviewsBlock>

export function Example({ initialReviews, initialHelpfulIds }: { initialReviews: ProductReview[]; initialHelpfulIds: NonNullable<Props['helpfulIds']> }) {
  const [reviews, setReviews] = React.useState(initialReviews)
  const [helpfulIds, setHelpfulIds] = React.useState(initialHelpfulIds)
  return (
    <CommerceProductReviewsBlock
      reviews={reviews}
      onReviewsChange={setReviews}
      helpfulIds={helpfulIds}
      onHelpfulIdsChange={setHelpfulIds}
    />
  )
}
```

## Props

### CommerceProductReviewsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Reviews'` | Heading of the score summary |
| `average?` | `number` | `4.7` | Average score out of 5 |
| `distribution?` | `[number, number, number, number, number]` | `[942, 226, 71, 28, 19]` | Number of reviews per star, from five stars down to one |
| `reviews?` | `ProductReview[]` | — | Reviews in the list; pass it together with onReviewsChange to control the list |
| `defaultReviews?` | `ProductReview[]` | `DEFAULT_REVIEWS` | Reviews the block starts with when it manages the list itself |
| `onReviewsChange?` | `(reviews: ProductReview[], eventDetails: CommerceProductReviewsBlockChangeEventDetails) => void` | — | Called with the next list when a review is posted |
| `helpfulIds?` | `string[]` | — | Ids of the reviews marked as helpful; pass it together with onHelpfulIdsChange to control them |
| `defaultHelpfulIds?` | `string[]` | `DEFAULT_HELPFUL_IDS` | Ids of the reviews marked as helpful at the start |
| `onHelpfulIdsChange?` | `(ids: string[], eventDetails: CommerceProductReviewsBlockChangeEventDetails) => void` | — | Called with the next ids when a review is marked as helpful or unmarked |
| `currentUser?` | `string` | `'Me'` | Name shown on a review written here |
| `onReviewCreate?` | `(review: { rating: number; content: string }) => void` | — | Called when a new review is posted |
| `onHelpfulChange?` | `(id: string, helpful: boolean) => void` | — | Called when a review is marked as helpful or unmarked |

### Types

**`ProductReview`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `author` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Avatar color |
| `rating` | `number` | Yes | Stars given, 1 to 5 |
| `variant` | `string` | Yes | Variant the reviewer bought |
| `date` | `string` | Yes | Formatted date |
| `content` | `string` | Yes | — |
| `helpful` | `number` | Yes | Number of people who found it helpful |

- `CommerceProductReviewsBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md), [rating](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rating.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
