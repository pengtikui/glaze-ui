# NpsScoreCard

> NPS Score (W55) — NPS figure · promoter/passive/detractor 3-segment distribution bar

- Install: `npx shadcn@latest add @glaze/nps-score-card`
- Import: `import { NpsScoreCard } from '@/components/cards/nps-score-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/nps-score-card.json

## Usage

```tsx
import { NpsScoreCard } from '@/components/cards/nps-score-card'

export function Example() {
  return (
    <NpsScoreCard
      tone="white"
      title="Q4 NPS"
      score={62}
      delta="+6"
      deltaStatus="normal"
      responses={1284}
      promoters={71}
      passives={20}
      detractors={9}
    />
  )
}
```

## Props

### NpsScoreCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `score` | `number` | — | Net Promoter Score (-100 to 100) |
| `delta?` | `string` | — | Change vs. last period (e.g. `+6`) |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of the change pill |
| `responses` | `number` | — | Valid responses, not shown in `s` |
| `promoters` | `number` | — | Promoter percentage (0–100) |
| `passives` | `number` | — | Passive percentage (0–100) |
| `detractors` | `number` | — | Detractor percentage (0–100) |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
