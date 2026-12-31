# AiTraceWaterfallCard

> AI Trace Waterfall (L28) — Multi-stage span latency waterfall · click to inspect details

- Install: `npx shadcn@latest add @glaze/ai-trace-waterfall-card`
- Import: `import { AiTraceWaterfallCard } from '@/components/cards/ai-trace-waterfall-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-trace-waterfall-card.json

## Usage

```tsx
import { AiTraceWaterfallCard } from '@/components/cards/ai-trace-waterfall-card'

export function Example() {
  return (
    <AiTraceWaterfallCard
      tone="white"
      title="Root cause analysis"
      totalMs={2400}
      defaultSelectedId="sp-2"
      spans={[
        { id: 'sp-1', label: 'Plan investigation', kind: 'agent', depth: 0, startMs: 0, durationMs: 2400, status: 'complete', meta: '4 spans', detail: 'Lead agent coordinates metric queries and log correlation.' },
        { id: 'sp-2', label: 'Query latency metrics', kind: 'tool', depth: 1, startMs: 120, durationMs: 420, status: 'complete', meta: 'prometheus', detail: 'Fetch ap-east-1 gateway P99 for the last 4 hours.' },
        { id: 'sp-3', label: 'Retrieve runbooks', kind: 'retrieval', depth: 1, startMs: 560, durationMs: 380, status: 'complete', meta: '3 docs', detail: 'Matched rate-limit and pool-tuning docs.' },
        { id: 'sp-4', label: 'Write diagnosis', kind: 'llm', depth: 1, startMs: 980, durationMs: 1320, status: 'complete', meta: '1.8k tok', detail: 'Recommends scaling and rate-limit settings.' },
      ]}
    />
  )
}
```

## Props

### AiTraceWaterfallCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `totalMs` | `number` | — | Total run duration scale (ms) |
| `spans` | `AiTraceSpanItem[]` | — | Execution spans |
| `selectedId?` | `string` | — | Selected span ID (controlled) |
| `defaultSelectedId?` | `string` | — | Default selected span ID (uncontrolled) |
| `onSelectSpan?` | `(id: string) => void` | — | Called when a span is selected |

### Types

**`AiTraceSpanItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique span ID |
| `label` | `string` | Yes | Span name |
| `kind` | `AiTraceSpanKind` | No | Span type |
| `depth` | `number` | No | Nesting depth (0 is top level) |
| `startMs` | `number` | Yes | Start offset (ms) |
| `durationMs` | `number` | Yes | Duration (ms) |
| `gapBeforeMs` | `number` | No | Untraced wait gap before the span (ms) |
| `status` | `AiTraceSpanStatus` | No | Execution status |
| `meta` | `string` | No | Extra metric on the right (e.g. tokens or cost) |
| `detail` | `string` | No | Description shown in the bottom detail bar when selected |

## Built from

- UI components: [ai-trace-waterfall](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-trace-waterfall.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
