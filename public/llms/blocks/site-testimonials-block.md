# SiteTestimonialsBlock

> Testimonials — Customer quotes in large type, one at a time.

- Each quote can take its own background
- Company names switch quotes
- A result or a picture beside the quote

- Install: `npx shadcn@latest add @glaze/site-testimonials-block`
- Import: `import { SiteTestimonialsBlock } from '@/components/blocks/site-testimonials-block'`
- Category: site
- Preview route on the docs site: `/view/blocks/site-testimonials-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/site-testimonials-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SiteTestimonialsBlock } from '@/components/blocks/site-testimonials-block'

export function Example() {
  return <SiteTestimonialsBlock />
}
```

## Props

### SiteTestimonialsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'What shop owners say'` | Heading above the quotes, also the label of the carousel |
| `testimonials?` | `SiteTestimonial[]` | `DEFAULT_TESTIMONIALS` | One full-color panel per quote |
| `defaultValue?` | `number` | `0` | Quote shown first, starting at 0 |
| `onValueChange?` | `(value: number) => void` | — | Called with the index of the quote when another quote is shown |

### Types

**`SiteTestimonial`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `company` | `string` | Yes | Company or product name, shown in the row that switches quotes |
| `quote` | `string` | Yes | What the person said |
| `name` | `string` | Yes | Name of the person quoted |
| `role` | `string` | Yes | Job title of the person quoted |
| `hue` | `Hue` | Yes | Avatar color |
| `tone` | `TileTone` | Yes | Panel background; give neighbors different ones |
| `result` | `{ value: string; label: string }` | No | One result in numbers |
| `picture` | `string` | No | Fills the right side of the panel instead of the result |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
