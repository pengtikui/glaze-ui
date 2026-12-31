# SocialLinksStackCard

> Link Stack (T16) — Avatar header · stacked pill links · social icon footer

- Install: `npx shadcn@latest add @glaze/social-links-stack-card`
- Import: `import { SocialLinksStackCard } from '@/components/cards/social-links-stack-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-links-stack-card.json

## Usage

```tsx
import { SocialLinksStackCard } from '@/components/cards/social-links-stack-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialLinksStackCard
      name="Linmo"
      handle="@linmo.design"
      initials="L"
      avatarHue="lilac"
      verified
      tone="white"
      links={[
        { id: 'l1', title: 'Open source', subtitle: 'GitHub · 132 repos', platform: 'github', badge: '4.6K ★' },
        { id: 'l2', title: 'Bilibili channel', subtitle: 'New every Friday', platform: 'bilibili', badge: '92.4K' },
        { id: 'l3', title: 'RedNote', subtitle: 'Color and layout notes', platform: 'xiaohongshu', badge: 'HOT' },
        { id: 'l4', title: 'Podcast', subtitle: 'EP.28 Indie creator interview', platform: 'xiaoyuzhou', badge: 'NEW' },
        { id: 'l5', title: 'Members club', subtitle: 'Q&A and portfolio reviews', platform: 'zsxq', badge: '3.2K' },
      ]}
      socialBar={['x', 'github', 'bilibili', 'xiaohongshu', 'wechat']}
      onLinkClick={(item) => toast({ title: `Opening ${item.title}`, status: 'info' })}
      onSocialClick={(p) => toast({ title: `Opening ${p}`, status: 'info' })}
    />
  )
}
```

## Props

### SocialLinksStackCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Creator name |
| `handle` | `string` | — | Handle or one-line subtitle |
| `avatarSrc?` | `string` | — | Avatar image URL (optional) |
| `initials` | `string` | — | Avatar initials |
| `avatarHue?` | `Hue` | `'accent'` | Avatar color |
| `verified?` | `boolean` | `false` | Verified badge |
| `links` | `SocialLinksStackItem[]` | — | Featured links shown stacked (4–5 recommended) |
| `socialBar?` | `SocialPlatformId[]` | `[]` | Social icon platforms at the bottom (65 platform presets available); omit to hide the row |
| `onLinkClick?` | `(item: SocialLinksStackItem) => void` | — | Called when a link is clicked |
| `onSocialClick?` | `(platform: SocialPlatformId) => void` | — | Called when a social icon at the bottom is clicked |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`SocialLinksStackItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `subtitle` | `string` | No |
| `platform` | `SocialPlatformId` | No |
| `hue` | `Hue` | No |
| `badge` | `string` | No |
| `href` | `string` | No |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
