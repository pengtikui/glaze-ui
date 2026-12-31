# FeatureFlagCard

> Feature Flag (W66) — Key and environment · on or off · rollout percentage · segments always on

- Install: `npx shadcn@latest add @glaze/feature-flag-card`
- Import: `import { FeatureFlagCard } from '@/components/cards/feature-flag-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/feature-flag-card.json

## Usage

```tsx
import { FeatureFlagCard } from '@/components/cards/feature-flag-card'

export function Example() {
  return (
    <FeatureFlagCard
      flagKey="checkout-one-page"
      description="One-page checkout"
      environment="Production"
      defaultRollout={25}
      segments={['Staff', 'Shanghai']}
    />
  )
}
```

## Props

### FeatureFlagCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `flagKey` | `string` | — | Key used in code |
| `description` | `string` | — | What the flag controls |
| `environment?` | `string` | — | Environment tag |
| `defaultEnabled?` | `boolean` | `true` | Whether the flag is on at first |
| `defaultRollout?` | `number` | `100` | Share of users that get the feature, 0–100 |
| `segments?` | `string[]` | `[]` | Groups that always get it |
| `onChange?` | `(state: { enabled: boolean; rollout: number }) => void` | — | Called when the switch is toggled or the rollout slider is released |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
