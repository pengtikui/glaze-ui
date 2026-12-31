# QuickNoteCard

> Quick Note (W19) — Editable note area · character count

- Install: `npx shadcn@latest add @glaze/quick-note-card`
- Import: `import { QuickNoteCard } from '@/components/cards/quick-note-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quick-note-card.json

## Usage

```tsx
import { QuickNoteCard } from '@/components/cards/quick-note-card'

export function Example() {
  return <QuickNoteCard tone="lemon" tag="Work" defaultValue="Send the quote to the client by Friday. Attach last year’s contract." />
}
```

## Props

### QuickNoteCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Quick note'` | Card title |
| `value?` | `string` | — | Note content (controlled) |
| `defaultValue?` | `string` | `''` | Default note content |
| `onValueChange?` | `(value: string) => void` | — | Called when the content changes |
| `tag?` | `string` | — | Group tag before the character count; omit to hide it |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
