# CouponCard

> Coupon (W63) — Amount and condition · scope · expiry date · claim button

- Install: `npx shadcn@latest add @glaze/coupon-card`
- Import: `import { CouponCard } from '@/components/cards/coupon-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/coupon-card.json

## Usage

```tsx
import { CouponCard } from '@/components/cards/coupon-card'

export function Example() {
  return <CouponCard amount="$50" condition="Orders over $300" title="New season coupon" scope="Coats, knitwear, and boots" expires="Valid until Nov 30" />
}
```

## Props

### CouponCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `amount` | `string` | — | Amount or discount, such as `¥50` or `20% off` |
| `condition` | `string` | — | Condition under the amount |
| `title` | `string` | — | Coupon name |
| `scope` | `string` | — | What it can be used for |
| `expires` | `string` | — | Last day of use |
| `claimed?` | `boolean` | — | Whether it is already claimed |
| `onClaim?` | `() => void` | — | Called when the claim button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
