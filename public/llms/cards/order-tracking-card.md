# OrderTrackingCard

> Order Tracking (W50) — Order ID · carrier · horizontal milestone track · ETA

- Install: `npx shadcn@latest add @glaze/order-tracking-card`
- Import: `import { OrderTrackingCard } from '@/components/cards/order-tracking-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/order-tracking-card.json

## Usage

```tsx
import { OrderTrackingCard } from '@/components/cards/order-tracking-card'

export function Example() {
  return (
    <OrderTrackingCard
      tone="white"
      orderNo="SF1648290312"
      carrier="FedEx"
      status="info"
      statusLabel="Out for delivery"
      eta="Arrives today by 18:00"
      currentStep={2}
      steps={[
        { label: 'Picked up', time: '11-26 14:20' },
        { label: 'Memphis hub', time: '11-27 04:15' },
        { label: 'Out from Chicago station', time: '11-27 09:40' },
        { label: 'Delivered' },
      ]}
    />
  )
}
```

## Props

### OrderTrackingCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orderNo` | `string` | — | Order or tracking number |
| `carrier` | `string` | — | Carrier name |
| `status?` | `Status` | `'info'` | Shipping status |
| `statusLabel?` | `string` | `'In transit'` | Status text |
| `eta` | `string` | — | Estimated delivery time |
| `currentStep` | `number` | — | Current checkpoint index (0-based) |
| `steps` | `OrderTrackingStep[]` | — | Shipping checkpoints |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`OrderTrackingStep`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Checkpoint name |
| `time` | `string` | No | Arrival or update time |

## Built from

- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
