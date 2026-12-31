# AiPromptBarCard

> AI Prompt Bar (W25) — Model selector · reasoning and web-search toggles · quick suggestions

- Install: `npx shadcn@latest add @glaze/ai-prompt-bar-card`
- Import: `import { AiPromptBarCard } from '@/components/cards/ai-prompt-bar-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-prompt-bar-card.json

## Usage

```tsx
import { AiPromptBarCard } from '@/components/cards/ai-prompt-bar-card'
import type { AiModelOption } from '@/components/ui/ai-context-meter'
import { useToast } from '@/components/ui/toast'

const MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: 'Reasoning', hue: 'periwinkle' },
  { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: 'Coding', hue: 'peach' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: 'Fast', hue: 'mint' },
]

export function Example() {
  const toast = useToast()
  return (
    <AiPromptBarCard
      models={MODELS}
      suggestions={['Debug latency spikes', 'Summarize weekly revenue', 'Write unit tests']}
      onSubmitPrompt={(prompt) => toast({ title: 'Sent', description: prompt, status: 'info' })}
    />
  )
}
```

## Props

### AiPromptBarCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Ask AI'` | Heading of the card |
| `placeholder?` | `string` | `'Ask anything…'` | Hint shown in the empty input |
| `suggestions?` | `string[]` | `[]` | Prompt chips below the input; clicking one submits it; omit to hide them |
| `models?` | `AiModelOption[]` | `[]` | Models offered in the selector; the first one is selected at first; omit to hide the selector |
| `onSubmitPrompt?` | `(prompt: string, opts: { model?: string; deepThink: boolean; webSearch: boolean }) => void` | — | Called on submit or chip click with the trimmed prompt, the selected model id (if any) and toggle states |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [ai-prompt-input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md), [ai-suggestions](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-suggestions.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
