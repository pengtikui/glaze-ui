# SocialLandingShowcaseBlock

> Product Bento Showcase & Reviews — Bento hero header, four feature tiles, customer review wall, and bottom CTA banner.

- High-contrast dark hero paired with soft pastel feature cards
- Combines Glaze feature icons with a customer testimonial wall
- Primary and secondary action buttons with conversion callbacks

- Install: `npx shadcn@latest add @glaze/social-landing-showcase-block`
- Import: `import { SocialLandingShowcaseBlock } from '@/components/blocks/social-landing-showcase-block'`
- Category: social
- Preview route on the docs site: `/view/blocks/social-landing-showcase-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-landing-showcase-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SocialLandingShowcaseBlock } from '@/components/blocks/social-landing-showcase-block'

export function Example() {
  return <SocialLandingShowcaseBlock />
}
```

## Props

### SocialLandingShowcaseBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Optional block title (omit to start with the hero card) |
| `subtitle?` | `string` | — | Optional block subtitle |
| `heroBadge?` | `string` | `'Spring 2026 release'` | Hero badge text |
| `heroHeadline?` | `string` | `'Turn complex business systems into tools people like to use'` | Hero headline |
| `heroDescription?` | `string` | `'One platform for product, design and engineering teams, from building screens and reviews to edge deployment.'` | Hero summary text |
| `heroTone?` | `TileTone` | `'ink'` | Hero card background (defaults to dark `ink`) |
| `primaryActionLabel?` | `string` | `'Start free'` | Primary button text |
| `secondaryActionLabel?` | `string` | `'Book a demo'` | Secondary button text |
| `heroMetrics?` | `{ label: string; value: string }[]` | `DEFAULT_HERO_METRICS` | Hero key metrics |
| `features?` | `ShowcaseFeatureItem[]` | `DEFAULT_FEATURES` | 4 key feature cards |
| `rating?` | `{ label: string; score: string; reviews: string }` | `DEFAULT_RATING` | Rating card data |
| `testimonials?` | `ShowcaseTestimonial[]` | `DEFAULT_TESTIMONIALS` | Customer testimonials |
| `ctaHeadline?` | `string` | `'Ready to move faster with your team?'` | Bottom CTA banner title |
| `ctaSubtext?` | `string` | `'14-day free trial. No credit card required.'` | Bottom CTA banner subtitle |
| `ctaActionLabel?` | `string` | `'Create workspace'` | Bottom CTA primary button text |
| `onPrimaryAction?` | `() => void` | — | Called when the primary action button is clicked |
| `onSecondaryAction?` | `() => void` | — | Called when the secondary action button is clicked |
| `onFeatureSelect?` | `(feature: ShowcaseFeatureItem) => void` | — | Called with the feature when its card is clicked |

### Types

**`ShowcaseFeatureItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique feature ID |
| `title` | `string` | Yes | Feature title |
| `description` | `string` | Yes | Feature description |
| `metric` | `string` | Yes | Metric label |
| `icon` | `React.ReactNode` | Yes | Glaze icon component |
| `hue` | `Hue` | Yes | Icon and tag color |
| `tone` | `TileTone` | Yes | Card background |

**`ShowcaseTestimonial`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Testimonial ID |
| `quote` | `string` | Yes | Testimonial body |
| `author` | `string` | Yes | Customer name |
| `role` | `string` | Yes | Title and team |
| `initials` | `string` | Yes | Avatar initials |
| `hue` | `Hue` | Yes | Avatar hue |

## Built from

- Cards: [rating-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/rating-card.md)
- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
