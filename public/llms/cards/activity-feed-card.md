# ActivityFeedCard

> Activity Feed (L7) — Avatars · action targets · timestamps

- Install: `npx shadcn@latest add @glaze/activity-feed-card`
- Import: `import { ActivityFeedCard } from '@/components/cards/activity-feed-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/activity-feed-card.json

## Usage

```tsx
import { ActivityFeedCard } from '@/components/cards/activity-feed-card'

export function Example() {
  return (
    <ActivityFeedCard
      tone="white"
      title="Team activity"
      feed={[
        { user: 'Liam Brooks', initials: 'L', hue: 'rose', action: 'merged', target: 'PR #142 Order export', time: '5 min ago' },
        { user: 'Zoe Miller', initials: 'M', hue: 'aqua', action: 'updated', target: 'API docs', time: '22 min ago' },
        { user: 'Will Turner', initials: 'W', hue: 'peach', action: 'released', target: 'v2.3.0', time: '1h ago' },
        { user: 'Chloe Evans', initials: 'O', hue: 'lemon', action: 'approved', target: 'Payment callback review', time: '2h ago' },
      ]}
    />
  )
}
```

## Props

### ActivityFeedCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `feed` | `{ user: string; initials: string; hue: Hue; action: string; target: string; time: string }[]` | — | Activities in display order: who did what to which target, and when |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
