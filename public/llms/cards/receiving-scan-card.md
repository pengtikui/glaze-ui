# ReceivingScanCard

> Receiving Scan (T47) — Scan field · expected and received · over and short

- Install: `npx shadcn@latest add @glaze/receiving-scan-card`
- Import: `import { ReceivingScanCard } from '@/components/cards/receiving-scan-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: industry
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/receiving-scan-card.json

## Usage

```tsx
import { ReceivingScanCard } from '@/components/cards/receiving-scan-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ReceivingScanCard
      supplier="Everpack Supplies"
      deliveryNo="ASN-20417"
      items={[
        { sku: 'BOX-05', name: 'Corrugated boxes', expected: 20, received: 20 },
        { sku: 'WRP-12', name: 'Bubble wrap', expected: 8, received: 6 },
        { sku: 'TAP-48', name: 'Packing tape', expected: 4, received: 5 },
        { sku: 'PAP-30', name: 'Wax paper', expected: 6, received: 0 },
      ]}
      onFinish={() => toast({ title: 'Delivery received', status: 'normal' })}
    />
  )
}
```

## Props

### ReceivingScanCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `deliveryNo` | `string` | — | Delivery number |
| `supplier` | `string` | — | Who sent the goods |
| `items` | `ReceivingItem[]` | — | Lines of the delivery note |
| `onItemsChange?` | `(items: ReceivingItem[]) => void` | — | Called with the counts after every scan |
| `onFinish?` | `(items: ReceivingItem[]) => void` | — | Called with the counts when receiving is finished |

### Types

**`ReceivingItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sku` | `string` | Yes | Code printed on the box |
| `name` | `string` | Yes | — |
| `expected` | `number` | Yes | Boxes on the delivery note |
| `received` | `number` | Yes | Boxes scanned so far |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
