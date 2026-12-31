# CountdownCard

> Countdown (S10) — Event name · days remaining · progress blocks

- Install: `npx shadcn@latest add @glaze/countdown-card`
- Import: `import { CountdownCard } from '@/components/cards/countdown-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/countdown-card.json

## Usage

```tsx
import { CountdownCard } from '@/components/cards/countdown-card'

export function Example() {
  return <CountdownCard tone="sky-dark" label="Release countdown" remaining={6} unit="days" deadlineText="Ships Dec 3" totalSteps={10} elapsedSteps={4} />
}
```

## Props

### CountdownCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Caption saying what is being counted down |
| `remaining` | `number \| string` | — | Amount left, shown large |
| `unit` | `string` | — | Unit after the remaining amount |
| `deadlineText` | `string` | — | Line under the step bar describing the deadline |
| `totalSteps?` | `number` | — | Number of segments in the step bar; omit to hide the bar |
| `elapsedSteps?` | `number` | `0` | Number of segments filled in the step bar |
| `tone?` | `TileTone` | `'coral'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
