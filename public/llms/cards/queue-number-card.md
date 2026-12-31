# QueueNumberCard

> Queue Number (T45) — Your number · now serving · people ahead · expected wait

- Install: `npx shadcn@latest add @glaze/queue-number-card`
- Import: `import { QueueNumberCard } from '@/components/cards/queue-number-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/queue-number-card.json

## Usage

```tsx
import * as React from 'react'
import { QueueNumberCard } from '@/components/cards/queue-number-card'
import { useToast } from '@/components/ui/toast'

function Queue({ onCancel }: { onCancel: () => void }) {
  const [serving, setServing] = React.useState(41)
  React.useEffect(() => {
    const timer = window.setInterval(() => setServing((n) => (n >= 46 ? 41 : n + 1)), 4000)
    return () => window.clearInterval(timer)
  }, [])
  return <QueueNumberCard place="Internal medicine · Floor 2" prefix="A" number={46} serving={serving} minutesEach={6} counter="room 3" onCancel={onCancel} />
}

export function Example() {
  const toast = useToast()
  return <Queue onCancel={() => toast({ title: 'You left the queue', status: 'info' })} />
}
```

## Props

### QueueNumberCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `place` | `string` | — | Where the queue is |
| `prefix?` | `string` | `''` | Letters in front of the numbers |
| `number` | `number` | — | Your number |
| `serving` | `number` | — | Number being served right now |
| `minutesEach` | `number` | — | Minutes each person ahead takes, used to estimate the wait |
| `counter` | `string` | — | Where to go when the number comes up |
| `onCancel?` | `() => void` | — | Called when the cancel button is clicked |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
