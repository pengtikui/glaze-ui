# MediaPlayerCard

> Media Player (W10) — Cover art · play/pause/skip · scrubber bar · compact S mode

- Install: `npx shadcn@latest add @glaze/media-player-card`
- Import: `import { MediaPlayerCard } from '@/components/cards/media-player-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/media-player-card.json

## Usage

```tsx
import { MediaPlayerCard } from '@/components/cards/media-player-card'

export function Example() {
  return <MediaPlayerCard tone="lilac-dark" title="Night Drive Synth" artist="Studio Mix · Hi-Res" duration="03:42" progress={62} />
}
```

## Props

### MediaPlayerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Track or podcast episode title |
| `artist` | `string` | — | Artist or podcast show name |
| `platform?` | `SocialPlatformId` | — | Optional streaming platform key (e.g. spotify / netease-music / xiaoyuzhou) |
| `coverSrc?` | `string` | — | Optional cover image URL |
| `coverHue?` | `Hue` | — | Hue of the cover and waveform |
| `elapsed?` | `string` | — | Elapsed time text (shown in wide mode; estimated from progress and duration by default) |
| `duration?` | `string` | — | Total duration text, e.g. `03:42`; omit to hide it |
| `progress?` | `number` | `0` | Playback progress (0–100, shown in wide mode) |
| `playing?` | `boolean` | — | Playing state (controlled) |
| `defaultPlaying?` | `boolean` | `true` | Default playing state |
| `onPlayingChange?` | `(playing: boolean) => void` | — | Called when play/pause is toggled |
| `liked?` | `boolean` | — | Favorite state (controlled) |
| `defaultLiked?` | `boolean` | `false` | Default favorite state |
| `onLikeChange?` | `(liked: boolean) => void` | — | Called when favorite is toggled |
| `onPrev?` | `() => void` | — | Called for the previous track |
| `onNext?` | `() => void` | — | Called for the next track |

## Built from

- UI components: [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
