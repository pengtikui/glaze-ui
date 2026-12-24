# AiReasoning

> Collapsible AI reasoning panel with live timer and skip-to-answer action.

- Install: `npx shadcn@latest add @glaze/ai-reasoning`
- Import from: `@/components/ui/ai-reasoning`
- Exports: `AiReasoning`, `AiReasoningTrigger`, `AiReasoningAction`, `AiReasoningContent`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-reasoning.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-reasoning-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  AiReasoning,
  AiReasoningAction,
  AiReasoningContent,
  AiReasoningTrigger,
} from '@/components/ui/ai-reasoning'

export function Example() {
  const [streaming, setStreaming] = React.useState(true)
  return (
    <AiReasoning streaming={streaming} defaultOpen>
      <AiReasoningTrigger />
      <AiReasoningContent>
        {streaming ? 'Comparing slow query logs from the last 7 days…' : 'The orders table is missing a composite index.'}
        <AiReasoningAction onClick={() => setStreaming(false)} />
      </AiReasoningContent>
    </AiReasoning>
  )
}
```

## Examples

### Hues

Set hue to change the background color and distinguish between models.

```tsx
import { AiReasoning, AiReasoningContent, AiReasoningTrigger } from '@/components/ui/ai-reasoning'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <AiReasoning hue="accent" duration={1.9} defaultOpen={false}>
        <AiReasoningTrigger>Architecture planning · 1.9s</AiReasoningTrigger>
        <AiReasoningContent>Split into 4 independent modules and checked for circular dependencies.</AiReasoningContent>
      </AiReasoning>
      <AiReasoning hue="aqua" duration={0.8} defaultOpen={false}>
        <AiReasoningTrigger>SQL optimization · 0.8s</AiReasoningTrigger>
        <AiReasoningContent>Rewrote the full table scan as a paginated query on a covering index.</AiReasoningContent>
      </AiReasoning>
    </div>
  )
}
```

### Auto-collapse when done

autoCollapse expands while streaming and collapses once finished; AiReasoningAction supports custom button labels.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  AiReasoning,
  AiReasoningAction,
  AiReasoningContent,
  AiReasoningTrigger,
} from '@/components/ui/ai-reasoning'

export function Example() {
  const [streaming, setStreaming] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setStreaming((s) => !s)}>
        {streaming ? 'Stop thinking' : 'Start thinking'}
      </Button>
      <AiReasoning streaming={streaming} autoCollapse>
        <AiReasoningTrigger />
        <AiReasoningContent>
          Checking error logs and gateway timeouts from the last 24 hours.
          <AiReasoningAction onClick={() => setStreaming(false)}>Skip thinking</AiReasoningAction>
        </AiReasoningContent>
      </AiReasoning>
    </div>
  )
}
```

## When to Use & Alternatives

- Single streaming thought block (e.g. DeepSeek / Claude Thinking) that auto-collapses with elapsed time once finished

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiChainOfThought](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-chain-of-thought.md) | Structured multi-step stages (search, analyze, conclude) |
| [AiTraceWaterfall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-trace-waterfall.md) | Exact timelines and parent-child span latency breakdowns |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Expand or collapse reasoning details |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### AiReasoning

Also takes the props of [Base UI Collapsible.Root](https://base-ui.com/react/components/collapsible.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `streaming?` | `boolean` | `false` | The model is streaming its reasoning |
| `duration?` | `number` | — | Thinking time (seconds); counted live during streaming when omitted |
| `autoCollapse?` | `boolean` | `false` | Opens when output starts, closes when it ends |
| `hue?` | `Hue` | `'accent'` | Color of the panel, icon and text |

### AiReasoningTrigger

Also takes the props of [Base UI Collapsible.Trigger](https://base-ui.com/react/components/collapsible.md).

### AiReasoningAction

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### AiReasoningContent

Also takes the props of [Base UI Collapsible.Panel](https://base-ui.com/react/components/collapsible.md).

### Types

**`AiReasoningContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `streaming` | `boolean` | Yes |
| `duration` | `number` | No |
| `elapsed` | `number` | No |
| `hue` | `Hue` | Yes |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-streaming` | Present while reasoning text is streaming |
| `data-panel-open` | Present when the reasoning details panel is expanded |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`
