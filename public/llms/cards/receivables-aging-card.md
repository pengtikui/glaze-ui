# ReceivablesAgingCard

> Receivables Aging (W80) — Amount per age band · customers who owe · reminder button

- Install: `npx shadcn@latest add @glaze/receivables-aging-card`
- Import: `import { ReceivablesAgingCard } from '@/components/cards/receivables-aging-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/receivables-aging-card.json

## Usage

```tsx
import { ReceivablesAgingCard } from '@/components/cards/receivables-aging-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ReceivablesAgingCard
      bands={[
        { label: 'Not due', customers: [{ name: 'Spruce Logistics', amount: 186000 }, { name: 'Harbor Dining Group', amount: 98000 }] },
        { label: '1–30 d', customers: [{ name: 'Greenfield Market', amount: 74500, overdueDays: 12 }, { name: 'South Isle Hotel', amount: 41200, overdueDays: 21 }] },
        { label: '31–60 d', customers: [{ name: 'Kapok Home', amount: 52800, overdueDays: 46 }] },
        { label: '60+ d', customers: [{ name: 'Daybreak Printing', amount: 38600, overdueDays: 83 }, { name: 'Farhill Stationery', amount: 16900, overdueDays: 67 }] },
      ]}
      onRemind={(customer) => toast({ title: `Reminder sent to ${customer.name}`, status: 'normal' })}
    />
  )
}
```

## Props

### ReceivablesAgingCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Receivables'` | Heading of the card |
| `bands` | `ReceivablesBand[]` | — | Age bands from not due yet to longest overdue |
| `defaultBand?` | `number` | `bands.length - 1` | Index of the band whose customers are listed at first; the oldest band by default |
| `currency?` | `string` | `'$'` | Symbol placed before the amounts |
| `onRemind?` | `(customer: ReceivablesCustomer) => void` | — | Called when a customer is reminded to pay |

### Types

**`ReceivablesBand`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `customers` | `ReceivablesCustomer[]` | Yes |

**`ReceivablesCustomer`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `amount` | `number` | Yes | — |
| `overdueDays` | `number` | No | Days past the due date; leave out when it is not due yet |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
