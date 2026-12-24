# SocialFollowerCard

> Followers (S29) — Platform preset · follower count · growth pill · follow button

- Install: `npx shadcn@latest add @glaze/social-follower-card`
- Import: `import { SocialFollowerCard } from '@/components/cards/social-follower-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-follower-card.json

## Usage

```tsx
import { SocialFollowerCard } from '@/components/cards/social-follower-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialFollowerCard
      platform="youtube"
      handle="@LinmoDev"
      followers="58.9K"
      delta="+2.4K"
      verified
      showBell
      trendBars={[38, 52, 46, 68, 74, 86, 100]}
      tone="white"
      onFollowChange={(f) =>
        toast({ title: f ? 'Subscribed to @LinmoDev' : 'Unsubscribed', status: f ? 'normal' : 'info' })
      }
    />
  )
}
```

## Props

### SocialFollowerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'x'` | Platform preset; sets the icon, color and default verb |
| `platformName?` | `string` | — | Platform name override (defaults to the preset name) |
| `handle` | `string` | — | Account handle, e.g. @linmo_ui |
| `followers` | `string` | — | Follower / subscriber count in large type, e.g. 42.8K |
| `metricLabel?` | `string` | — | Follower unit label (defaults to the platform preset) |
| `delta?` | `string` | — | Recent growth tag, e.g. +1.2K |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of the growth tag |
| `verified?` | `boolean` | `false` | Whether to show the verified badge |
| `defaultFollowing?` | `boolean` | `false` | Initial follow/subscribe state |
| `showBell?` | `boolean` | `false` | Whether to show the notification bell button (suits YouTube / Bilibili / podcasts) |
| `trendBars?` | `number[]` | — | Optional 7-day mini bar growth values (0–100) |
| `followLabel?` | `string` | — | Follow button text override |
| `followingLabel?` | `string` | — | Following button text override |
| `icon?` | `React.ReactNode` | — | Custom icon override |
| `href?` | `string` | — | External profile link |
| `onFollowChange?` | `(following: boolean) => void` | — | Called when follow is toggled |
| `tone?` | `TileTone` | `'white'` | Card tone |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
