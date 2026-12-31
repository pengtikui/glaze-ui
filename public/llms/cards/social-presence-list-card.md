# SocialPresenceListCard

> Multi-Platform Presence (T17) — Overall availability status · live platform activity and follower rows

- Install: `npx shadcn@latest add @glaze/social-presence-list-card`
- Import: `import { SocialPresenceListCard } from '@/components/cards/social-presence-list-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-presence-list-card.json

## Usage

```tsx
import { SocialPresenceListCard } from '@/components/cards/social-presence-list-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialPresenceListCard
      title="Platform status"
      overallStatus="normal"
      overallLabel="4 online"
      tone="white"
      accounts={[
        { id: 'p1', platform: 'bilibili', handle: 'LinmoDesign', status: 'error', statusText: 'Live · Coding', followers: '92.4K' },
        { id: 'p2', platform: 'github', handle: '@pengtikui', status: 'normal', statusText: 'Pushed 3 commits', followers: '38.1K' },
        { id: 'p3', platform: 'netease-music', handle: 'Linmo’s playlist', status: 'info', statusText: 'Listening · Starlight', followers: '4.2K' },
        { id: 'p4', platform: 'discord', handle: 'linmo#0420', status: 'normal', statusText: 'Online', followers: '6.2K' },
        { id: 'p5', platform: 'xiaohongshu', handle: '@linmo.talks', status: 'warning', statusText: 'Posted 28 min ago', followers: '68.5K' },
      ]}
      onAccountClick={(acc) => toast({ title: `${acc.handle} · ${acc.statusText}`, status: 'info' })}
    />
  )
}
```

## Props

### SocialPresenceListCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Platforms'` | Card title |
| `overallStatus?` | `Status` | `'normal'` | Overall availability status |
| `overallLabel?` | `string` | `'Online'` | Overall status text |
| `accounts` | `SocialPresenceItem[]` | — | Live status entries per platform (65 platforms available, 4–5 recommended) |
| `onAccountClick?` | `(item: SocialPresenceItem) => void` | — | Called when an entry is clicked |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`SocialPresenceItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `platform` | `SocialPlatformId` | Yes |
| `platformName` | `string` | No |
| `handle` | `string` | Yes |
| `status` | `Status` | Yes |
| `statusText` | `string` | Yes |
| `followers` | `string` | No |
| `href` | `string` | No |

## Built from

- UI components: [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
