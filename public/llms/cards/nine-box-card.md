# NineBoxCard

> Nine-Box Grid (L52) — Performance and potential grid · move people by drag or arrow keys

- Install: `npx shadcn@latest add @glaze/nine-box-card`
- Import: `import { NineBoxCard } from '@/components/cards/nine-box-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/nine-box-card.json

## Usage

```tsx
import { NineBoxCard } from '@/components/cards/nine-box-card'

export function Example() {
  return (
    <NineBoxCard
      title="Store manager review"
      people={[
        { id: 'fang', name: 'Fay Fang', initials: 'F', hue: 'peach', performance: 2, potential: 2 },
        { id: 'he', name: 'Joe Hartley', initials: 'J', hue: 'sky', performance: 1, potential: 2 },
        { id: 'song', name: 'Ning Song', initials: 'N', hue: 'mint', performance: 1, potential: 1 },
        { id: 'luo', name: 'Leo Rossi', initials: 'L', hue: 'lilac', performance: 1, potential: 1 },
        { id: 'xu', name: 'Anna Xu', initials: 'A', hue: 'rose', performance: 2, potential: 1 },
        { id: 'lin', name: 'Suri Lin', initials: 'S', hue: 'aqua', performance: 2, potential: 0 },
        { id: 'zhou', name: 'Evan Zhou', initials: 'E', hue: 'lemon', performance: 1, potential: 0 },
        { id: 'chen', name: 'Owen Chen', initials: 'O', hue: 'coral', performance: 0, potential: 1 },
      ]}
    />
  )
}
```

## Props

### NineBoxCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `people` | `NineBoxPerson[]` | — | People and the box each one is in |
| `boxes?` | `readonly string[]` | `BOXES` | Box names from the top left to the bottom right |
| `onPeopleChange?` | `(people: NineBoxPerson[]) => void` | — | Called with the new list when someone is moved |

### Types

**`NineBoxPerson`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `name` | `string` | Yes | — |
| `initials` | `string` | Yes | — |
| `hue` | `Hue` | No | — |
| `performance` | `NineBoxLevel` | Yes | 0 below expectations, 2 above |
| `potential` | `NineBoxLevel` | Yes | 0 low, 2 high |

- `NineBoxLevel` = `0 \| 1 \| 2`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@dnd-kit/react`, `cn`
