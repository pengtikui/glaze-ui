# PomodoroCard

> Pomodoro Timer (W18) — Live countdown timer · start/reset controls

- Install: `npx shadcn@latest add @glaze/pomodoro-card`
- Import: `import { PomodoroCard } from '@/components/cards/pomodoro-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pomodoro-card.json

## Usage

```tsx
import { PomodoroCard } from '@/components/cards/pomodoro-card'

export function Example() {
  return <PomodoroCard tone="coral" task="Weekly report" minutes={25} />
}
```

## Props

### PomodoroCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `task` | `string` | — | Current focus task name |
| `minutes?` | `number` | `25` | Focus duration (minutes) |
| `onRunningChange?` | `(running: boolean) => void` | — | Called when the running state changes |
| `onComplete?` | `() => void` | — | Called when the countdown reaches zero |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
