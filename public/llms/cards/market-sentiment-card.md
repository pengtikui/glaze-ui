# MarketSentimentCard

> Market Sentiment (S35) — Sentiment pill · 4-segment arc gauge with needle · prior day/week delta

- Install: `npx shadcn@latest add @glaze/market-sentiment-card`
- Import: `import { MarketSentimentCard } from '@/components/cards/market-sentiment-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/market-sentiment-card.json

## Usage

```tsx
import { MarketSentimentCard } from '@/components/cards/market-sentiment-card'

export function Example() {
  return <MarketSentimentCard tone="white" score={68} label="Greed" yesterday={62} lastWeek={74} />
}
```

## Props

### MarketSentimentCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Market sentiment'` | Card caption. |
| `score` | `number` | — | Sentiment score, 0 (extreme fear) – 100 (extreme greed); clamped. |
| `label` | `string` | — | Reading for the current score (e.g. greed). |
| `yesterday?` | `number` | — | Yesterday's score, compared against `score` in the footer. |
| `lastWeek?` | `number` | — | Last week's score, compared against `score` in the footer. |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
