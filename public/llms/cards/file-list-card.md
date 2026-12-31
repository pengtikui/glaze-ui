# FileListCard

> Recent Files (T6) — File type icons · file sizes and timestamps

- Install: `npx shadcn@latest add @glaze/file-list-card`
- Import: `import { FileListCard } from '@/components/cards/file-list-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/file-list-card.json

## Usage

```tsx
import { FileListCard } from '@/components/cards/file-list-card'

export function Example() {
  return (
    <FileListCard
      tone="white"
      title="Recent files"
      files={[
        { name: 'Q4-quote.pdf', type: 'pdf', size: '4.2 MB', updated: '10 min ago' },
        { name: 'billing.ts', type: 'code', size: '3.8 KB', updated: '1h ago' },
        { name: 'homepage-redesign.png', type: 'img', size: '1.6 MB', updated: 'Yesterday' },
        { name: 'release-notes.md', type: 'doc', size: '18 KB', updated: '2 days ago' },
      ]}
    />
  )
}
```

## Props

### FileListCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `files` | `{ name: string; type: 'doc' \| 'pdf' \| 'img' \| 'code'; size: string; updated: string }[]` | — | Files in display order; `size` and `updated` are preformatted text |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
