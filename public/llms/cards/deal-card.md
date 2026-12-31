# DealCard

> Deal (W79) — Amount and weighted amount · clickable stages and win rate · days in stage

- Install: `npx shadcn@latest add @glaze/deal-card`
- Import: `import { DealCard } from '@/components/cards/deal-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/deal-card.json

## Usage

```tsx
import { DealCard } from '@/components/cards/deal-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const stages = [
    { label: 'Contacted', probability: 10 },
    { label: 'Qualified', probability: 30 },
    { label: 'Proposal', probability: 50 },
    { label: 'Negotiation', probability: 75 },
    { label: 'Signed', probability: 100 },
  ]
  return (
    <DealCard
      company="Spruce Logistics"
      name="Warehouse system, 3 years"
      amount={480000}
      stages={stages}
      defaultStage={2}
      closeDate="Nov 20"
      daysInStage={18}
      stuckAfter={14}
      onStageChange={(index) => toast({ title: `Moved to ${stages[index].label}`, status: 'normal' })}
    />
  )
}
```

## Props

### DealCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | What is being sold |
| `company` | `string` | — | Company buying it |
| `amount` | `number` | — | Full value of the deal |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `stages` | `DealStage[]` | — | Stages in order, with the chance of winning at each |
| `defaultStage?` | `number` | `0` | Index of the current stage at first |
| `closeDate` | `string` | — | Expected closing date |
| `daysInStage` | `number` | — | Days since the deal entered its stage |
| `stuckAfter?` | `number` | — | Days after which a deal in this stage counts as stuck |
| `onStageChange?` | `(index: number) => void` | — | Called with the stage index when the deal is moved |

### Types

**`DealStage`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `probability` | `number` | Yes | Chance of winning, 0 to 100 |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
