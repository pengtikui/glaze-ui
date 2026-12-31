# SubscriptionPlanCard

> Current Plan (W49) — Plan tier · renewal date · seat usage bar · upgrade action

- Install: `npx shadcn@latest add @glaze/subscription-plan-card`
- Import: `import { SubscriptionPlanCard } from '@/components/cards/subscription-plan-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/subscription-plan-card.json

## Usage

```tsx
import { SubscriptionPlanCard } from '@/components/cards/subscription-plan-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SubscriptionPlanCard
      tone="white"
      planName="Team Pro"
      status="normal"
      statusLabel="Active"
      price="$699"
      cycle="/ mo"
      renewalDate="2026-12-27"
      seatsUsed={17}
      seatsTotal={20}
      upgradeLabel="Add seats"
      onUpgrade={() => toast({ title: 'Opening plan settings', status: 'info' })}
    />
  )
}
```

## Props

### SubscriptionPlanCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `planName` | `string` | — | Current plan name |
| `status?` | `Status` | `'normal'` | Subscription status |
| `statusLabel?` | `string` | `'Active'` | Status text |
| `price` | `string` | — | Plan price display (e.g. "¥299") |
| `cycle?` | `string` | `'/ mo'` | Billing period (e.g. "/ month", "/ year") |
| `renewalDate` | `string` | — | Next renewal or expiry date, not shown in `s` |
| `seatsUsed` | `number` | — | Seats used |
| `seatsTotal` | `number` | — | Seat limit |
| `upgradeLabel?` | `string` | `'Upgrade'` | Upgrade or manage button text |
| `onUpgrade?` | `() => void` | — | Called when the upgrade or manage button is clicked |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
