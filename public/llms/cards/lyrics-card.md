# LyricsCard

> Lyrics (T36) — Lyrics lit line by line · track · play button

- Install: `npx shadcn@latest add @glaze/lyrics-card`
- Import: `import { LyricsCard } from '@/components/cards/lyrics-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/lyrics-card.json

## Usage

```tsx
import { LyricsCard } from '@/components/cards/lyrics-card'

export function Example() {
  return (
    <LyricsCard
      title="Slow Train to the Sea"
      artist="South Wind"
      defaultLine={2}
      lines={['Leave the alarm clock in the drawer', 'Fields go by in little squares', 'We took the slowest train', 'To see a sea without a name', 'You said the waves were turning pages', 'And never folded one', 'So let’s ride one more stop']}
    />
  )
}
```

## Props

### LyricsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Song title |
| `artist` | `string` | — | Artist name |
| `lines` | `string[]` | — | Lyric lines in singing order |
| `defaultLine?` | `number` | `0` | Line sung at first, starting at 0 |
| `secondsPerLine?` | `number` | `3` | Seconds per line while playing |
| `onLineChange?` | `(index: number) => void` | — | Called when another line is sung |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
