# VinylCard

> Vinyl Record (S48) — Record label cover · track and artist · spins while playing

- Install: `npx shadcn@latest add @glaze/vinyl-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { VinylCard } from '@/components/cards/vinyl-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/vinyl-card.json

## Usage

```tsx
import { VinylCard } from '@/components/cards/vinyl-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return <VinylCard title="Slow Train to the Sea" artist="South Wind" cover={SCENES.waves} defaultPlaying />
}
```

## Props

### VinylCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Track name |
| `artist` | `string` | — | Artist name |
| `cover` | `string` | — | Cover image printed on the record label |
| `defaultPlaying?` | `boolean` | `false` | Whether the record is spinning at first |
| `onPlayingChange?` | `(playing: boolean) => void` | — | Called when playback starts or stops |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
