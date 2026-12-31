# SocialVideoDropCard

> Latest Video (W33) — Pastel thumbnail · subscribe and watch-later controls · view metrics

- Install: `npx shadcn@latest add @glaze/social-video-drop-card`
- Import: `import { SocialVideoDropCard } from '@/components/cards/social-video-drop-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-video-drop-card.json

## Usage

```tsx
import { SocialVideoDropCard } from '@/components/cards/social-video-drop-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialVideoDropCard
      platform="bilibili"
      title="Rebuilding my homepage in a weekend"
      subtitle="EP.42 · Design & frontend"
      duration="18:42"
      views="84.2K views"
      likes="6.4K"
      publishedAt="Updated yesterday"
      tone="white"
      onPlay={() => toast({ title: 'Opening on Bilibili', status: 'info' })}
      onSubscribeChange={(s) => toast({ title: s ? 'Following creator' : 'Unfollowed', status: 'normal' })}
    />
  )
}
```

## Props

### SocialVideoDropCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'bilibili'` | Platform preset (e.g. bilibili / youtube / douyin / tiktok / xiaoyuzhou / apple-podcasts / spotify) |
| `title` | `string` | — | Video or podcast title |
| `subtitle` | `string` | — | Channel name or episode info, e.g. EP.42 · Design engineering in practice |
| `duration` | `string` | — | Duration badge, e.g. 18:42 |
| `views` | `string` | — | Play count text, e.g. 84.2K plays |
| `likes?` | `string` | — | Like count text (optional), e.g. 6.4K likes |
| `publishedAt?` | `string` | — | Publish time, e.g. Updated yesterday; omit to hide it |
| `coverSrc?` | `string` | — | Cover image URL (optional; uses a pastel gradient cover when not passed) |
| `coverHue?` | `Hue` | — | Cover background |
| `href?` | `string` | — | External play link |
| `onPlay?` | `() => void` | — | Called when play is clicked |
| `onSubscribeChange?` | `(subscribed: boolean) => void` | — | Called when subscribe is clicked |
| `tone?` | `TileTone` | `'white'` | Card tone |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
