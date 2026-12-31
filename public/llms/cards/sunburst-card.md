# SunburstCard

> Sunburst (L44) — Two rings of shares · items per group

- Install: `npx shadcn@latest add @glaze/sunburst-card`
- Import: `import { SunburstCard } from '@/components/cards/sunburst-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sunburst-card.json

## Usage

```tsx
import { SunburstCard } from '@/components/cards/sunburst-card'

export function Example() {
  return (
    <SunburstCard
      title="Household spending"
      totalLabel="December"
      valueFormatter={(value) => `$${value.toLocaleString()}`}
      data={[
        { name: 'Housing', hue: 'periwinkle', children: [{ name: 'Mortgage', value: 6200 }, { name: 'Utilities', value: 1180 }] },
        { name: 'Food', hue: 'peach', children: [{ name: 'Groceries', value: 1860 }, { name: 'Dining out', value: 1420 }, { name: 'Coffee', value: 360 }] },
        { name: 'Travel', hue: 'aqua', children: [{ name: 'Subway', value: 420 }, { name: 'Gas', value: 780 }] },
        { name: 'Kids', hue: 'rose', children: [{ name: 'Classes', value: 2400 }, { name: 'Toys', value: 350 }] },
      ]}
    />
  )
}
```

## Props

### SunburstCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading above the group list |
| `data` | `SunburstNode[]` | — | Groups on the inner ring; `children` go on the ring around it |
| `totalLabel?` | `string` | — | Caption below the total |
| `valueFormatter?` | `(value: number) => string` | `(value) => value.toLocaleString()` | Formats the total in the center, the listed child values and chart values |

## Built from

- UI components: [sunburst-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/sunburst-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
