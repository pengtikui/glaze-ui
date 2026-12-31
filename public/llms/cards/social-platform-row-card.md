# SocialPlatformRowCard

> Platform Followers (W30) — Total audience · 4-platform follower counts and growth rates

- Install: `npx shadcn@latest add @glaze/social-platform-row-card`
- Import: `import { SocialPlatformRowCard } from '@/components/cards/social-platform-row-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-platform-row-card.json

## Usage

```tsx
import { SocialPlatformRowCard } from '@/components/cards/social-platform-row-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialPlatformRowCard
      title="Followers"
      totalFollowers="248.6K"
      totalDelta="+7.4%"
      tone="white"
      platforms={[
        { id: 'bili', platform: 'bilibili', followers: '92.4K', delta: '+8.2%' },
        { id: 'xhs', platform: 'xiaohongshu', followers: '68.5K', delta: '+11%' },
        { id: 'x', platform: 'x', followers: '49.6K', delta: '+4.1%' },
        { id: 'gh', platform: 'github', followers: '38.1K', delta: '+5.2%' },
      ]}
      onPlatformClick={(item) => toast({ title: `Open ${item.label ?? item.platform} profile`, description: `${item.followers} followers`, status: 'info' })}
    />
  )
}
```

## Props

### SocialPlatformRowCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Total followers'` | Card title, e.g. Followers by platform |
| `totalFollowers` | `string` | — | Total followers across platforms, e.g. 286.4K |
| `totalDelta?` | `string` | — | Overall growth tag, e.g. +6.8% |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of overall growth |
| `platforms` | `SocialPlatformRowItem[]` | — | 3–4 core social platform entries |
| `onPlatformClick?` | `(item: SocialPlatformRowItem) => void` | — | Called when a platform entry is clicked |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`SocialPlatformRowItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `platform` | `SocialPlatformId` | Yes |
| `label` | `string` | No |
| `followers` | `string` | Yes |
| `delta` | `string` | No |
| `hue` | `Hue` | No |
| `href` | `string` | No |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
