# AiEvalGuardrailBlock

> Model Evaluation & Guardrails — Primary route benchmarks, PII/injection guardrails, clarifying prompts, and voice interaction.

- One-click primary production model route switch
- Allow or block PII and prompt-injection guardrail hits
- Combines clarifying question and voice interaction cards

- Install: `npx shadcn@latest add @glaze/ai-eval-guardrail-block`
- Import: `import { AiEvalGuardrailBlock } from '@/components/blocks/ai-eval-guardrail-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-eval-guardrail-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-eval-guardrail-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiEvalGuardrailBlock } from '@/components/blocks/ai-eval-guardrail-block'

export function Example() {
  return <AiEvalGuardrailBlock />
}
```

## Props

### AiEvalGuardrailBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Model evals and guardrails'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (eval run or policy status) |
| `models?` | `AiModelEvalRow[]` | `DEFAULT_MODELS` | Eval metric rows for the models under evaluation |
| `defaultModelId?` | `string` | `DEFAULT_MODELS[0].id` | Production routing model ID selected by default |
| `guardrails?` | `EvalGuardrailItem[]` | `DEFAULT_GUARDRAILS` | Guardrail events awaiting review |
| `clarifyOptions?` | `AiClarifyOption[]` | `DEFAULT_CLARIFY_OPTIONS` | Clarification options for the eval fallback policy |
| `fallbackPolicy?` | `string` | — | Fallback policy in effect; pass it together with onFallbackPolicyChange to control it |
| `defaultFallbackPolicy?` | `string` | `clarifyOptions[0]?.value ?? ''` | Fallback policy the block starts with when it manages the choice itself |
| `onFallbackPolicyChange?` | `(policy: string, eventDetails: AiEvalGuardrailBlockChangeEventDetails) => void` | — | Called with the next fallback policy when an option is picked or a custom one is entered |
| `onSelectModel?` | `(modelId: string) => void` | — | Called when the default eval model changes |
| `onGuardrailDecision?` | `(payload: { id: string; decision: 'allowed' \| 'blocked' }) => void` | — | Called when a guardrail event is allowed or blocked |

### Types

**`EvalGuardrailItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique event ID |
| `title` | `string` | Yes | Blocked event title |
| `description` | `string` | Yes | Description of the triggered rule |
| `kind` | `AiGuardrailKind` | Yes | Guardrail type |
| `ruleName` | `string` | Yes | ID of the matched rule |
| `redactedLabel` | `string` | No | Redacted field label |
| `excerptBefore` | `string` | No | Original text before redaction |
| `excerptSecret` | `string` | No | Masked original text |
| `excerptAfter` | `string` | No | Original text after redaction |

- `AiEvalGuardrailBlockChangeEventDetails` = `ChangeEventDetails<'none'>`

## Built from

- Cards: [ai-clarify-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-clarify-card.md), [ai-guardrail-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-guardrail-card.md), [ai-model-eval-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-model-eval-card.md), [ai-voice-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-voice-card.md)
- UI components: [ai-guardrail](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-guardrail.md), [ai-voice](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-voice.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [rolling-number](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
