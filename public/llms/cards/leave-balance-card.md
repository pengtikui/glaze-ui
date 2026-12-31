# LeaveBalanceCard

> Leave Balance (S47) — Kinds of leave · days left and granted · progress bars

- Install: `npx shadcn@latest add @glaze/leave-balance-card`
- Import: `import { LeaveBalanceCard } from '@/components/cards/leave-balance-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/leave-balance-card.json

## Usage

```tsx
import { LeaveBalanceCard } from '@/components/cards/leave-balance-card'

export function Example() {
  return (
    <LeaveBalanceCard
      items={[
        { label: 'Vacation', left: 7, total: 12 },
        { label: 'Sick leave', left: 4, total: 5, hue: 'mint' },
        { label: 'Comp time', left: 1.5, total: 3, hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### LeaveBalanceCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Leave balance'` | Heading of the card |
| `items` | `LeaveBalanceItem[]` | — | Kinds of leave |
| `unit?` | `string` | `'days'` | Unit after each number |

### Types

**`LeaveBalanceItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `left` | `number` | Yes | Days still available |
| `total` | `number` | Yes | Days granted for the year |
| `hue` | `Hue` | No | — |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
