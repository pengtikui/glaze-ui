# BookQuoteCard

> Book Quote (W69) — Quote with a highlight · book and author · copy and like

- Install: `npx shadcn@latest add @glaze/book-quote-card`
- Import: `import { BookQuoteCard } from '@/components/cards/book-quote-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/book-quote-card.json

## Usage

```tsx
import { BookQuoteCard } from '@/components/cards/book-quote-card'

export function Example() {
  return (
    <BookQuoteCard
      quote="She folded the map back into the drawer: getting lost is one way to know a city."
      highlight="getting lost is one way to know a city"
      book="Riverbank Walks"
      author="Wendy Hale"
      page={86}
      defaultLiked
    />
  )
}
```

## Props

### BookQuoteCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `quote` | `string` | — | Text of the quote |
| `highlight?` | `string` | — | Part of the quote to run a marker over |
| `book` | `string` | — | Book title, without title marks |
| `author?` | `string` | — | Author of the book, omit to hide |
| `page?` | `number` | — | Page the quote is on |
| `defaultLiked?` | `boolean` | `false` | Whether it is a favorite at first |
| `onLikedChange?` | `(liked: boolean) => void` | — | Called with the new state when the heart button is toggled |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
