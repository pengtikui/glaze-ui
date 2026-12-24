# AiSuggestions

> Quick prompt suggestion chips and pending task queue.

- Install: `npx shadcn@latest add @glaze/ai-suggestions`
- Import from: `@/components/ui/ai-suggestions`
- Exports: `AiSuggestions`, `AiSuggestion`, `AiQueue`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-suggestions.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-suggestions-demo.json

## Usage

```tsx
import { AiQueue, AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <AiSuggestions>
        <AiSuggestion suggestion="Summarize today’s cluster alerts" variant="tinted" />
        <AiSuggestion suggestion="Diagnose SQL performance" variant="tinted" />
        <AiSuggestion suggestion="Write component unit tests" variant="neutral" />
      </AiSuggestions>
      <AiQueue
        items={[
          { id: '1', title: 'Run type check', meta: 'Running', status: 'running' },
          { id: '2', title: 'Deploy to staging', meta: 'Pending', status: 'pending' },
          { id: '3', title: 'Install dependencies', meta: '1.1s', status: 'completed' },
        ]}
      />
    </div>
  )
}
```

## Examples

### Horizontal scroll, icon callbacks, and queue filtering

Set layout="scroll" on AiSuggestions for horizontal scrolling; AiSuggestion supports icon and onSelect, and AiQueue supports custom title and showCompleted.

```tsx
import * as React from 'react'
import { DatabaseIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { AiQueue, AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'

export function Example() {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col gap-4">
      <AiSuggestions layout="scroll">
        <AiSuggestion suggestion="Debug order timeouts" variant="tinted" icon={<TerminalWindowIcon size={14} />} onSelect={setPicked} />
        <AiSuggestion suggestion="Write index migration script" variant="tinted" icon={<DatabaseIcon size={14} />} onSelect={setPicked} />
      </AiSuggestions>
      <AiQueue
        title="Release pipeline"
        showCompleted={false}
        items={[
          { id: '1', title: 'Run regression tests', meta: 'Running', status: 'running' },
          { id: '2', title: 'Type check passed', meta: '2.4s', status: 'completed' },
        ]}
      />
    </div>
  )
}
```

## When to Use & Alternatives

- Empty-chat starter prompts, quick follow-up chips after a reply, or queued upcoming tasks

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiClarifyingQuestion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-clarifying-question.md) | Blocking structured choices required before the agent can proceed |

## API Reference

### AiSuggestions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout?` | `'wrap' \| 'scroll'` | `'wrap'` | Wrap onto multiple lines, or scroll horizontally in one row |

### AiSuggestion

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button). Narrowed as `Omit<React.ComponentProps<'button'>, 'onSelect'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suggestion` | `string` | — | Suggestion text, also the label when there are no children |
| `onSelect?` | `(suggestion: string) => void` | — | Receives the suggestion text on click |
| `icon?` | `React.ReactNode` | — | Leading icon; a sparkle when omitted |
| `hue?` | `Hue` | `'accent'` | Color of the icon, and of the background when tinted |
| `variant?` | `'neutral' \| 'tinted'` | `'neutral'` | neutral has a gray background, tinted uses the hue |

### AiQueue

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'title' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AiQueueTask[]` | — | Tasks in the queue, grouped by whether they are completed |
| `title?` | `React.ReactNode` | `'Task queue'` | Heading of the queue |
| `showCompleted?` | `boolean` | `true` | Shows the list of completed tasks |

### Types

**`AiQueueTask`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `meta` | `string` | No |
| `status` | `'pending' \| 'running' \| 'completed'` | Yes |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-layout` | Suggestion layout mode (wrap | scroll) |
| `data-variant` | Suggestion style (neutral | tinted) |
| `data-status` | Queued task status (pending | running | completed) |

### CSS Variables

- `--radius-inner`
