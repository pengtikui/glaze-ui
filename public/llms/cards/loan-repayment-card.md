# LoanRepaymentCard

> Loan Repayment (W67) — Principal left · installments paid · next payment · repay early

- Install: `npx shadcn@latest add @glaze/loan-repayment-card`
- Import: `import { LoanRepaymentCard } from '@/components/cards/loan-repayment-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/loan-repayment-card.json

## Usage

```tsx
import { HouseIcon } from '@phosphor-icons/react'
import { LoanRepaymentCard } from '@/components/cards/loan-repayment-card'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <LoanRepaymentCard
      title="Apartment loan"
      icon={
        <ItemIcon>
          <HouseIcon weight="fill" />
        </ItemIcon>
      }
      terms="Fixed payments · 3.25% APR"
      remaining={1284600}
      paidPeriods={62}
      totalPeriods={360}
      next={{ date: 'Nov 20', amount: 6480 }}
    />
  )
}
```

## Props

### LoanRepaymentCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Loan name |
| `icon?` | `React.ReactNode` | — | Icon in front of the name |
| `terms?` | `string` | — | Interest rate and repayment method, not shown in `s` |
| `remaining` | `number` | — | Amount still owed |
| `paidPeriods` | `number` | — | Installments paid |
| `totalPeriods` | `number` | — | Number of installments |
| `next` | `{ date: string; amount: number }` | — | Next installment |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `onRepay?` | `() => void` | — | Called when the early repayment button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
