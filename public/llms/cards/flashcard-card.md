# FlashcardCard

> Flashcard (S45) — Word and pronunciation · reveal meaning · known or not

- Install: `npx shadcn@latest add @glaze/flashcard-card`
- Import: `import { FlashcardCard } from '@/components/cards/flashcard-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: learning
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/flashcard-card.json

## Usage

```tsx
import { FlashcardCard } from '@/components/cards/flashcard-card'

export function Example() {
  return (
    <FlashcardCard
      tone="lemon"
      words={[
        { term: 'serendipity', hint: '/ˌserənˈdɪpəti/', meaning: 'Finding good things by chance' },
        { term: 'resilient', hint: '/rɪˈzɪliənt/', meaning: 'Quick to recover from difficulty' },
        { term: 'ambiguous', hint: '/æmˈbɪɡjuəs/', meaning: 'Open to more than one meaning' },
      ]}
    />
  )
}
```

## Props

### FlashcardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `words` | `FlashcardWord[]` | — | Words in study order |
| `onAnswer?` | `(word: FlashcardWord, known: boolean) => void` | — | Called with the word and whether it was known |

### Types

**`FlashcardWord`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `term` | `string` | Yes | — |
| `hint` | `string` | No | Pronunciation or part of speech |
| `meaning` | `string` | Yes | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
