# AiSuggestions

> Quick prompt suggestion chips and pending task queue.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-suggestions
```

- **Registry JSON**: `/r/ai-suggestions.json`
- **Import Path**: `@/components/ui/ai-suggestions`
- **Exports**: `AiSuggestions`, `AiSuggestion`, `AiQueue`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Empty-chat starter prompts, quick follow-up chips after a reply, or queued upcoming tasks

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiClarifyingQuestion](/llms/components/ai-clarifying-question.md) | Blocking structured choices required before the agent can proceed |

## API Reference

### AiSuggestions

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout?` | `'wrap' \| 'scroll'` | `'wrap'` | Wrap onto multiple lines, or scroll horizontally in one row |

### AiSuggestion

Extends: `Omit<React.ComponentProps<'button'>, 'onSelect'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suggestion` | `string` | — | — |
| `onSelect?` | `(suggestion: string) => void` | — | Receives the suggestion text on click |
| `icon?` | `React.ReactNode` | — | — |
| `hue?` | `Hue` | `'accent'` | — |
| `variant?` | `'neutral' \| 'tinted'` | `'neutral'` | — |

### AiQueue

Extends: `Omit<React.ComponentProps<'div'>, 'title' | 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AiQueueTask[]` | — | — |
| `title?` | `React.ReactNode` | `'任务队列'` | — |
| `showCompleted?` | `boolean` | `true` | — |

### Supporting Types

#### `AiQueueTask`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `meta` | `string` | No |
| `status` | `'pending' \| 'running' \| 'completed'` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-layout` | Suggestion layout mode (wrap | scroll) |
| `data-variant` | Suggestion style (neutral | tinted) |
| `data-status` | Queued task status (pending | running | completed) |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CheckCircle, Circle, CircleNotch, Sparkle } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiSuggestionsProps extends React.ComponentProps<'div'> {
  /** Wrap onto multiple lines, or scroll horizontally in one row */
  layout?: 'wrap' | 'scroll'
}

const TINTED: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  accent: 'bg-glaze-accent-100 text-glaze-accent-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

export function AiSuggestions({ layout = 'wrap', className, ...props }: AiSuggestionsProps) {
  return (
    <div
      data-slot="ai-suggestions"
      data-layout={layout}
      className={cn(
        'flex items-center gap-2',
        layout === 'wrap' ? 'flex-wrap' : 'flex-nowrap overflow-x-auto pb-1',
        className,
      )}
      {...props}
    />
  )
}

export interface AiSuggestionProps extends Omit<React.ComponentProps<'button'>, 'onSelect'> {
  suggestion: string
  /** Receives the suggestion text on click */
  onSelect?: (suggestion: string) => void
  icon?: React.ReactNode
  hue?: Hue
  variant?: 'neutral' | 'tinted'
}

export function AiSuggestion({
  suggestion,
  onSelect,
  icon,
  hue = 'accent',
  variant = 'neutral',
  className,
  children,
  ...props
}: AiSuggestionProps) {
  const palette = HUE_PALETTES[hue]
  return (
    <button
      data-slot="ai-suggestion"
      data-variant={variant}
      type="button"
      className={cn(
        'inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium outline-none',
        PRESS_CLASS,
        variant === 'neutral' && 'bg-glaze-n25 text-glaze-n900 hover:bg-glaze-n100',
        variant === 'tinted' && cn('hover:brightness-[0.96]', TINTED[hue]),
        className,
      )}
      {...mergeProps<'button'>({ onClick: () => onSelect?.(suggestion) }, props)}
    >
      <span
        className="shrink-0"
        style={{ color: variant === 'tinted' ? palette[700] : palette[500] }}
      >
        {icon ?? <Sparkle size={14} weight="duotone" />}
      </span>
      <span>{children ?? suggestion}</span>
    </button>
  )
}

export interface AiQueueTask {
  id: string
  title: string
  meta?: string
  status: 'pending' | 'running' | 'completed'
}

export interface AiQueueProps extends Omit<React.ComponentProps<'div'>, 'title' | 'children'> {
  items: AiQueueTask[]
  title?: React.ReactNode
  showCompleted?: boolean
}

export function AiQueue({
  items,
  title = '任务队列',
  showCompleted = true,
  className,
  ...props
}: AiQueueProps) {
  const remaining = items.filter((i) => i.status !== 'completed')
  const completed = items.filter((i) => i.status === 'completed')

  return (
    <div
      data-slot="ai-queue"
      className={cn('flex w-full flex-col gap-3 rounded-inner bg-glaze-n25 p-3.5', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
          {title}
        </span>
        <span className="rounded-full bg-glaze-n0 px-2.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-accent-700">
          {completed.length}/{items.length}
        </span>
      </div>

      {remaining.length > 0 && (
        <div className="flex flex-col gap-1">
          <span className="px-1 text-xs font-medium tracking-wide text-glaze-n600 uppercase">
            待执行 ({remaining.length})
          </span>
          {remaining.map((item) => (
            <div
              key={item.id}
              data-slot="ai-queue-item"
              data-status={item.status}
              className={cn(
                'flex items-center justify-between gap-2 rounded-icon px-2.5 py-1.5 text-xs',
                item.status === 'running' ? 'bg-glaze-n0 font-semibold text-glaze-accent-900' : 'text-glaze-n900',
              )}
            >
              <div className="flex min-w-0 items-center gap-2">
                {item.status === 'running' ? (
                  <CircleNotch
                    size={14}
                    weight="bold"
                    className="shrink-0 animate-spin text-glaze-accent-500"
                  />
                ) : (
                  <Circle size={14} weight="bold" className="shrink-0 text-glaze-n300" />
                )}
                <span className="truncate">{item.title}</span>
              </div>
              {item.meta && (
                <span className="shrink-0 font-glaze-mono text-xs text-glaze-n600">
                  {item.meta}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {showCompleted && completed.length > 0 && (
        <div className="flex flex-col gap-1">
          <span className="px-1 text-xs font-medium tracking-wide text-glaze-n600 uppercase">
            已完成 ({completed.length})
          </span>
          {completed.map((item) => (
            <div
              key={item.id}
              data-slot="ai-queue-item"
              data-status={item.status}
              className="flex items-center justify-between gap-2 rounded-icon px-2.5 py-1 text-xs text-glaze-n600"
            >
              <div className="flex min-w-0 items-center gap-2">
                <CheckCircle
                  size={14}
                  weight="fill"
                  className="shrink-0"
                  style={{ color: SEMANTIC_TOKENS.normal.dot }}
                />
                <span className="truncate line-through decoration-glaze-n300">{item.title}</span>
              </div>
              {item.meta && (
                <span className="shrink-0 font-glaze-mono text-xs text-glaze-n600">
                  {item.meta}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```
