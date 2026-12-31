# PrizeWheelCard

> Prize Wheel (L43) — Wheel of prizes · spins left · result

- Install: `npx shadcn@latest add @glaze/prize-wheel-card`
- Import: `import { PrizeWheelCard } from '@/components/cards/prize-wheel-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/prize-wheel-card.json

## Usage

```tsx
import { PrizeWheelCard } from '@/components/cards/prize-wheel-card'

export function Example() {
  return (
    <PrizeWheelCard
      title="Spend $40, take a spin"
      prizes={[
        { name: '20% off', hue: 'lemon' },
        { name: 'Tote bag', hue: 'mint' },
        { name: 'Try again', hue: 'sky', blank: true },
        { name: 'Free order', hue: 'coral' },
        { name: '$5 off', hue: 'peach' },
        { name: 'Stickers', hue: 'lilac' },
        { name: 'Next time', hue: 'aqua', blank: true },
        { name: 'Hot cocoa', hue: 'rose' },
      ]}
    />
  )
}
```

## Props

### PrizeWheelCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading beside the wheel |
| `prizes` | `WheelPrize[]` | — | Slices of the wheel, clockwise from the top |
| `spins?` | `number` | `3` | Free spins |
| `onSpin?` | `() => number \| Promise<number>` | — | Picks the winning index; ask your server here. Random by default |
| `onWin?` | `(prize: WheelPrize) => void` | — | Called when the wheel stops |

### Types

**`WheelPrize`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `blank` | `boolean` | No | Losing slice: no confetti |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [confetti](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/confetti.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
