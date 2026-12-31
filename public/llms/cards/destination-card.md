# DestinationCard

> Destination (T34) — Full-bleed picture · place and region · price · save

- Install: `npx shadcn@latest add @glaze/destination-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { DestinationCard } from '@/components/cards/destination-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/destination-card.json

## Usage

```tsx
import { DestinationCard } from '@/components/cards/destination-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return <DestinationCard picture={SCENES.moganshan} region="Zhejiang" name="Moganshan" price="$180" />
}
```

## Props

### DestinationCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'s' \| 'w' \| 't' \| 'l'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `picture` | `string` | — | Picture that fills the card |
| `name` | `string` | — | Name of the destination |
| `region?` | `string` | — | Country or region |
| `price?` | `string` | — | Price with currency, e.g. `¥1,280` |
| `action?` | `string` | `'See trip'` | Label of the main button |
| `defaultSaved?` | `boolean` | `false` | Whether the destination is saved at first |
| `onSavedChange?` | `(saved: boolean) => void` | — | Called with the new state when the heart button is toggled |
| `onOpen?` | `() => void` | — | Called when the main button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
