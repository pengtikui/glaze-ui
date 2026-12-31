# FloorDirectoryCard

> Floor Directory (T41) — Building section · shops · lift position

- Install: `npx shadcn@latest add @glaze/floor-directory-card`
- Import: `import { FloorDirectoryCard } from '@/components/cards/floor-directory-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/floor-directory-card.json

## Usage

```tsx
import { FloorDirectoryCard } from '@/components/cards/floor-directory-card'

export function Example() {
  return (
    <FloorDirectoryCard
      building="Pomelo Store"
      defaultFloor="3F"
      floors={[
        { label: '5F', name: 'Cinema and dining', shops: ['Lightspot Cinema', 'Mia’s Hot Pot'], hue: 'lilac' },
        { label: '4F', name: 'Kids and toys', shops: ['Rocking Horse', 'Block Shop'], hue: 'rose' },
        { label: '3F', name: 'Home', shops: ['One Room', 'Northside Lamps', 'Paper Cup Coffee'], hue: 'peach' },
        { label: '2F', name: 'Clothing', shops: ['Slow Thread', 'Oak & Rye'], hue: 'lemon' },
        { label: '1F', name: 'Beauty and jewelry', shops: ['Egret', 'Verdant'], hue: 'mint' },
        { label: 'B1', name: 'Groceries and parking', shops: ['Pomelo Fresh', 'Parking'], hue: 'aqua' },
      ]}
    />
  )
}
```

## Props

### FloorDirectoryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `building` | `string` | — | Building name |
| `floors` | `DirectoryFloor[]` | — | Floors from top to bottom |
| `defaultFloor?` | `string` | — | Label of the floor you are on |
| `onFloorChange?` | `(floor: DirectoryFloor) => void` | — | Called when a floor is picked |

### Types

**`DirectoryFloor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | `5F`, `B1` |
| `name` | `string` | Yes | — |
| `shops` | `string[]` | Yes | Shops shown while the floor is picked |
| `hue` | `Hue` | Yes | — |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
