# ReadingProgressCard

> Reading Progress (S44) — Cover · title and author · page progress · time left

- Install: `npx shadcn@latest add @glaze/reading-progress-card`
- Import: `import { ReadingProgressCard } from '@/components/cards/reading-progress-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: learning
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/reading-progress-card.json

## Usage

```tsx
import { ReadingProgressCard } from '@/components/cards/reading-progress-card'

export function Example() {
  return <ReadingProgressCard title="Thinking in Systems" author="Donella Meadows" page={218} totalPages={352} timeLeft="About 3 hours left" hue="peach" />
}
```

## Props

### ReadingProgressCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Book title |
| `author` | `string` | — | Author of the book |
| `page` | `number` | — | Current page |
| `totalPages` | `number` | — | Number of pages |
| `timeLeft?` | `string` | — | Time left at the current speed |
| `cover?` | `string` | — | Cover image; a plain cover in `hue` is drawn without it |
| `hue?` | `Hue` | `'accent'` | Color of the plain cover |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
