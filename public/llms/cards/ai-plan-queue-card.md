# AiPlanQueueCard

> AI Plan & Queue (T14) — Stage progress bar · execution steps · pending task queue

- Install: `npx shadcn@latest add @glaze/ai-plan-queue-card`
- Import: `import { AiPlanQueueCard } from '@/components/cards/ai-plan-queue-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-plan-queue-card.json

## Usage

```tsx
import { AiPlanQueueCard } from '@/components/cards/ai-plan-queue-card'

export function Example() {
  return (
    <AiPlanQueueCard
      planTitle="CI migration"
      steps={[
        { id: '1', title: 'Read orders schema', status: 'done', duration: '0.4s' },
        { id: '2', title: 'Write export endpoint', status: 'done', duration: '2.1s' },
        { id: '3', title: 'Run type check', status: 'running' },
        { id: '4', title: 'Open pull request', status: 'pending' },
      ]}
      queueItems={[
        { id: 'q1', title: 'Update API docs', meta: 'Docs', status: 'running' },
        { id: 'q2', title: 'Deploy to staging', meta: 'Deploy', status: 'pending' },
      ]}
    />
  )
}
```

## Props

### AiPlanQueueCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `planTitle` | `string` | — | Title of the plan |
| `planDescription?` | `string` | — | Line under the plan title; omit to hide it |
| `steps` | `AiPlanStepItem[]` | — | Steps of the plan in order, each with its status |
| `queueItems?` | `AiQueueTask[]` | `[]` | Tasks waiting in the queue below the plan; hidden when empty |
| `hue?` | `Hue` | `'accent'` | Color of the plan progress |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [ai-plan](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-plan.md), [ai-suggestions](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-suggestions.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
