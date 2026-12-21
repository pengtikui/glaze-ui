# AiToolCall

> Displays a tool invocation’s status, structured arguments, and output.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-tool-call
```

- **Registry JSON**: `/r/ai-tool-call.json`
- **Import Path**: `@/components/ui/ai-tool-call`
- **Exports**: `AiToolCall`, `AiToolCallHeader`, `AiToolCallContent`, `AiToolCallInput`, `AiToolCallOutput`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/json-viewer`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Display status, JSON arguments, and returned output for a single tool or MCP call inside a chat turn

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiTraceWaterfall](/llms/components/ai-trace-waterfall.md) | Reviewing an entire nested call tree with timeline offsets |
| [AiConfirmation](/llms/components/ai-confirmation.md) | Pausing before a high-risk tool runs to request user approval |

## API Reference

### AiToolCall

Extends: `React.ComponentProps<typeof BaseCollapsible.Root>`

Inherits standard Base UI / HTML element props.

### AiToolCallHeader

Extends: `Omit<React.ComponentProps<typeof BaseCollapsible.Trigger>, 'name' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Tool function name, e.g. `query_metrics` |
| `title?` | `string` | — | Display name of the tool |
| `state` | `AiToolCallState` | — | — |
| `duration?` | `string` | — | — |
| `icon?` | `React.ReactNode` | — | — |

### AiToolCallContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### AiToolCallInput

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `unknown` | — | — |
| `label?` | `React.ReactNode` | `'调用参数'` | — |

### AiToolCallOutput

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `output?` | `unknown` | — | — |
| `errorText?` | `string` | — | — |
| `label?` | `React.ReactNode` | `'返回结果'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-panel-open` | Present when tool input/output details are expanded |
| `data-tool-state` | Invocation state (input-streaming | input-available | approval-requested | output-available | output-error) |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { CaretDown, Wrench } from '@phosphor-icons/react'
import { cn } from 'cn'
import { JsonViewer } from '@/components/ui/json-viewer'
import { StatusPill } from '@/components/ui/status-pill'
import type { Status } from '@/lib/tokens'

export type AiToolCallState =
  | 'input-streaming'
  | 'input-available'
  | 'approval-requested'
  | 'output-available'
  | 'output-error'

export interface AiToolCallProps extends React.ComponentProps<typeof BaseCollapsible.Root> {}

const TOOL_STATE_MAP: Record<AiToolCallState, { status: Status; label: string }> = {
  'input-streaming': { status: 'info', label: '生成参数' },
  'input-available': { status: 'info', label: '执行中' },
  'approval-requested': { status: 'warning', label: '待审批' },
  'output-available': { status: 'normal', label: '已完成' },
  'output-error': { status: 'error', label: '执行失败' },
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

export function AiToolCall({ className, ...props }: AiToolCallProps) {
  return (
    <BaseCollapsible.Root
      data-slot="ai-tool-call"
      className={cn('w-full rounded-inner bg-glaze-n25 px-4 py-3', className)}
      {...props}
    />
  )
}

export interface AiToolCallHeaderProps
  extends Omit<React.ComponentProps<typeof BaseCollapsible.Trigger>, 'name' | 'title'> {
  /** Tool function name, e.g. `query_metrics` */
  name: string
  /** Display name of the tool */
  title?: string
  state: AiToolCallState
  duration?: string
  icon?: React.ReactNode
}

export function AiToolCallHeader({
  name,
  title,
  state,
  duration,
  icon,
  className,
  ...props
}: AiToolCallHeaderProps) {
  const mapped = TOOL_STATE_MAP[state]
  return (
    <BaseCollapsible.Trigger
      data-slot="ai-tool-call-header"
      data-tool-state={state}
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-left outline-none',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-icon bg-glaze-accent-100 text-glaze-accent-700">
          {icon ?? <Wrench size={14} weight="duotone" />}
        </span>
        <span className="truncate font-glaze-mono text-xs font-medium text-glaze-n900">
          {name}
        </span>
        {title && (
          <span className="hidden truncate text-xs text-glaze-n600 sm:inline">{title}</span>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {duration && (
          <span className="font-glaze-mono text-xs text-glaze-n600">{duration}</span>
        )}
        <StatusPill status={mapped.status} size="sm">
          {mapped.label}
        </StatusPill>
        <CaretDown
          size={14}
          weight="bold"
          className="text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
        />
      </div>
    </BaseCollapsible.Trigger>
  )
}

export function AiToolCallContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="ai-tool-call-content"
      className={cn(PANEL_MOTION, 'mt-3 flex flex-col gap-2.5', className)}
      {...props}
    />
  )
}

export interface AiToolCallInputProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  input: unknown
  label?: React.ReactNode
}

export function AiToolCallInput({
  input,
  label = '调用参数',
  className,
  ...props
}: AiToolCallInputProps) {
  return (
    <div data-slot="ai-tool-call-input" className={cn('flex flex-col gap-1', className)} {...props}>
      <span className="text-xs font-medium tracking-wide text-glaze-n600 uppercase">
        {label}
      </span>
      {typeof input === 'string' ? (
        <pre className="m-0 overflow-x-auto rounded-item p-3 font-glaze-mono ring-1 ring-glaze-n150 ring-inset text-xs leading-relaxed text-glaze-n900">
          <code>{input}</code>
        </pre>
      ) : (
        <JsonViewer data={input} className="bg-transparent ring-1 ring-glaze-n150 ring-inset" />
      )}
    </div>
  )
}

export interface AiToolCallOutputProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  output?: unknown
  errorText?: string
  label?: React.ReactNode
}

export function AiToolCallOutput({
  output,
  errorText,
  label = '返回结果',
  className,
  ...props
}: AiToolCallOutputProps) {
  if (!output && !errorText) return null
  const isError = Boolean(errorText)

  return (
    <div
      data-slot="ai-tool-call-output"
      data-error={isError ? '' : undefined}
      className={cn('flex flex-col gap-1', className)}
      {...props}
    >
      <span
        className={cn(
          'text-xs font-medium tracking-wide uppercase',
          isError ? 'text-glaze-coral-700' : 'text-glaze-n600',
        )}
      >
        {isError ? '错误信息' : label}
      </span>
      {isError ? (
        <pre className="m-0 overflow-x-auto rounded-item bg-glaze-coral-50 p-3 font-glaze-mono text-xs leading-relaxed text-glaze-coral-900">
          <code>{errorText}</code>
        </pre>
      ) : typeof output === 'string' ? (
        <pre className="m-0 overflow-x-auto rounded-item p-3 font-glaze-mono ring-1 ring-glaze-n150 ring-inset text-xs leading-relaxed text-glaze-n900">
          <code>{output}</code>
        </pre>
      ) : (
        <JsonViewer data={output} className="bg-transparent ring-1 ring-glaze-n150 ring-inset" />
      )}
    </div>
  )
}
```
