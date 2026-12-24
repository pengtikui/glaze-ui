# MusicPlayerPage

> Page 32 · Music Player — A spinning record, synced lyrics, and an album shelf.

- Lyrics follow the song; click a line to jump there
- Shuffle, repeat, and volume
- Switch between lyrics and queue

- Install: `npx shadcn@latest add @glaze/page-music-player`
- Import: `import { MusicPlayerPage } from '@/components/pages/music-player-page'`
- Category: life
- Color mode and palette: harmonious / `glaze-studio` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/music-player?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-music-player.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { MusicPlayerPage } from '@/components/pages/music-player-page'

export default function Page() {
  return <MusicPlayerPage />
}
```

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [toggle](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
