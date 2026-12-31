# PricingPlansCard

> Pricing Plans (F5) — 3-column plan comparison · highlighted recommended tier

- Install: `npx shadcn@latest add @glaze/pricing-plans-card`
- Import: `import { PricingPlansCard } from '@/components/cards/pricing-plans-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pricing-plans-card.json

## Usage

```tsx
import { PricingPlansCard } from '@/components/cards/pricing-plans-card'

export function Example() {
  return (
    <PricingPlansCard
      tone="white"
      plans={[
        { id: 's', name: 'Standard', price: '$199', period: '/mo', hue: 'sky', features: ['10 members', '5 projects', 'Email support'] },
        { id: 'p', name: 'Pro', price: '$699', period: '/mo', badge: 'Popular', hue: 'periwinkle', highlighted: true, features: ['Unlimited members', 'Unlimited projects', 'Priority support'] },
        { id: 'e', name: 'Enterprise', price: 'Custom', period: 'Annual', hue: 'aqua', features: ['Self-hosted', 'SSO', 'SLA 99.99%'] },
      ]}
    />
  )
}
```

## Props

### PricingPlansCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `plans` | `{ id: string name: string price: string period: string badge?: string hue: Hue features: string[] highlighted?: boolean }[]` | — | Plans side by side, only the first three are shown; highlighted marks the featured one |
| `onSelect?` | `(id: string) => void` | — | Called with the plan id when its button is clicked |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
