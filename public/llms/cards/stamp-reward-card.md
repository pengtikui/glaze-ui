# StampRewardCard

> Stamp Card (W71) — Shop · stamps · how many are left for the reward

- Install: `npx shadcn@latest add @glaze/stamp-reward-card`
- Import: `import { StampRewardCard } from '@/components/cards/stamp-reward-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/stamp-reward-card.json

## Usage

```tsx
import { StampRewardCard } from '@/components/cards/stamp-reward-card'

export function Example() {
  return <StampRewardCard shop="Hillside Coffee" reward="a latte" defaultStamps={7} />
}
```

## Props

### StampRewardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shop` | `string` | — | Shop name |
| `reward` | `string` | — | What a full card is worth |
| `total?` | `number` | `10` | Stamps needed; the last spot is the reward |
| `defaultStamps?` | `number` | `0` | Stamps collected at first |
| `icon?` | `React.ReactNode` | `<CoffeeIcon weight="fill" />` | Icon pressed onto each collected spot |
| `onRedeem?` | `() => void` | — | Called when a full card is redeemed; the card then starts over |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
