# AiModelEvalCard

> Model Evaluation (F14) — Latency, throughput, and reasoning score table · one-click primary route switch

- Install: `npx shadcn@latest add @glaze/ai-model-eval-card`
- Import: `import { AiModelEvalCard } from '@/components/cards/ai-model-eval-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-model-eval-card.json

## Usage

```tsx
import { AiModelEvalCard } from '@/components/cards/ai-model-eval-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <AiModelEvalCard
      rows={[
        { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: 'Best reasoning', hue: 'periwinkle', ttft: '0.42s', throughput: '118 tok/s', costPer1M: '$1.25', reasoningScore: 96, codingScore: 95, status: 'normal' },
        { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: 'Best at code', hue: 'peach', ttft: '0.58s', throughput: '92 tok/s', costPer1M: '$3.00', reasoningScore: 93, codingScore: 97, status: 'normal' },
        { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: 'Fastest', hue: 'mint', ttft: '0.21s', throughput: '185 tok/s', costPer1M: '$0.30', reasoningScore: 86, codingScore: 88, status: 'info' },
      ]}
      onSelectDefault={(id) => toast({ title: 'Set as default model', description: id, status: 'normal' })}
    />
  )
}
```

## Props

### AiModelEvalCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Model eval'` | Heading of the card |
| `subtitle?` | `string` | — | Line under the heading, omit to hide |
| `rows` | `AiModelEvalRow[]` | — | Models to compare, one table row each |
| `defaultModelId?` | `string` | — | Id of the default model at first, falls back to the first row |
| `onSelectDefault?` | `(modelId: string) => void` | — | Called with the model id when a row or a menu item is picked as default |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`AiModelEvalRow`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `provider` | `string` | Yes |
| `contextWindow` | `string` | Yes |
| `tag` | `string` | Yes |
| `hue` | `Hue` | Yes |
| `ttft` | `string` | Yes |
| `throughput` | `string` | Yes |
| `costPer1M` | `string` | Yes |
| `reasoningScore` | `number` | Yes |
| `codingScore` | `number` | Yes |
| `status` | `'normal' \| 'info' \| 'warning'` | Yes |

## Built from

- UI components: [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
