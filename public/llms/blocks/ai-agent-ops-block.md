# AiAgentOpsBlock

> AI Agent Ops — Operations console for active agents, approval queue, trace waterfall, and cache metrics.

- Risk-tiered approval queue with high-risk safeguards
- Running agent status and token budget summary
- Execution trace waterfall and SLO bullet chart

- Install: `npx shadcn@latest add @glaze/ai-agent-ops-block`
- Import: `import { AiAgentOpsBlock } from '@/components/blocks/ai-agent-ops-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-agent-ops-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-agent-ops-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiAgentOpsBlock } from '@/components/blocks/ai-agent-ops-block'

export function Example() {
  return <AiAgentOpsBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AiAgentOpsBlock, type AgentApprovalItem } from '@/components/blocks/ai-agent-ops-block'

export function Example({ initialApprovals }: { initialApprovals: AgentApprovalItem[] }) {
  const [approvals, setApprovals] = React.useState(initialApprovals)
  return (
    <AiAgentOpsBlock
      approvals={approvals}
      onApprovalsChange={setApprovals}
    />
  )
}
```

## Props

### AiAgentOpsBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Block title (optional; shows a header bar when set) |
| `subtitle?` | `string` | — | Subtitle (cluster or time range) |
| `activeAgentCount?` | `number` | `12` | Total number of active agents |
| `agents?` | `AgentOpsInstance[]` | `DEFAULT_AGENTS` | Running agent instances |
| `approvals?` | `AgentApprovalItem[]` | — | Approval queue; pass it together with onApprovalsChange to control the list |
| `defaultApprovals?` | `AgentApprovalItem[]` | `DEFAULT_APPROVALS` | Approval queue the block starts with when it manages the list itself |
| `onApprovalsChange?` | `(approvals: AgentApprovalItem[], eventDetails: AiAgentOpsBlockChangeEventDetails) => void` | — | Called with the next queue when an approval is approved or rejected |
| `tokenUsage?` | `AiContextUsage` | `DEFAULT_TOKEN_USAGE` | Today's token budget context usage |
| `cacheHitRate?` | `string` | `'74%'` | Prompt cache hit rate text |
| `traceTitle?` | `string` | `'Latest diagnostic trace'` | Trace waterfall card title |
| `traceTotalMs?` | `number` | `2000` | Total trace duration scale (ms) |
| `traceSpans?` | `AiTraceSpanItem[]` | `DEFAULT_TRACE_SPANS` | Trace execution spans |
| `qualityMetrics?` | `readonly BulletItem[]` | `DEFAULT_QUALITY_METRICS` | Execution quality bullet chart metrics |
| `onApprove?` | `(item: AgentApprovalItem, always: boolean) => void` | — | Called when an approval is approved |
| `onReject?` | `(item: AgentApprovalItem) => void` | — | Called when an approval is rejected |
| `onSelectSpan?` | `(spanId: string) => void` | — | Called when a trace span is selected |

### Types

**`AgentOpsInstance`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique agent instance ID |
| `name` | `string` | Yes | Agent name |
| `task` | `string` | Yes | Current task description |
| `status` | `Status` | Yes | Run status |
| `statusLabel` | `string` | Yes | Status text |
| `tokens` | `string` | Yes | Tokens consumed text |
| `latency` | `string` | Yes | Response latency text |

**`AgentApprovalItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique approval ID |
| `title` | `string` | Yes | Approval action title |
| `description` | `string` | Yes | Approval action description |
| `risk` | `AiConfirmationRisk` | Yes | Risk level |
| `tool` | `string` | Yes | Tool name being called |
| `scope` | `string` | Yes | Impact scope |
| `expiresIn` | `string` | Yes | Timeout countdown text |
| `state` | `AiConfirmationState` | Yes | Current approval status |

- `AiAgentOpsBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [ai-token-budget-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-token-budget-card.md), [ai-trace-waterfall-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-trace-waterfall-card.md), [bullet-target-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/bullet-target-card.md), [metric-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/metric-card.md)
- UI components: [ai-confirmation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-confirmation.md), [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [bullet-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
