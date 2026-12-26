# AiTraceWaterfall

> Waterfall timeline showing multi-agent and tool span durations and costs.

- Install: `npx shadcn@latest add @glaze/ai-trace-waterfall`
- Import from: `@/components/ui/ai-trace-waterfall`
- Exports: `AiTraceWaterfall`, `AiTraceHeader`, `AiTraceTitle`, `AiTraceSummary`, `AiTraceDuration`, `AiTraceAxis`, `AiTraceSpan`, `AiTraceInspector`, `AiTraceLegend`
- npm dependencies: `@base-ui/react`, `cn`, `motion`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-trace-waterfall.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-trace-waterfall-demo.json

## Usage

```tsx
import {
  AiTraceAxis,
  AiTraceDuration,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceSummary,
  AiTraceTitle,
  AiTraceWaterfall,
} from '@/components/ui/ai-trace-waterfall'

export function Example() {
  return (
    <AiTraceWaterfall totalMs={2400} elapsedMs={1680} defaultValue="s5">
      <AiTraceHeader>
        <AiTraceTitle>Order latency investigation</AiTraceTitle>
        <AiTraceSummary>
          1,160 tokens · $0.003
          <AiTraceDuration />
        </AiTraceSummary>
      </AiTraceHeader>
      <AiTraceAxis />
      <AiTraceSpan value="s1" label="orchestrator" kind="agent" startMs={0} durationMs={1680} status="running" />
      <AiTraceSpan value="s2" label="plan_queries" kind="llm" depth={1} startMs={70} durationMs={490} meta="840 tok" />
      <AiTraceSpan value="s3" label="query_slow_log" kind="tool" depth={1} startMs={590} durationMs={650} />
      <AiTraceSpan value="s4" label="search_runbooks" kind="retrieval" depth={1} startMs={620} durationMs={460} meta="3 docs" />
      <AiTraceSpan value="s5" label="verify_index" kind="tool" depth={2} startMs={1360} durationMs={320} gapBeforeMs={120} status="running" />
      <AiTraceInspector>
        <span>verify_index · EXPLAIN ANALYZE to verify index usage</span>
        <span><bdi dir="ltr">+1360ms → 1720ms</bdi></span>
      </AiTraceInspector>
      <AiTraceLegend />
    </AiTraceWaterfall>
  )
}
```

## Examples

### Error spans and static replay

Omit elapsedMs for a finished trace; status="error" on AiTraceSpan marks a failed call, and children of AiTraceDuration replace the default time.

```tsx
import {
  AiTraceAxis,
  AiTraceDuration,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceSummary,
  AiTraceTitle,
  AiTraceWaterfall,
} from '@/components/ui/ai-trace-waterfall'

export function Example() {
  return (
    <AiTraceWaterfall totalMs={1800} defaultValue="err">
      <AiTraceHeader>
        <AiTraceTitle>Slow query diagnosis (with retry)</AiTraceTitle>
        <AiTraceSummary>
          1 retry
          <AiTraceDuration>1.80s</AiTraceDuration>
        </AiTraceSummary>
      </AiTraceHeader>
      <AiTraceAxis />
      <AiTraceSpan value="root" label="diag_agent" kind="agent" startMs={0} durationMs={1800} />
      <AiTraceSpan value="err" label="query_replica_01" kind="tool" depth={1} startMs={140} durationMs={520} status="error" meta="Timeout" />
      <AiTraceSpan value="retry" label="query_replica_02" kind="tool" depth={1} startMs={760} durationMs={480} gapBeforeMs={100} />
      <AiTraceInspector>
        <span>query_replica_01 · ETIMEDOUT</span>
        <span><bdi dir="ltr">+140ms → 660ms</bdi></span>
      </AiTraceInspector>
      <AiTraceLegend />
    </AiTraceWaterfall>
  )
}
```

## When to Use & Alternatives

- Agent observability and debugging panel showing nested spans, timing offset bars, token counts, and statuses

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiChainOfThought](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-chain-of-thought.md) | Simplified user-facing reasoning steps |
| [AiToolCall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-tool-call.md) | Single tool invocation inputs and outputs inline in chat |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Select the focused span |

- **Reduced Motion**: With reduced motion, new rows appear immediately and the demo starts with the complete trace

## API Reference

### AiTraceWaterfall

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `totalMs` | `number` | — | Total duration scale for this run (ms) |
| `elapsedMs?` | `number` | — | Current cursor position during live replay or streaming (ms) |
| `value?` | `string` | — | Value of the selected span (controlled) |
| `defaultValue?` | `string` | — | Initially selected span (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: AiTraceChangeEventDetails) => void` | — | Called when a span is selected |

### AiTraceHeader

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiTraceTitle

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiTraceSummary

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiTraceDuration

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiTraceAxis

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiTraceSpan

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Identifies the span |
| `label` | `React.ReactNode` | — | Span name |
| `kind?` | `AiTraceSpanKind` | `'tool'` | Span type; sets the bar color |
| `depth?` | `number` | `0` | Nesting depth (0 is top level) |
| `startMs` | `number` | — | Start offset (ms) |
| `durationMs` | `number` | — | Duration (ms) |
| `gapBeforeMs?` | `number` | — | Untraced wait gap before the span (ms), rendered as a hatched placeholder |
| `status?` | `AiTraceSpanStatus` | `'complete'` | Span state; running pulses and error turns red |
| `meta?` | `React.ReactNode` | — | Extra metric on the right, e.g. tokens or cost |

### AiTraceInspector

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AiTraceLegend

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`AiTraceContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `totalMs` | `number` | Yes |
| `animateRows` | `boolean` | Yes |
| `elapsedMs` | `number` | No |
| `value` | `string` | No |
| `select` | `(value: string, eventDetails: AiTraceChangeEventDetails) => void` | Yes |

- `AiTraceSpanKind` = `'agent' \| 'llm' \| 'tool' \| 'retrieval'`
- `AiTraceSpanStatus` = `'running' \| 'complete' \| 'error'`
- `AiTraceChangeEventDetails` = `ChangeEventDetails<'item-press'>`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-kind` | Span type (agent | llm | tool | retrieval) |
| `data-status` | Execution status (running | complete | error) |
| `data-selected` | Present on the selected span |

### CSS Variables

- `--radius-inner`
