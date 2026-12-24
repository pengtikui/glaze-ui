# AiAgentStatusCard

> Agent Status (S28) — Model badge · status dot · active subagent count

- Install: `npx shadcn@latest add @glaze/ai-agent-status-card`
- Import: `import { AiAgentStatusCard } from '@/components/cards/ai-agent-status-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-agent-status-card.json

## Usage

```tsx
import { AiAgentStatusCard } from '@/components/cards/ai-agent-status-card'

export function Example() {
  return (
    <AiAgentStatusCard
      agentName="Code Assistant"
      modelName="Gemini 3 Pro"
      status="normal"
      statusText="Running"
      activeSubagents={3}
      ttft="0.42s"
      tone="mint"
    />
  )
}
```

## Props

### AiAgentStatusCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `agentName` | `string` | — | Name of the agent shown in the header |
| `modelName` | `string` | — | Model identifier shown under the status text |
| `status?` | `Status` | `'normal'` | State of the status dot |
| `statusText?` | `string` | `'Reasoning'` | Large text describing what the agent is doing |
| `activeSubagents?` | `number` | — | Number of running subagents shown in the tag; omit to hide it |
| `ttft?` | `string` | — | Time to first token, pre-formatted, e.g. 0.42s; omit to hide it |
| `hue?` | `Hue` | `'mint'` | Color of the subagent tag |
| `tone?` | `TileTone` | `'mint'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
