# WarehouseMapCard

> Warehouse Map (L46) — Shelves from above · how full each bin is · docks

- Install: `npx shadcn@latest add @glaze/warehouse-map-card`
- Import: `import { WarehouseMapCard } from '@/components/cards/warehouse-map-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: industry
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/warehouse-map-card.json

## Usage

```tsx
import { WarehouseMapCard } from '@/components/cards/warehouse-map-card'

export function Example() {
  return (
    <WarehouseMapCard
      name="Newark · Floor 1"
      defaultBin="C-05"
      aisles={['A', 'B', 'C', 'D', 'E', 'F'].map((label, aisle) => ({
        label,
        bins: Array.from({ length: 16 }, (_, i) => {
          const fill = (aisle * 37 + i * 29 + ((i * aisle) % 5) * 11) % 118
          return fill > 100 ? 100 : fill < 12 ? 0 : fill
        }),
      }))}
    />
  )
}
```

## Props

### WarehouseMapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Warehouse name |
| `aisles` | `WarehouseAisle[]` | — | Aisles shown side by side, left to right |
| `defaultBin?` | `string` | — | Bin selected at first, e.g. `B-04` |
| `onBinChange?` | `(bin: string, fill: number) => void` | — | Called with the bin id and fill when a bin is clicked, including to deselect it |

### Types

**`WarehouseAisle`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Aisle letter |
| `bins` | `readonly number[]` | Yes | How full each bin is, 0 to 100; two rows back to back |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
