# StepsCard

> Step Flow (W4) — Numbered progress steps · active step indicator

- Install: `npx shadcn@latest add @glaze/steps-card`
- Import: `import { StepsCard } from '@/components/cards/steps-card'`
- Size: `w` — 2 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/steps-card.json

## Usage

```tsx
import { StepsCard } from '@/components/cards/steps-card'

export function Example() {
  return <StepsCard tone="sky" title="Node setup" steps={['Install image', 'Configure network', 'Mount storage', 'Add monitoring']} currentStep={2} />
}
```

## Props

### StepsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `steps` | `string[]` | — | Step names in order |
| `currentStep` | `number` | — | 0-based index of the current active step |
| `tone?` | `TileTone` | `'aqua'` | Card background |

## Built from

- UI components: [stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
