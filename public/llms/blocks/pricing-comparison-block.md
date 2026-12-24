# PricingComparisonBlock

> Pricing & Billing Comparison — Three-tier pricing comparison with billing cycle toggle, seat calculator, and FAQ.

- Dynamic pricing synced to monthly/annual billing and seat count
- Dark highlight treatment for the recommended tier
- Built-in collapsible billing FAQ accordion

- Install: `npx shadcn@latest add @glaze/pricing-comparison-block`
- Import: `import { PricingComparisonBlock } from '@/components/blocks/pricing-comparison-block'`
- Category: commerce
- Preview route on the docs site: `/view/blocks/pricing-comparison-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pricing-comparison-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { PricingComparisonBlock } from '@/components/blocks/pricing-comparison-block'

export function Example() {
  return <PricingComparisonBlock />
}
```

## Props

### PricingComparisonBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Plans'` | Block title |
| `subtitle?` | `string` | — | Subtitle (billing rules or discount note) |
| `plans?` | `PricingPlan[]` | `DEFAULT_PLANS` | Subscription plans |
| `faqs?` | `PricingFaqItem[]` | `DEFAULT_FAQS` | FAQ items; pass an empty array to hide |
| `defaultBilling?` | `'monthly' \| 'yearly'` | `'yearly'` | Initial billing cycle |
| `defaultSeats?` | `number` | `5` | Initial seat count |
| `yearlyDiscount?` | `number` | `0.8` | Annual discount factor (0–1; default 0.8, i.e. 20% off) |
| `onSelectPlan?` | `(payload: { plan: PricingPlan billing: 'monthly' \| 'yearly' seats: number monthlyTotal: number }) => void` | — | Called when a plan's action button is clicked |

### Types

**`PricingPlan`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique plan ID |
| `name` | `string` | Yes | Plan name |
| `badge` | `string` | No | Recommended tag in the top-right corner |
| `tone` | `TileTone` | Yes | Card background |
| `monthlyPrice` | `number` | Yes | Monthly price per seat (0 means free) |
| `desc` | `string` | Yes | Who the plan is for |
| `features` | `string[]` | Yes | Feature list |
| `cta` | `string` | Yes | Action button text |

**`PricingFaqItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique question ID |
| `question` | `string` | Yes | Question title |
| `answer` | `string` | Yes | Answer body |

## Built from

- UI components: [accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
