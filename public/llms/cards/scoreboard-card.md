# ScoreboardCard

> Scoreboard (W72) — Score of both teams · match clock · goals

- Install: `npx shadcn@latest add @glaze/scoreboard-card`
- Import: `import { ScoreboardCard } from '@/components/cards/scoreboard-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scoreboard-card.json

## Usage

```tsx
import { ScoreboardCard } from '@/components/cards/scoreboard-card'

export function Example() {
  return (
    <ScoreboardCard
      home={{ name: 'Harbor United', score: 2, hue: 'coral' }}
      away={{ name: 'Northside', score: 1, hue: 'sky' }}
      clock="67:20"
      competition="Amateur League"
      events={[
        { side: 'home', time: "12'", player: 'Ryan' },
        { side: 'away', time: "38'", player: 'Hale' },
        { side: 'home', time: "61'", player: 'Chen' },
      ]}
    />
  )
}
```

## Props

### ScoreboardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'s' \| 'w' \| 'f'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `home` | `ScoreboardTeam` | — | Team shown on the left |
| `away` | `ScoreboardTeam` | — | Team shown on the right |
| `clock` | `string` | — | Shown between the two sides, such as the match clock |
| `competition?` | `string` | — | Competition and round |
| `events?` | `ScoreboardEvent[]` | `[]` | Scoring moments, in order |

### Types

**`ScoreboardTeam`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `score` | `number` | Yes |
| `hue` | `Hue` | Yes |

**`ScoreboardEvent`**

| Field | Type | Required |
| --- | --- | --- |
| `side` | `'home' \| 'away'` | Yes |
| `time` | `string` | Yes |
| `player` | `string` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
