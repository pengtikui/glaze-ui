# AiPromptPlaygroundBlock

> Dual-Model Prompt Playground — Side-by-side dual-model prompt runner with system prompt, temperature, latency, and cost comparison.

- Run and compare any two selected models in parallel
- Adjust System Prompt and Temperature in real time
- Displays TTFT latency, throughput, and estimated cost

- Install: `npx shadcn@latest add @glaze/ai-prompt-playground-block`
- Import: `import { AiPromptPlaygroundBlock } from '@/components/blocks/ai-prompt-playground-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-prompt-playground-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-prompt-playground-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiPromptPlaygroundBlock } from '@/components/blocks/ai-prompt-playground-block'

export function Example() {
  return <AiPromptPlaygroundBlock />
}
```

## Props

### AiPromptPlaygroundBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Prompt comparison'` | Block title |
| `subtitle?` | `string` | — | Block subtitle (shows the current model and temperature when omitted) |
| `models?` | `PlaygroundModelOption[]` | `DEFAULT_MODELS` | Models available for comparison |
| `presets?` | `PlaygroundPromptPreset[]` | `DEFAULT_PRESETS` | Prompt shortcuts above the user prompt; picking one fills the prompt |
| `defaultLeftModel?` | `string` | — | Initial model ID on the left |
| `defaultRightModel?` | `string` | — | Initial model ID on the right |
| `defaultSystemPrompt?` | `string` | `'You are a senior product and technical writing assistant. Be direct and concise. Avoid filler and marketing adjectives.'` | Initial system prompt |
| `defaultPrompt?` | `string` | `presets[0]?.prompt ?? ''` | Initial user prompt |
| `defaultTemperature?` | `number` | `0.5` | Initial temperature (0–1.5) |
| `leftOutput?` | `PlaygroundOutput` | — | Output of the left model; replaces the simulated stream, update it as tokens arrive |
| `rightOutput?` | `PlaygroundOutput` | — | Output of the right model; replaces the simulated stream, update it as tokens arrive |
| `onRun?` | `(payload: PlaygroundRunPayload) => void` | — | Called when the side-by-side comparison runs |
| `onStop?` | `() => void` | — | Called when the stop button ends a running comparison |
| `onAdopt?` | `(payload: PlaygroundAdoptPayload) => void` | — | Called when an output is adopted; receives the side, its model ID and the text |

### Types

**`PlaygroundModelOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ttftMs` | `number` | Yes | Baseline time to first token (ms) |
| `tokensPerSec` | `number` | Yes | Baseline generation throughput (tokens/s) |
| `costPer1kTokens` | `number` | Yes | Estimated blended price per 1K tokens (USD) |
| `style` | `'structured' \| 'concise' \| 'analytical' \| 'creative'` | Yes | Answer style traits (used to simulate differences between model outputs) |

**`PlaygroundRunPayload`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `leftModel` | `string` | Yes | Model ID on the left |
| `rightModel` | `string` | Yes | Model ID on the right |
| `systemPrompt` | `string` | Yes | System prompt |
| `prompt` | `string` | Yes | User prompt |
| `temperature` | `number` | Yes | Sampling temperature |

**`PlaygroundPromptPreset`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Short name shown on the shortcut |
| `prompt` | `string` | Yes | Prompt text the shortcut fills in |

**`PlaygroundOutput`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | `'ready' \| 'streaming' \| 'done'` | Yes | Where the run stands: not started, receiving tokens, or finished |
| `text` | `string` | Yes | Text generated so far |
| `ttftMs` | `number` | Yes | Time to first token (ms) |
| `tokensPerSec` | `number` | Yes | Generation throughput (tokens/s) |
| `tokens` | `number` | Yes | Tokens generated so far |
| `costUsd` | `number` | Yes | Cost of the run so far (USD) |

**`PlaygroundAdoptPayload`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `side` | `'left' \| 'right'` | Yes | Side whose output was adopted |
| `model` | `string` | Yes | Model ID on that side |
| `text` | `string` | Yes | Adopted output text |

## Built from

- UI components: [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [scrub-slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scrub-slider.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
