# PostcardCard

> Postcard (W73) — Picture · stamp and postmark · message · address

- Install: `npx shadcn@latest add @glaze/postcard-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { PostcardCard } from '@/components/cards/postcard-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/postcard-card.json

## Usage

```tsx
import { PostcardCard } from '@/components/cards/postcard-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <PostcardCard
      picture={SCENES.sunset}
      stamp={SCENES.flowers}
      alt="Sailboat on a lake"
      message="So windy my hat nearly went in the lake. You’re coming next time."
      from="Mia"
      to={['Lena Yates', '88 Maple Street', 'Portland, OR 97205']}
      place="CALGARY"
      date="12.18"
    />
  )
}
```

## Props

### PostcardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `picture` | `string` | — | Picture on the left half |
| `alt` | `string` | — | Describes the picture |
| `message` | `string` | — | Text written on the postcard |
| `from` | `string` | — | Who signed it |
| `to` | `string[]` | — | Address lines |
| `place` | `string` | — | Place in the postmark |
| `date` | `string` | — | Date in the postmark |
| `stamp?` | `string` | `picture` | Small picture on the stamp; the main picture by default |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
