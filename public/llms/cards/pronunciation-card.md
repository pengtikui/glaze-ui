# PronunciationCard

> Pronunciation (W83) — Score per word · phonetics and tip · listen and retry

- Install: `npx shadcn@latest add @glaze/pronunciation-card`
- Import: `import { PronunciationCard } from '@/components/cards/pronunciation-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: learning
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pronunciation-card.json

## Usage

```tsx
import { PronunciationCard } from '@/components/cards/pronunciation-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <PronunciationCard
      words={[
        { text: 'Could', score: 92, phonetic: '/kʊd/' },
        { text: 'you', score: 96, phonetic: '/juː/' },
        { text: 'recommend', score: 74, phonetic: '/ˌrekəˈmend/', tip: 'Stress the last syllable' },
        { text: 'a', score: 98, phonetic: '/ə/' },
        { text: 'comfortable', score: 48, phonetic: '/ˈkʌmftəbl/', tip: 'Skip the “or” in the middle' },
        { text: 'hotel', score: 88, phonetic: '/həʊˈtel/' },
        { text: 'nearby?', score: 81, phonetic: '/ˌnɪəˈbaɪ/', tip: 'Raise your voice at the end' },
      ]}
      onListen={(word) => toast({ title: `Playing ${word.text}`, status: 'info' })}
      onRetry={() => toast({ title: 'Recording', status: 'info' })}
    />
  )
}
```

## Props

### PronunciationCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `words` | `PronouncedWord[]` | — | Words of the sentence in order, with their scores |
| `lang?` | `string` | `'en'` | Language of the sentence, such as `en` |
| `onListen?` | `(word: PronouncedWord) => void` | — | Called when the example recording is asked for; gets the word that is picked |
| `onRetry?` | `() => void` | — | Called when the learner wants to read the sentence again |

### Types

**`PronouncedWord`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | `string` | Yes | — |
| `score` | `number` | Yes | 0 to 100 |
| `phonetic` | `string` | No | Phonetic spelling |
| `tip` | `string` | No | What to change |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
