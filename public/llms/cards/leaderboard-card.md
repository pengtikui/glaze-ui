# LeaderboardCard

> Leaderboard (T5) — Rank badges · avatars · scores

- Install: `npx shadcn@latest add @glaze/leaderboard-card`
- Import: `import { LeaderboardCard } from '@/components/cards/leaderboard-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/leaderboard-card.json

## Usage

```tsx
import { LeaderboardCard } from '@/components/cards/leaderboard-card'

export function Example() {
  return (
    <LeaderboardCard
      tone="white"
      title="Top contributors this month"
      entries={[
        { name: 'Liam Brooks', initials: 'L', hue: 'rose', score: '142 PR', sub: 'Backend' },
        { name: 'Zoe Miller', initials: 'M', hue: 'aqua', score: '98 PR', sub: 'Frontend' },
        { name: 'Chloe Evans', initials: 'O', hue: 'lemon', score: '76 PR', sub: 'Infra' },
        { name: 'Will Turner', initials: 'W', hue: 'peach', score: '64 PR', sub: 'Docs' },
      ]}
    />
  )
}
```

## Props

### LeaderboardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `entries` | `{ name: string; initials: string; hue: Hue; score: string; sub?: string }[]` | — | Ranked entries, first place first, each with a score and optional second line |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
