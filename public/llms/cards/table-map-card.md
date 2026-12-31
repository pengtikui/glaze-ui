# TableMapCard

> Table Map (L57) — Tables and seats · time seated · tables to clear

- Install: `npx shadcn@latest add @glaze/table-map-card`
- Import: `import { TableMapCard } from '@/components/cards/table-map-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/table-map-card.json

## Usage

```tsx
import { TableMapCard } from '@/components/cards/table-map-card'

export function Example() {
  return (
    <TableMapCard
      room="Main room"
      defaultTable="A5"
      tables={[
        { id: 'A1', seats: 2, x: 12, y: 20, status: 'seated', minutes: 18 },
        { id: 'A2', seats: 2, x: 12, y: 50, status: 'free' },
        { id: 'A3', seats: 2, x: 12, y: 80, status: 'dirty' },
        { id: 'A4', seats: 4, x: 36, y: 28, status: 'seated', minutes: 42 },
        { id: 'A5', seats: 4, x: 36, y: 72, status: 'seated', minutes: 76 },
        { id: 'B1', seats: 4, x: 60, y: 28, status: 'free' },
        { id: 'B2', seats: 4, x: 60, y: 72, status: 'dirty' },
        { id: 'C1', seats: 8, x: 85, y: 28, status: 'seated', minutes: 31 },
        { id: 'C2', seats: 8, x: 85, y: 72, status: 'free' },
      ]}
    />
  )
}
```

## Props

### TableMapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `room` | `string` | — | Dining room shown |
| `tables` | `DiningTable[]` | — | Tables and where they stand |
| `defaultTable?` | `string` | — | Id of the table selected at first |
| `onAdvance?` | `(table: DiningTable) => void` | — | Called with the table when its next step is confirmed: seat, clear or free it |

### Types

**`DiningTable`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Table number |
| `seats` | `number` | Yes | — |
| `x` | `number` | Yes | Center of the table in percent of the room |
| `y` | `number` | Yes | — |
| `status` | `DiningTableStatus` | Yes | — |
| `minutes` | `number` | No | Minutes the guests have been there |

- `DiningTableStatus` = `'free' \| 'seated' \| 'dirty'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
