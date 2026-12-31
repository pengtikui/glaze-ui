# RadialGoalsCard

> Radial Goals (T13) — 3-ring radial progress · goal breakdown rows

- Install: `npx shadcn@latest add @glaze/radial-goals-card`
- Import: `import { RadialGoalsCard } from '@/components/cards/radial-goals-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radial-goals-card.json

## Usage

```tsx
import { RadialGoalsCard } from '@/components/cards/radial-goals-card'

export function Example() {
  return (
    <RadialGoalsCard
      tone="white"
      title="Quarterly goals"
      subtitle="Q4 OKR"
      centerValue="86%"
      goals={[
        { name: 'Revenue', value: 94, hue: 'periwinkle', detail: '$4.62M' },
        { name: 'Net retention', value: 86, hue: 'aqua', detail: '124%' },
        { name: 'Lead time', value: 78, hue: 'peach', detail: '4.2 days' },
      ]}
    />
  )
}
```

## Props

### RadialGoalsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `subtitle?` | `string` | — | Short note to the right of the heading, e.g. the period; omit to hide it |
| `centerValue` | `string` | — | Formatted figure in the middle of the chart |
| `centerLabel?` | `string` | `'Overall'` | Caption under the center figure |
| `goals` | `RadialGoalItem[]` | — | Goals drawn as rings and listed below, value is a percentage |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`RadialGoalItem`**

| Field | Type | Required |
| --- | --- | --- |
| `detail` | `string` | No |

## Built from

- UI components: [radial-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radial-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
