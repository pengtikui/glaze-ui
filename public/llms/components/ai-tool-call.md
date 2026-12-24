# AiToolCall

> Displays a tool invocation’s status, structured arguments, and output.

- Install: `npx shadcn@latest add @glaze/ai-tool-call`
- Import from: `@/components/ui/ai-tool-call`
- Exports: `AiToolCall`, `AiToolCallHeader`, `AiToolCallContent`, `AiToolCallInput`, `AiToolCallOutput`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/json-viewer`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-tool-call.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-tool-call-demo.json

## Usage

```tsx
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'

export function Example() {
  return (
    <AiToolCall defaultOpen>
      <AiToolCallHeader
        name="query_cluster_metrics"
        title="Query cluster latency metrics"
        state="output-available"
        duration="184ms"
      />
      <AiToolCallContent>
        <AiToolCallInput input={{ region: 'ap-east-1', metric: 'p99_ms', window: '1h' }} />
        <AiToolCallOutput output={{ p99_ms: 42.6, error_rate: 0.001, healthy: true }} />
      </AiToolCallContent>
    </AiToolCall>
  )
}
```

## Examples

### Execution states, custom icons, and text payloads

Covers input-streaming, input-available, approval-requested, and other states; string input/output renders as a code block, with support for custom labels.

```tsx
import { DatabaseIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiToolCall>
        <AiToolCallHeader name="stream_log_tail" state="input-streaming" icon={<TerminalWindowIcon size={14} />} />
      </AiToolCall>
      <AiToolCall>
        <AiToolCallHeader name="scale_replicas" state="approval-requested" />
      </AiToolCall>
      <AiToolCall defaultOpen>
        <AiToolCallHeader name="explain_sql" state="input-available" icon={<DatabaseIcon size={14} />} />
        <AiToolCallContent>
          <AiToolCallInput label="Run SQL" input="EXPLAIN ANALYZE SELECT * FROM orders LIMIT 20;" />
          <AiToolCallOutput label="Query plan" output="Index Scan using idx_orders_tenant_created (0.18ms)" />
        </AiToolCallContent>
      </AiToolCall>
    </div>
  )
}
```

## When to Use & Alternatives

- Display status, JSON arguments, and returned output for a single tool or MCP call inside a chat turn

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiTraceWaterfall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-trace-waterfall.md) | Reviewing an entire nested call tree with timeline offsets |
| [AiConfirmation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-confirmation.md) | Pausing before a high-risk tool runs to request user approval |

## API Reference

### AiToolCall

Also takes the props of [Base UI Collapsible.Root](https://base-ui.com/react/components/collapsible.md).

### AiToolCallHeader

Also takes the props of [Base UI Collapsible.Trigger](https://base-ui.com/react/components/collapsible.md). Narrowed as `Omit<React.ComponentProps<typeof BaseCollapsible.Trigger>, 'name' \| 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Tool function name, e.g. `query_metrics` |
| `title?` | `string` | — | Display name of the tool |
| `state` | `AiToolCallState` | — | Stage of the call, shown as a status tag |
| `duration?` | `string` | — | How long the call took, e.g. `1.2s` |
| `icon?` | `React.ReactNode` | — | Replaces the wrench icon on the left |

### AiToolCallContent

Also takes the props of [Base UI Collapsible.Panel](https://base-ui.com/react/components/collapsible.md).

### AiToolCallInput

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `unknown` | — | Arguments of the call; a string shows as is, other values as a JSON tree |
| `label?` | `React.ReactNode` | `'Input'` | Heading above the arguments |

### AiToolCallOutput

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `output?` | `unknown` | — | Result of the call; a string shows as is, other values as a JSON tree |
| `errorText?` | `string` | — | Error message; shown instead of the output |
| `label?` | `React.ReactNode` | `'Output'` | Heading above the result; not used when there is an error |

### Types

- `AiToolCallState` = `\| 'input-streaming' \| 'input-available' \| 'approval-requested' \| 'output-available' \| 'output-error'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-panel-open` | Present when tool input/output details are expanded |
| `data-tool-state` | Invocation state (input-streaming | input-available | approval-requested | output-available | output-error) |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`
