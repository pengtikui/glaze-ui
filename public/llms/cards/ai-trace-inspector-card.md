# AiTraceInspectorCard

> AI Trace Inspector (L17) — Chain-of-thought steps · retrieval chips · tool inputs and outputs

- Install: `npx shadcn@latest add @glaze/ai-trace-inspector-card`
- Import: `import { AiTraceInspectorCard } from '@/components/cards/ai-trace-inspector-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-trace-inspector-card.json

## Usage

```tsx
import { AiTraceInspectorCard } from '@/components/cards/ai-trace-inspector-card'

export function Example() {
  return (
    <AiTraceInspectorCard
      summary="3 research steps done"
      steps={[
        { id: '1', label: 'Fetch gateway P99 for the last 4 hours', status: 'complete', duration: '140ms' },
        {
          id: '2',
          label: 'Correlate deploys with cache hit rate',
          status: 'complete',
          duration: '260ms',
          links: [{ label: 'grafana/p99', href: 'https://grafana.example.com/d/p99' }],
        },
        { id: '3', label: 'Suggest rate limits and replica split', status: 'complete', duration: '310ms' },
      ]}
      toolCall={{
        name: 'query_prometheus',
        title: 'Query latency metrics',
        state: 'output-available',
        duration: '140ms',
        input: { cluster: 'ap-east-1', metric: 'http_p99_ms' },
        output: { peakMs: 842, baselineMs: 112 },
      }}
    />
  )
}
```

## Props

### AiTraceInspectorCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Trace'` | Heading of the card |
| `summary` | `string` | — | Text of the collapsible header above the steps |
| `steps` | `AiTraceStepItem[]` | — | Reasoning steps in order |
| `toolCall?` | `AiTraceToolItem` | — | Tool call shown collapsed below the steps; omit to hide it |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`AiTraceStepItem`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `label` | `string` | Yes |
| `description` | `string` | No |
| `status` | `AiChainStepStatus` | Yes |
| `duration` | `string` | No |
| `links` | `{ label: string; href: string }[]` | No |

**`AiTraceToolItem`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `title` | `string` | No |
| `state` | `AiToolCallState` | Yes |
| `duration` | `string` | No |
| `input` | `unknown` | Yes |
| `output` | `unknown` | No |
| `errorText` | `string` | No |

## Built from

- UI components: [ai-chain-of-thought](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-chain-of-thought.md), [ai-tool-call](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-tool-call.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
