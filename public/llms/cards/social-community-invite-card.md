# SocialCommunityInviteCard

> Community Invite (S33) — Online status dot · member avatars · one-click join button

- Install: `npx shadcn@latest add @glaze/social-community-invite-card`
- Import: `import { SocialCommunityInviteCard } from '@/components/cards/social-community-invite-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-community-invite-card.json

## Usage

```tsx
import { SocialCommunityInviteCard } from '@/components/cards/social-community-invite-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialCommunityInviteCard
      platform="discord"
      communityName="Indie Devs"
      subtitle="Voice chat Thu 20:00"
      onlineCount="348 online"
      memberCount="12.4K members"
      members={[
        { label: 'A', hue: 'sky' },
        { label: 'M', hue: 'rose' },
        { label: 'J', hue: 'mint' },
        { label: 'K', hue: 'peach' },
      ]}
      tone="periwinkle"
      onJoinChange={(j) => toast({ title: j ? 'Joined' : 'Left', status: 'normal' })}
    />
  )
}
```

## Props

### SocialCommunityInviteCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'discord'` | Community platform (e.g. discord / telegram / zsxq / qq / slack / feishu / wechat) |
| `communityName` | `string` | — | Community, channel or group name |
| `subtitle?` | `string` | — | One-line description |
| `onlineCount` | `string` | — | Online count text, e.g. 348 online |
| `memberCount` | `string` | — | Total member count text, e.g. 12.4K members |
| `members?` | `{ label: string; hue: Hue; src?: string }[]` | `[]` | Avatars of active members; omit to hide them |
| `inviteUrl?` | `string` | — | Invite link |
| `onJoinChange?` | `(joined: boolean) => void` | — | Called when join is toggled |
| `tone?` | `TileTone` | `'periwinkle'` | Card tone |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
