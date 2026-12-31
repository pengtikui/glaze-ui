# GradingRubricCard

> Grading Rubric (T50) — Student and assignment · points per criterion · total

- Install: `npx shadcn@latest add @glaze/grading-rubric-card`
- Import: `import { GradingRubricCard } from '@/components/cards/grading-rubric-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: learning
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/grading-rubric-card.json

## Usage

```tsx
import { GradingRubricCard } from '@/components/cards/grading-rubric-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <GradingRubricCard
      student={{ name: 'Anna Xu', initials: 'A', hue: 'peach' }}
      assignment="Essay · third draft"
      criteria={[
        { id: 'claim', label: 'Argument', max: 5 },
        { id: 'evidence', label: 'Evidence', max: 6 },
        { id: 'structure', label: 'Structure', max: 5 },
        { id: 'language', label: 'Language', max: 4 },
      ]}
      defaultScores={{ claim: 4, evidence: 5, structure: 3 }}
      onSubmit={(_, total) => toast({ title: `Saved: ${total} points`, status: 'normal' })}
    />
  )
}
```

## Props

### GradingRubricCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `student` | `{ name: string; initials: string; hue?: Hue }` | — | Student being graded |
| `assignment` | `string` | — | What was handed in |
| `criteria` | `GradingCriterion[]` | — | What is graded, with the most points each part can get |
| `defaultScores?` | `Record<string, number>` | `{}` | Points given at first, by criterion id |
| `onScoresChange?` | `(scores: Record<string, number>) => void` | — | Called with the points when one changes |
| `onSubmit?` | `(scores: Record<string, number>, total: number) => void` | — | Called with the points and their total when the grade is saved |

### Types

**`GradingCriterion`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `label` | `string` | Yes |
| `max` | `number` | Yes |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
