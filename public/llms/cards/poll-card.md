# PollCard

> Quick Poll (S39) — Question · votable option bars · live percentages and vote counts

- Install: `npx shadcn@latest add @glaze/poll-card`
- Import: `import { PollCard } from '@/components/cards/poll-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/poll-card.json

## Usage

```tsx
import { PollCard } from '@/components/cards/poll-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <PollCard
      tone="white"
      question="Tech talk topic this week"
      defaultValue="p2"
      options={[
        { id: 'p1', label: 'PostgreSQL index tuning', votes: 14, hue: 'sky' },
        { id: 'p2', label: 'Edge cache consistency', votes: 23, hue: 'periwinkle' },
        { id: 'p3', label: 'Faster frontend builds', votes: 11, hue: 'mint' },
      ]}
      onValueChange={(id) => toast({ title: `Voted for ${id}`, status: 'normal' })}
    />
  )
}
```

## Props

### PollCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `question` | `string` | — | Poll question |
| `options` | `PollOption[]` | — | Poll options |
| `value?` | `string` | — | Selected option ID (controlled) |
| `defaultValue?` | `string` | — | Default selected option ID (uncontrolled) |
| `onValueChange?` | `(optionId: string) => void` | — | Called when a poll option is picked or changed |
| `totalVotesLabel?` | `string` | — | Custom text for the total votes at the bottom |

### Types

**`PollOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique option ID |
| `label` | `string` | Yes | Option label |
| `votes` | `number` | Yes | Current votes |
| `hue` | `Hue` | No | Progress bar accent hue |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@base-ui/react`, `@phosphor-icons/react`, `cn`
