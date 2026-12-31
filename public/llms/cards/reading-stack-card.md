# ReadingStackCard

> Reading Stack (T40) — Pile of articles · swipe to keep or skip · progress

- Install: `npx shadcn@latest add @glaze/reading-stack-card`
- Import: `import { ReadingStackCard } from '@/components/cards/reading-stack-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/reading-stack-card.json

## Usage

```tsx
import { ReadingStackCard } from '@/components/cards/reading-stack-card'

export function Example() {
  return (
    <ReadingStackCard
      articles={[
        { title: 'Why old streets have taller trees', source: 'Street Notes', minutes: 8, hue: 'peach' },
        { title: 'The bookstore that moved three times', source: 'City Weekly', minutes: 12, hue: 'mint' },
        { title: 'People on the night bus', source: 'South Window', minutes: 6, hue: 'periwinkle' },
        { title: 'A letter to my balcony tomatoes', source: 'Small Garden', minutes: 4, hue: 'lemon' },
      ]}
    />
  )
}
```

## Props

### ReadingStackCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `articles` | `StackArticle[]` | — | Articles in the pile, the first one is on top |
| `onDecide?` | `(article: StackArticle, keep: boolean) => void` | — | Called when an article is kept (swiped right) or skipped (swiped left) |

### Types

**`StackArticle`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | Yes | — |
| `source` | `string` | Yes | — |
| `minutes` | `number` | Yes | Reading time in minutes |
| `hue` | `Hue` | Yes | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `motion`
