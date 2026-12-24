# AiChatWorkbenchBlock

> AI Chat & Artifact Workbench — Split AI chat and artifact preview workbench with a draggable divider.

- Resizable left chat pane and right preview pane
- Collapsible reasoning panel and quick prompt pills
- Toggle between live artifact preview and dark source code

- Install: `npx shadcn@latest add @glaze/ai-chat-workbench-block`
- Import: `import { AiChatWorkbenchBlock } from '@/components/blocks/ai-chat-workbench-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-chat-workbench-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-chat-workbench-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiChatWorkbenchBlock } from '@/components/blocks/ai-chat-workbench-block'

export function Example() {
  return <AiChatWorkbenchBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AiChatWorkbenchBlock, type AiWorkbenchMessage } from '@/components/blocks/ai-chat-workbench-block'

export function Example({ initialMessages }: { initialMessages: AiWorkbenchMessage[] }) {
  const [messages, setMessages] = React.useState(initialMessages)
  return (
    <AiChatWorkbenchBlock
      messages={messages}
      onMessagesChange={setMessages}
    />
  )
}
```

## Props

### AiChatWorkbenchBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'AI chat'` | Workbench title |
| `subtitle?` | `string` | — | Subtitle (session status or workspace summary) |
| `models?` | `AiModelOption[]` | `DEFAULT_MODELS` | Available models |
| `defaultModel?` | `string` | — | Model ID selected by default |
| `messages?` | `AiWorkbenchMessage[]` | — | Chat messages; pass it together with onMessagesChange to control the conversation |
| `defaultMessages?` | `AiWorkbenchMessage[]` | `DEFAULT_MESSAGES` | Chat messages the conversation starts with when the block manages it itself |
| `onMessagesChange?` | `( messages: AiWorkbenchMessage[], eventDetails: AiChatWorkbenchBlockChangeEventDetails, ) => void` | — | Called with the next list when a message is added to the conversation |
| `suggestions?` | `AiWorkbenchSuggestion[]` | `DEFAULT_SUGGESTIONS` | Quick prompts |
| `contextUsage?` | `AiContextUsage` | `DEFAULT_CONTEXT_USAGE` | Context window token usage |
| `artifactTitle?` | `string` | `'LiveMetricsStrip.tsx'` | Title of the artifact panel on the right |
| `artifactCode?` | `string` | `DEFAULT_ARTIFACT_CODE` | Source code of the artifact on the right |
| `artifactLanguage?` | `string` | `'tsx'` | Code language of the artifact on the right |
| `artifactPreview?` | `React.ReactNode` | — | Custom preview node for the artifact on the right |
| `onModelChange?` | `(modelId: string) => void` | — | Called when the model changes |
| `onSend?` | `(payload: { text: string; model: string }) => void` | — | Called with the text and model on send; when set, the sample reply is not added |

### Types

**`AiWorkbenchMessage`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `role` | `'user' \| 'assistant'` | Yes | Message sender |
| `text` | `string` | Yes | Message body |
| `reasoning` | `string` | No | Optional reasoning |

**`AiWorkbenchSuggestion`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Chip label |
| `prompt` | `string` | Yes | Full prompt sent on click |

- `AiChatWorkbenchBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- UI components: [ai-artifact](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-artifact.md), [ai-code-block](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-code-block.md), [ai-context-meter](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-context-meter.md), [ai-conversation](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-conversation.md), [ai-prompt-input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md), [ai-reasoning](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-reasoning.md), [ai-suggestions](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-suggestions.md), [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [resizable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/resizable.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `cn`
