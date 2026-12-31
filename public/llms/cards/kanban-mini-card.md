# KanbanMiniCard

> Mini Kanban (L6) — Column counters · stacked task cards

- Install: `npx shadcn@latest add @glaze/kanban-mini-card`
- Import: `import { KanbanMiniCard } from '@/components/cards/kanban-mini-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/kanban-mini-card.json

## Usage

```tsx
import { KanbanMiniCard } from '@/components/cards/kanban-mini-card'

export function Example() {
  return (
    <KanbanMiniCard
      tone="white"
      title="This sprint"
      columns={[
        {
          name: 'In progress',
          hue: 'sky',
          cards: [
            { title: 'Finish API docs', tag: 'Docs', owner: 'Zoe Miller' },
            { title: 'Orders page integration', tag: 'Frontend', owner: 'Liam Brooks' },
          ],
        },
        {
          name: 'Done',
          hue: 'mint',
          cards: [
            { title: 'Refactor payment callback', tag: 'Backend', owner: 'Liam Brooks' },
            { title: 'Login page redesign', tag: 'Design', owner: 'Chloe Evans' },
          ],
        },
      ]}
    />
  )
}
```

## Props

### KanbanMiniCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the board |
| `columns` | `{ name: string hue: Hue cards: { title: string; tag: string; owner: string }[] }[]` | — | Columns with their task cards, only the first two are shown |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
