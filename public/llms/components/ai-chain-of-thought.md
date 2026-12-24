# AiChainOfThought

> Timeline view for multi-step AI retrieval and analysis.

- Install: `npx shadcn@latest add @glaze/ai-chain-of-thought`
- Import from: `@/components/ui/ai-chain-of-thought`
- Exports: `AiChainOfThought`, `AiChainOfThoughtHeader`, `AiChainOfThoughtContent`, `AiChainOfThoughtStep`, `AiChainOfThoughtSearchResults`, `AiChainOfThoughtSearchResult`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-chain-of-thought.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-chain-of-thought-demo.json

## Usage

```tsx
import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtSearchResult,
  AiChainOfThoughtSearchResults,
  AiChainOfThoughtStep,
} from '@/components/ui/ai-chain-of-thought'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <AiChainOfThought defaultOpen>
      <AiChainOfThoughtHeader badge={<HueTag size="xs">3 steps</HueTag>}>
        Debug slow orders API
      </AiChainOfThoughtHeader>
      <AiChainOfThoughtContent>
        <AiChainOfThoughtStep label="Query latency metrics for the last 7 days" duration="120ms" status="complete" />
        <AiChainOfThoughtStep label="Read composite index docs" duration="340ms" status="complete">
          <AiChainOfThoughtSearchResults>
            <AiChainOfThoughtSearchResult href="https://www.postgresql.org/docs/current/indexes-multicolumn.html">
              postgresql.org/docs/indexes-multicolumn
            </AiChainOfThoughtSearchResult>
          </AiChainOfThoughtSearchResults>
        </AiChainOfThoughtStep>
        <AiChainOfThoughtStep label="Verify the new index on staging" status="active" />
      </AiChainOfThoughtContent>
    </AiChainOfThought>
  )
}
```

## Examples

### Step statuses and custom icons

AiChainOfThoughtStep supports complete, active, pending, and error statuses, with an optional icon prop to override the node icon.

```tsx
import { DatabaseIcon } from '@phosphor-icons/react'
import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtStep,
} from '@/components/ui/ai-chain-of-thought'

export function Example() {
  return (
    <AiChainOfThought defaultOpen>
      <AiChainOfThoughtHeader>Staging regression check</AiChainOfThoughtHeader>
      <AiChainOfThoughtContent>
        <AiChainOfThoughtStep label="Pull latest container image" status="complete" icon={<DatabaseIcon size={13} />} />
        <AiChainOfThoughtStep label="Run connection pool health check" description="Connection timed out" status="error" />
        <AiChainOfThoughtStep label="Retry on backup read replica" status="active" />
        <AiChainOfThoughtStep label="Summarize check report" status="pending" />
      </AiChainOfThoughtContent>
    </AiChainOfThought>
  )
}
```

## When to Use & Alternatives

- Ordered step list presenting an agent’s retrieval, tool, and synthesis stages with per-step status

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiReasoning](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-reasoning.md) | Single continuous stream of model thinking text |
| [AiPlan](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-plan.md) | Upfront checklist of planned tasks updated as each step completes |
| [AiTraceWaterfall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-trace-waterfall.md) | Engineering-grade span waterfall with full timing data |

## API Reference

### AiChainOfThought

Also takes the props of [Base UI Collapsible.Root](https://base-ui.com/react/components/collapsible.md).

### AiChainOfThoughtHeader

Also takes the props of [Base UI Collapsible.Trigger](https://base-ui.com/react/components/collapsible.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge?` | `React.ReactNode` | — | Tag to the right of the title, e.g. the step count |

### AiChainOfThoughtContent

Also takes the props of [Base UI Collapsible.Panel](https://base-ui.com/react/components/collapsible.md).

### AiChainOfThoughtStep

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | Title of the step |
| `description?` | `React.ReactNode` | — | Detail text under the title |
| `status?` | `AiChainStepStatus` | `'complete'` | Progress of the step; sets the status icon, pending steps are dimmed |
| `icon?` | `React.ReactNode` | — | Replaces the status icon |
| `duration?` | `string` | — | Time taken, shown as given, e.g. `1.2s` |

### AiChainOfThoughtSearchResults

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiChainOfThoughtSearchResult

Also takes the props of [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Color of the result chip |

### Types

- `AiChainStepStatus` = `'complete' \| 'active' \| 'pending' \| 'error'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Step status (complete | active | pending | error) |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`
