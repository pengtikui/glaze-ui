# CandidateCard

> Candidate (T32) — Name and position · hiring stage · key facts · skills · advance or reject

- Install: `npx shadcn@latest add @glaze/candidate-card`
- Import: `import { CandidateCard } from '@/components/cards/candidate-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/candidate-card.json

## Usage

```tsx
import { CandidateCard } from '@/components/cards/candidate-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CandidateCard
      name="Claire Gu"
      initials="C"
      hue="lilac"
      position="Senior product designer"
      stages={['Screen', 'Phone', 'Portfolio', 'Final']}
      currentStage={2}
      facts={[
        { label: 'Experience', value: '7 years' },
        { label: 'Last company', value: 'Ridgeline Mobility' },
        { label: 'Expected salary', value: '$150–165K' },
        { label: 'Can start', value: 'In two weeks' },
      ]}
      skills={['Design systems', 'User research', 'Motion']}
      onAdvance={() => toast({ title: 'Moved to the final round', status: 'normal' })}
      onReject={() => toast({ title: 'Rejected', status: 'info' })}
    />
  )
}
```

## Props

### CandidateCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Name of the candidate |
| `initials` | `string` | — | Letters shown in the avatar |
| `hue?` | `Hue` | — | Color of the avatar |
| `position` | `string` | — | Position applied for |
| `facts` | `{ label: string; value: string }[]` | — | Facts such as experience, last company and expected salary |
| `skills?` | `string[]` | `[]` | Skills shown as tags |
| `stages` | `string[]` | — | Hiring stages in order |
| `currentStage` | `number` | — | Index of the current stage |
| `onAdvance?` | `() => void` | — | Called when the pass button is clicked |
| `onReject?` | `() => void` | — | Called when the reject button is clicked |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
