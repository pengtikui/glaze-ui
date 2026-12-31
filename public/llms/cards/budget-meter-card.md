# BudgetMeterCard

> Budget Meter (W17) — Threshold-aware semantic Meter · category tags

- Install: `npx shadcn@latest add @glaze/budget-meter-card`
- Import: `import { BudgetMeterCard } from '@/components/cards/budget-meter-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/budget-meter-card.json

## Usage

```tsx
import { BudgetMeterCard } from '@/components/cards/budget-meter-card'

export function Example() {
  return (
    <BudgetMeterCard
      tone="white"
      label="Cloud budget this month"
      spent={14200}
      budget={20000}
      categories={[
        { name: 'Compute', amount: '$7,800', hue: 'periwinkle' },
        { name: 'Storage', amount: '$3,900', hue: 'aqua' },
        { name: 'Bandwidth', amount: '$2,500', hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### BudgetMeterCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Name of the budget |
| `spent` | `number` | — | Amount spent so far, shown in yuan |
| `budget` | `number` | — | Total budget in yuan |
| `categories` | `{ name: string; amount: string; hue: Hue }[]` | — | Tags under the meter, each with a name, a formatted amount and a color |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/meter.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
