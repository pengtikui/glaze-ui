# SavingsGoalCard

> Savings Goal (S38) — Saved amount · target percentage · progress bar · monthly contribution

- Install: `npx shadcn@latest add @glaze/savings-goal-card`
- Import: `import { SavingsGoalCard } from '@/components/cards/savings-goal-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/savings-goal-card.json

## Usage

```tsx
import { SavingsGoalCard } from '@/components/cards/savings-goal-card'

export function Example() {
  return (
    <SavingsGoalCard
      tone="mint"
      title="Emergency fund"
      saved={72000}
      target={100000}
      monthlyPlan="$4,000 a month"
      eta="About 7 months to go"
      hue="mint"
    />
  )
}
```

## Props

### SavingsGoalCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Savings goal name |
| `saved` | `number` | — | Amount saved |
| `target` | `number` | — | Target amount |
| `currency?` | `string` | `'$'` | Currency symbol (default `¥`) |
| `monthlyPlan?` | `string` | — | Monthly deposit plan (e.g. `¥2,500 monthly`) |
| `eta?` | `string` | — | Estimated completion (e.g. `About 6 months to go`) |
| `hue?` | `Hue` | — | Accent color of the progress bar and label |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
