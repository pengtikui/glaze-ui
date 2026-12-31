# SocialPostHighlightCard

> Pinned Post (W31) — Account handle · pinned post body · interactive like and engagement counts

- Install: `npx shadcn@latest add @glaze/social-post-highlight-card`
- Import: `import { SocialPostHighlightCard } from '@/components/cards/social-post-highlight-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-post-highlight-card.json

## Usage

```tsx
import { SocialPostHighlightCard } from '@/components/cards/social-post-highlight-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialPostHighlightCard
      platform="x"
      author="Linmo"
      handle="@linmo_ui"
      timestamp="2 hr ago"
      content="New video: I rebuilt my homepage over a weekend. The whole process and every mistake I made along the way."
      pinned
      likes={1284}
      replies="96"
      reposts="312"
      views="48.2K"
      tone="sky"
      onLikeChange={(liked) => toast({ title: liked ? 'Liked' : 'Unliked', status: 'info' })}
    />
  )
}
```

## Props

### SocialPostHighlightCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'w' \| 't' \| 'f'>, 'content'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'x'` | Social platform preset (65 platforms, including X, Xiaohongshu, Weibo, Jike, Threads, Bluesky and Zhihu) |
| `author` | `string` | — | Author display name |
| `handle` | `string` | — | Author account handle |
| `timestamp` | `string` | — | Post time, e.g. 2 hours ago |
| `content` | `string` | — | Pinned or featured post text |
| `pinned?` | `boolean` | `true` | Whether to show the pinned marker |
| `likes` | `number` | — | Initial like count |
| `replies?` | `string` | — | Comment count text; omit to hide it |
| `reposts?` | `string` | — | Repost count text; omit to hide it |
| `views?` | `string` | — | View count text |
| `href?` | `string` | — | External link to the original post |
| `onLikeChange?` | `(liked: boolean) => void` | — | Called when like is toggled |
| `tone?` | `TileTone` | `'white'` | Card tone |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
