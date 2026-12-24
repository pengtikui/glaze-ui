# AiStudioDemoPage

> Page 07 · AI Agent Studio — AI chat, agent operations, RAG knowledge base, evaluation guardrails, and prompt playground.

- Five views: Chat, Agent Ops, RAG, Guardrails, and Prompt Playground
- Integrates voice mode, clarifying prompts, guardrails, and trace waterfall
- Streaming reasoning synced with artifact preview and live terminal

- Install: `npx shadcn@latest add @glaze/page-ai-studio`
- Import: `import { AiStudioDemoPage } from '@/components/pages/ai-studio-demo'`
- Category: workspace
- Color mode and palette: restrained / `monochrome-pro` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/ai-studio?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-ai-studio.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { AiStudioDemoPage } from '@/components/pages/ai-studio-demo'

export default function Page() {
  return <AiStudioDemoPage />
}
```

## Built from

- Blocks: [ai-agent-ops-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/ai-agent-ops-block.md), [ai-eval-guardrail-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/ai-eval-guardrail-block.md), [ai-knowledge-rag-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/ai-knowledge-rag-block.md), [ai-prompt-playground-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/ai-prompt-playground-block.md)
- Cards: [ai-agent-status-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-agent-status-card.md), [ai-approval-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-approval-card.md), [ai-assistant-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-assistant-card.md), [ai-clarify-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-clarify-card.md), [ai-guardrail-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-guardrail-card.md), [ai-model-eval-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-model-eval-card.md), [ai-plan-queue-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-plan-queue-card.md), [ai-prompt-bar-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-prompt-bar-card.md), [ai-sources-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-sources-card.md), [ai-token-budget-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-token-budget-card.md), [ai-trace-inspector-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-trace-inspector-card.md), [ai-voice-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-voice-card.md), [ai-workspace-console-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-workspace-console-card.md)
- UI components: [ai-artifact](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-artifact.md), [ai-chain-of-thought](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-chain-of-thought.md), [ai-code-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-code-block.md), [ai-confirmation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-confirmation.md), [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [ai-conversation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-conversation.md), [ai-plan](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-plan.md), [ai-prompt-input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md), [ai-reasoning](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-reasoning.md), [ai-sources](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-sources.md), [ai-suggestions](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-suggestions.md), [ai-tool-call](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-tool-call.md), [ai-voice](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-voice.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [tree-view](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `kubai-icons-react`
