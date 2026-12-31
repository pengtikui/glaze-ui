# ProfileCard

> Profile Bio (W12) — Verified avatar · bio/role · follow/share actions or 3-column stats

- Install: `npx shadcn@latest add @glaze/profile-card`
- Import: `import { ProfileCard } from '@/components/cards/profile-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/profile-card.json

## Usage

```tsx
import { ProfileCard } from '@/components/cards/profile-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <ProfileCard
      tone="white"
      name="Linmo"
      handle="@linmo.design"
      initials="L"
      avatarHue="periwinkle"
      verified
      status="normal"
      statusLabel="Online"
      bio="Independent designer. I design interfaces, write code, and sometimes make videos."
      location="New York · UTC-5"
      tags={['UI design', 'React', 'Open source']}
      profileUrl="https://linmo.design"
      onFollowChange={(f) => toast({ title: f ? 'Following Linmo' : 'Unfollowed', status: 'normal' })}
      onShare={(url) => toast({ title: 'Profile link copied', description: url, status: 'info' })}
    />
  )
}
```

## Props

### ProfileCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Name or creator display name |
| `role?` | `string` | — | Title or subtitle (business card mode) |
| `handle?` | `string` | — | Account handle (creator mode, e.g. `@pengtikui`) |
| `bio?` | `string` | — | Bio |
| `avatarSrc?` | `string` | — | Avatar image URL |
| `initials` | `string` | — | Avatar initials fallback |
| `avatarHue?` | `Hue` | `'accent'` | Avatar hue |
| `verified?` | `boolean` | `false` | Whether to show the verified badge |
| `status?` | `Status` | `'normal'` | Online or work status |
| `statusLabel?` | `string` | — | Status text (shows a status pill in the top-right corner when passed) |
| `location?` | `string` | — | City or location |
| `tags?` | `string[]` | `[]` | Identity tags (shows up to 3) |
| `stats?` | `ProfileStatItem[]` | — | Three stats at the bottom (business card mode) |
| `profileUrl?` | `string` | — | Profile link copied by the share button; omit to hide the button |
| `following?` | `boolean` | — | Follow state (controlled) |
| `defaultFollowing?` | `boolean` | `false` | Default follow state |
| `onFollowChange?` | `(following: boolean) => void` | — | Called when follow is toggled (shows the follow button when passed) |
| `onShare?` | `(url: string) => void` | — | Called when the profile link is copied |

### Types

**`ProfileStatItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Metric label |
| `value` | `string` | Yes | Metric value |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
