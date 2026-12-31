# PainMapCard

> Pain Map (T49) — Front and back body figure · tap an area · pain level

- Install: `npx shadcn@latest add @glaze/pain-map-card`
- Import: `import { PainMapCard } from '@/components/cards/pain-map-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pain-map-card.json

## Usage

```tsx
import { PainMapCard } from '@/components/cards/pain-map-card'

export function Example() {
  return <PainMapCard defaultSide="back" defaultLevels={{ 'back-waist': 3, 'back-shoulder-b': 1, 'back-neck': 2, 'front-knee-a': 1 }} />
}
```

## Props

### PainMapCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Pain map'` | Question above the figure |
| `defaultLevels?` | `Record<string, PainLevel>` | `{}` | Pain levels marked at first, by area id such as `back-waist` |
| `defaultSide?` | `'front' \| 'back'` | `'front'` | Side shown at first |
| `onAreasChange?` | `(areas: PainArea[]) => void` | — | Called with every marked area when one changes |

### Types

**`PainArea`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | `front-` or `back-` and the body part, such as `back-waist` |
| `label` | `string` | Yes | Name of the body part |
| `level` | `PainLevel` | Yes | 1 mild, 2 moderate, 3 severe |

**`BodyPart`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `front` | `string` | Yes | — |
| `back` | `string` | Yes | — |
| `shape` | `[number, number, number, number, number]` | Yes | x, y, width, height and corner radius |

- `PainLevel` = `0 \| 1 \| 2 \| 3`

## Built from

- UI components: [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
