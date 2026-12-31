# PayslipCard

> Payslip (T44) — Net pay with a hide button · earnings and deductions · pay date

- Install: `npx shadcn@latest add @glaze/payslip-card`
- Import: `import { PayslipCard } from '@/components/cards/payslip-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/payslip-card.json

## Usage

```tsx
import { PayslipCard } from '@/components/cards/payslip-card'

export function Example() {
  return (
    <PayslipCard
      period="October pay"
      paidTo="Oct 31 · account •• 6208"
      earnings={[
        { label: 'Base salary', amount: 15000 },
        { label: 'Bonus', amount: 3200 },
        { label: 'Meal allowance', amount: 600 },
      ]}
      deductions={[
        { label: 'Social insurance', amount: 1575 },
        { label: 'Pension', amount: 1800 },
        { label: 'Income tax', amount: 733 },
      ]}
    />
  )
}
```

## Props

### PayslipCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `period` | `string` | — | Pay period, such as a month |
| `earnings` | `PayslipLine[]` | — | Amounts paid, before deductions |
| `deductions` | `PayslipLine[]` | — | Amounts taken off, as positive numbers |
| `paidTo?` | `string` | — | When and where the money arrives |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `defaultConcealed?` | `boolean` | `false` | Hides the amounts at first |

### Types

**`PayslipLine`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `amount` | `number` | Yes |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
