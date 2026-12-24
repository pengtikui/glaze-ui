# MenuBoardCard

> Menu Board (F26) — Restaurant · dishes by section · prices · spicy and vegetarian marks

- Install: `npx shadcn@latest add @glaze/menu-board-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { MenuBoardCard } from '@/components/cards/menu-board-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/menu-board-card.json

## Usage

```tsx
import { MenuBoardCard } from '@/components/cards/menu-board-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <MenuBoardCard
      title="Alley Kitchen"
      meta="11:00–21:30"
      picture={SCENES.noodles}
      sections={[
        {
          name: 'Noodles',
          items: [
            { name: 'Braised beef', price: 16 },
            { name: 'Peppercorn chicken', price: 14, spicy: true },
            { name: 'Mushroom broth', price: 13, vegetarian: true },
            { name: 'Scallion oil', price: 11, vegetarian: true },
          ],
        },
        {
          name: 'Sides',
          items: [
            { name: 'Smashed cucumber', price: 7, vegetarian: true },
            { name: 'Chili chicken', price: 12, spicy: true },
            { name: 'Sweet lotus root', price: 8, soldOut: true },
            { name: 'Soft egg', price: 3 },
          ],
        },
        {
          name: 'Drinks',
          items: [
            { name: 'Iced soy milk', price: 5 },
            { name: 'Plum juice', price: 6 },
            { name: 'Warm rice wine', price: 9 },
          ],
        },
      ]}
    />
  )
}
```

## Props

### MenuBoardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Restaurant or menu name |
| `meta?` | `string` | — | Opening hours or the day it is for |
| `picture?` | `string` | — | Picture beside the menu |
| `sections` | `MenuBoardSection[]` | — | Menu sections, each with a heading and its dishes |
| `currency?` | `string` | `''` | Currency symbol; leave empty to show numbers alone |

### Types

**`MenuBoardSection`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `items` | `MenuBoardItem[]` | Yes |

**`MenuBoardItem`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `price` | `number` | Yes |
| `spicy` | `boolean` | No |
| `vegetarian` | `boolean` | No |
| `soldOut` | `boolean` | No |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
