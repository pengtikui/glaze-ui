# SocialMilestoneFeedCard

> Follower Milestones (T18) — Cross-platform achievement timeline · platform icons and stat pills

- Install: `npx shadcn@latest add @glaze/social-milestone-feed-card`
- Import: `import { SocialMilestoneFeedCard } from '@/components/cards/social-milestone-feed-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-milestone-feed-card.json

## Usage

```tsx
import { SocialMilestoneFeedCard } from '@/components/cards/social-milestone-feed-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialMilestoneFeedCard
      title="Milestones"
      summary="Last 90 days"
      tone="white"
      milestones={[
        { id: 'm1', platform: 'bilibili', title: 'Hit 100K followers', metric: '100K followers', date: 'Nov 24' },
        { id: 'm2', platform: 'xiaohongshu', title: 'Color tutorial went viral', metric: '124K likes', date: 'Nov 12' },
        { id: 'm3', platform: 'github', title: 'Repo hit weekly trending', metric: '4.6K ★', date: 'Oct 29' },
        { id: 'm4', platform: 'youtube', title: 'Video passed 100K views', metric: '108K views', date: 'Oct 14' },
        { id: 'm5', platform: 'xiaoyuzhou', title: 'Podcast passed 30K subs', metric: '31.2K subs', date: 'Sep 28' },
      ]}
      onSelect={(item) => toast({ title: item.title, description: item.metric, status: 'normal' })}
    />
  )
}
```

## Props

### SocialMilestoneFeedCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Milestones'` | Card title |
| `summary?` | `string` | — | Subtitle or yearly stats, e.g. 2026 creator milestones |
| `milestones` | `SocialMilestoneItem[]` | — | Cross-platform follower and viral post milestones (4–5 recommended) |
| `onSelect?` | `(item: SocialMilestoneItem) => void` | — | Called when a milestone is clicked |
| `tone?` | `TileTone` | `'white'` | Card tone |

### Types

**`SocialMilestoneItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `platform` | `SocialPlatformId` | Yes |
| `title` | `string` | Yes |
| `metric` | `string` | Yes |
| `date` | `string` | Yes |
| `hue` | `Hue` | No |
| `href` | `string` | No |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
