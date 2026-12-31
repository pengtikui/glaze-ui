# AiTokenBudgetCard

> Token Budget (S27) — Radial token usage · cache hit rate · cost

- Install: `npx shadcn@latest add @glaze/ai-token-budget-card`
- Import: `import { AiTokenBudgetCard } from '@/components/cards/ai-token-budget-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-token-budget-card.json

## Usage

```tsx
import { AiTokenBudgetCard } from '@/components/cards/ai-token-budget-card'

export function Example() {
  return (
    <AiTokenBudgetCard
      label="Context budget"
      usage={{
        usedTokens: 54_800,
        maxTokens: 200_000,
        inputTokens: 21_000,
        cachedTokens: 24_200,
        reasoningTokens: 5_800,
        outputTokens: 3_800,
        estimatedCost: '$0.16',
      }}
      cacheHitRate="64%"
      tone="white"
    />
  )
}
```

## Props

### AiTokenBudgetCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `string` | `'Context window'` | Caption in the card header |
| `usage` | `AiContextUsage` | — | Token counts of the context window, with an optional estimated cost |
| `cacheHitRate?` | `string` | — | Cache hit rate, pre-formatted, e.g. 64%; omit to hide it |
| `hue?` | `Hue` | `'accent'` | Color of the usage progress bar |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
