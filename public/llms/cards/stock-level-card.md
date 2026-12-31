# StockLevelCard

> Stock Levels (L38) — Products and stock · safety stock marker · days of cover · reorder button

- Install: `npx shadcn@latest add @glaze/stock-level-card`
- Import: `import { StockLevelCard } from '@/components/cards/stock-level-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/stock-level-card.json

## Usage

```tsx
import { StockLevelCard } from '@/components/cards/stock-level-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <StockLevelCard
      title="Store inventory"
      items={[
        { name: 'Osmanthus oolong', sku: 'TEA-012', stock: 18, safety: 40, capacity: 160, dailySales: 9 },
        { name: 'Stoneware mug', sku: 'MUG-204', stock: 86, safety: 30, capacity: 120, dailySales: 4 },
        { name: 'Walnut tray', sku: 'TRY-031', stock: 12, safety: 20, capacity: 80, dailySales: 2 },
        { name: 'Linen napkins', sku: 'NAP-118', stock: 142, safety: 50, capacity: 200, dailySales: 6 },
        { name: 'Coffee filters', sku: 'FLT-007', stock: 210, safety: 80, capacity: 300, dailySales: 15 },
      ]}
      onReorder={(item) => toast({ title: `Reordered: ${item.name}`, status: 'normal' })}
    />
  )
}
```

## Props

### StockLevelCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Stock'` | Heading of the card |
| `items` | `StockLevelItem[]` | — | Stock items listed top to bottom |
| `onReorder?` | `(item: StockLevelItem) => void` | — | Called when an item is reordered |

### Types

**`StockLevelItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `sku` | `string` | Yes | Stock keeping unit, not shown in `t` |
| `stock` | `number` | Yes | Units on hand |
| `safety` | `number` | Yes | Units below which it should be reordered |
| `capacity` | `number` | Yes | Units the shelf can hold |
| `dailySales` | `number` | Yes | Units sold per day, used to estimate how long the stock lasts |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
