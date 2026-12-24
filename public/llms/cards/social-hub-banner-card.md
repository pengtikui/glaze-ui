# SocialHubBannerCard

> Social Hub Banner (F17) — Creator profile · total followers · 4-column platform grid · featured bar

- Install: `npx shadcn@latest add @glaze/social-hub-banner-card`
- Import: `import { SocialHubBannerCard } from '@/components/cards/social-hub-banner-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-hub-banner-card.json

## Usage

```tsx
import { SocialHubBannerCard } from '@/components/cards/social-hub-banner-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialHubBannerCard
      name="Linmo"
      handle="@linmo.design"
      bio="Independent designer. I design interfaces, write code, and post everywhere."
      initials="L"
      avatarHue="periwinkle"
      verified
      location="New York · Remote"
      tags={['UI design', 'Open source', 'Video']}
      status="normal"
      statusLabel="Online"
      totalAudience="312.6K"
      audienceDelta="+8.4% / 30 days"
      profileUrl="https://linmo.design"
      tone="white"
      platforms={[
        { id: 'h1', platform: 'bilibili', handle: 'LinmoDesign', followers: '92.4K', delta: '+8.2%', status: 'error', statusText: 'Live' },
        { id: 'h2', platform: 'xiaohongshu', handle: '@linmo.talks', followers: '68.5K', delta: '+11%', status: 'normal', statusText: 'Just posted' },
        { id: 'h3', platform: 'youtube', handle: '@LinmoDev', followers: '58.9K', delta: '+9.4%', status: 'normal', statusText: 'Weekly' },
        { id: 'h4', platform: 'x', name: 'X (Twitter)', handle: '@linmo_ui', followers: '49.6K', delta: '+4.1%', status: 'normal', statusText: 'Active' },
        { id: 'h5', platform: 'github', handle: 'pengtikui', followers: '38.1K', delta: '+5.2%', status: 'normal', statusText: 'Just committed' },
        { id: 'h6', platform: 'wechat-mp', handle: 'Linmo Design Eng', followers: '24.8K', delta: '+6.0%', status: 'info', statusText: 'Fridays' },
        { id: 'h7', platform: 'xiaoyuzhou', handle: 'Design Waves FM', followers: '31.2K', delta: '+14%', status: 'info', statusText: 'New episode' },
        { id: 'h8', platform: 'figma', handle: '@linmo', followers: '19.4K', delta: '+7.1%', status: 'normal', statusText: 'New file' },
      ]}
      onPlatformClick={(item) => toast({ title: `Open ${item.name ?? item.platform}`, description: `${item.handle} · ${item.followers}`, status: 'info' })}
      onShare={(url) => toast({ title: 'Profile link copied', description: url, status: 'info' })}
      onFollowChange={(f) => toast({ title: f ? 'Following Linmo' : 'Unfollowed', status: 'normal' })}
    />
  )
}
```

## Props

### SocialHubBannerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Creator name |
| `handle` | `string` | — | Main account handle |
| `bio` | `string` | — | Bio |
| `avatarSrc?` | `string` | — | Avatar URL |
| `initials` | `string` | — | Avatar initials |
| `avatarHue?` | `Hue` | `'accent'` | Avatar color |
| `verified?` | `boolean` | `false` | Whether verified |
| `location?` | `string` | — | Location |
| `tags?` | `string[]` | `[]` | Identity tags |
| `status?` | `Status` | `'normal'` | Overall live status |
| `statusLabel?` | `string` | `'Online'` | Status text |
| `totalAudience` | `string` | — | Total followers across platforms |
| `audienceDelta?` | `string` | — | Net growth over the last 30 days |
| `profileUrl?` | `string` | — | Link copied by the share button; omit to hide the button |
| `platforms` | `SocialHubPlatformItem[]` | — | 4–8 platform tiles (65 platform presets available) |
| `showCategoryFilter?` | `boolean` | `true` | Whether to show the platform category filter pills |
| `featured?` | `SocialHubFeaturedLink` | — | Optional featured work/project strip at the bottom |
| `onPlatformClick?` | `(item: SocialHubPlatformItem) => void` | — | Called when a platform tile is clicked |
| `onShare?` | `(url: string) => void` | — | Called when the profile link is copied |
| `onFollowChange?` | `(following: boolean) => void` | — | Called when follow is toggled |

### Types

**`SocialHubPlatformItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `platform` | `SocialPlatformId` | Yes |
| `name` | `string` | No |
| `handle` | `string` | Yes |
| `followers` | `string` | Yes |
| `delta` | `string` | No |
| `status` | `Status` | No |
| `statusText` | `string` | No |
| `hue` | `Hue` | No |
| `href` | `string` | No |

**`SocialHubFeaturedLink`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `badge` | `string` | Yes | Featured tag, e.g. `New open source` |
| `title` | `string` | Yes | Featured title |
| `subtitle` | `string` | Yes | Featured description |
| `href` | `string` | No | External link |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
