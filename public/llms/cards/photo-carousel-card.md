# PhotoCarouselCard

> Photo Carousel (L41) — Edge-to-edge pictures · album name · click to enlarge

- Install: `npx shadcn@latest add @glaze/photo-carousel-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { PhotoCarouselCard } from '@/components/cards/photo-carousel-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/photo-carousel-card.json

## Usage

```tsx
import { PhotoCarouselCard } from '@/components/cards/photo-carousel-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <PhotoCarouselCard
      title="Winter up north"
      meta="December · 5 photos"
      photos={[
        { src: SCENES.snow, alt: 'Cable car over snowy peaks' },
        { src: SCENES.cabin, alt: 'Cabin in the woods' },
        { src: SCENES.night, alt: 'Tent under the stars' },
        { src: SCENES.forest, alt: 'Pine forest' },
        { src: SCENES.city, alt: 'City at dusk' },
      ]}
    />
  )
}
```

## Props

### PhotoCarouselCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'s' \| 'w' \| 't' \| 'l'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Album name |
| `meta?` | `string` | — | Place or date below the name |
| `photos` | `CarouselPhoto[]` | — | Slides in order; alt must be unique |

### Types

**`CarouselPhoto`**

| Field | Type | Required |
| --- | --- | --- |
| `src` | `string` | Yes |
| `alt` | `string` | Yes |
| `caption` | `string` | No |

## Built from

- UI components: [carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md), [lightbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/lightbox.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
