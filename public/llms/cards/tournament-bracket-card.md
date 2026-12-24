# TournamentBracketCard

> Tournament Bracket (F24) — Matches and scores by round · lines to the next round · champion

- Install: `npx shadcn@latest add @glaze/tournament-bracket-card`
- Import: `import { TournamentBracketCard } from '@/components/cards/tournament-bracket-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tournament-bracket-card.json

## Usage

```tsx
import { TournamentBracketCard } from '@/components/cards/tournament-bracket-card'

export function Example() {
  return (
    <TournamentBracketCard
      title="Office Table Tennis Cup"
      rounds={[
        {
          name: 'Quarterfinals',
          matches: [
            { home: { name: 'Lena', hue: 'peach', score: 3 }, away: { name: 'Ryan', hue: 'sky', score: 1 } },
            { home: { name: 'Chase', hue: 'mint', score: 2 }, away: { name: 'Zoe', hue: 'lilac', score: 3 } },
            { home: { name: 'Fiona', hue: 'rose', score: 3 }, away: { name: 'Leo', hue: 'aqua', score: 0 } },
            { home: { name: 'Sonia', hue: 'coral', score: 1 }, away: { name: 'Hale', hue: 'lemon', score: 3 } },
          ],
        },
        {
          name: 'Semifinals',
          matches: [
            { home: { name: 'Lena', hue: 'peach', score: 3 }, away: { name: 'Zoe', hue: 'lilac', score: 2 } },
            { home: { name: 'Fiona', hue: 'rose' }, away: { name: 'Hale', hue: 'lemon' }, time: 'Today 18:00' },
          ],
        },
        { name: 'Final', matches: [{ home: { name: 'Lena', hue: 'peach' }, time: 'Fri 18:30' }] },
      ]}
    />
  )
}
```

## Props

### TournamentBracketCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Name of the tournament |
| `rounds` | `BracketRound[]` | — | Rounds from first to final; each has half as many matches as the one before |

### Types

**`BracketRound`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `matches` | `BracketMatch[]` | Yes |

**`BracketMatch`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `home` | `BracketSide` | No | Leave a side out until it is known |
| `away` | `BracketSide` | No | — |
| `time` | `string` | No | Start time of a match still to come |

**`BracketSide`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `hue` | `Hue` | Yes |
| `score` | `number` | No |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
