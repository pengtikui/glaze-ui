# QuizCard

> Quiz (T26) — Question progress · options with right or wrong · score

- Install: `npx shadcn@latest add @glaze/quiz-card`
- Import: `import { QuizCard } from '@/components/cards/quiz-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: learning
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quiz-card.json

## Usage

```tsx
import { QuizCard } from '@/components/cards/quiz-card'

export function Example() {
  return (
    <QuizCard
      questions={[
        { question: 'Which cloud usually means a thunderstorm?', options: ['Cirrus', 'Cumulonimbus', 'Stratus', 'Altocumulus'], answer: 1 },
        { question: 'What usually follows a drop in air pressure?', options: ['Clear skies', 'Clouds or rain', 'No change', 'A hard freeze'], answer: 1 },
        { question: 'Which way does wind blow?', options: ['High to low pressure', 'Low to high pressure', 'Equator to poles', 'Sea to land'], answer: 0 },
      ]}
    />
  )
}
```

## Props

### QuizCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `questions` | `QuizQuestion[]` | — | Questions in order |
| `onFinish?` | `(score: number) => void` | — | Called with the number of right answers after the last question |

### Types

**`QuizQuestion`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `question` | `string` | Yes | — |
| `options` | `string[]` | Yes | — |
| `answer` | `number` | Yes | Index of the right option |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
