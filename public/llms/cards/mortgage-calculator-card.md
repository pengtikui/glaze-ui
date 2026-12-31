# MortgageCalculatorCard

> Mortgage Calculator (L55) — Amount, term and rate sliders · monthly payment · principal and interest per year

- Install: `npx shadcn@latest add @glaze/mortgage-calculator-card`
- Import: `import { MortgageCalculatorCard } from '@/components/cards/mortgage-calculator-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/mortgage-calculator-card.json

## Usage

```tsx
import { MortgageCalculatorCard } from '@/components/cards/mortgage-calculator-card'

export function Example() {
  return <MortgageCalculatorCard defaultTerms={{ amount: 2100000, years: 30, rate: 3.5 }} />
}
```

## Props

### MortgageCalculatorCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Mortgage'` | Heading of the card |
| `defaultTerms` | `MortgageTerms` | — | Terms the sliders start on |
| `amountRange?` | `[min: number, max: number, step: number]` | `[200000, 6000000, 50000]` | Smallest and largest amount, with the slider step |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `onTermsChange?` | `(terms: MortgageTerms, monthly: number) => void` | — | Called with the terms and the monthly payment when a slider moves |

### Types

**`MortgageTerms`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amount` | `number` | Yes | Amount borrowed |
| `years` | `number` | Yes | Years to pay it back |
| `rate` | `number` | Yes | Yearly interest rate in percent |

## Built from

- UI components: [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
