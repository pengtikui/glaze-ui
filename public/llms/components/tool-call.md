# ToolCall (工具调用)

> 显示一次工具调用的状态、参数和结果。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/tool-call
```

- **Registry JSON**: `/r/tool-call.json`
- **Import Path**: `@/components/ui/tool-call`
- **Exports**: `ToolCall`, `ToolCallHeader`, `ToolCallContent`, `ToolCallInput`, `ToolCallOutput`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`

## API Reference

### ToolCall

Extends: `React.ComponentProps<typeof BaseCollapsible.Root>`

Inherits standard Base UI / HTML element props.

### ToolCallHeader

Extends: `Omit<React.ComponentProps<typeof BaseCollapsible.Trigger>, 'name' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | 工具函数名，如 `query_metrics` |
| `title?` | `string` | — | 工具的中文名 |
| `state` | `ToolCallState` | — | — |
| `duration?` | `string` | — | — |
| `icon?` | `React.ReactNode` | — | — |

### ToolCallContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### ToolCallInput

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `unknown` | — | — |
| `label?` | `React.ReactNode` | `'调用参数'` | — |

### ToolCallOutput

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `output?` | `unknown` | — | — |
| `errorText?` | `string` | — | — |
| `label?` | `React.ReactNode` | `'返回结果'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-panel-open` | 工具入参/输出详情已展开 |
| `data-tool-state` | 调用状态（input-streaming | input-available | approval-requested | output-available | output-error） |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { CaretDown, Wrench } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import type { Status } from '@/lib/tokens'

export type ToolCallState =
  | 'input-streaming'
  | 'input-available'
  | 'approval-requested'
  | 'output-available'
  | 'output-error'

export interface ToolCallProps extends React.ComponentProps<typeof BaseCollapsible.Root> {}

const TOOL_STATE_MAP: Record<ToolCallState, { status: Status; label: string }> = {
  'input-streaming': { status: 'info', label: '生成参数' },
  'input-available': { status: 'info', label: '执行中' },
  'approval-requested': { status: 'warning', label: '待审批' },
  'output-available': { status: 'normal', label: '已完成' },
  'output-error': { status: 'error', label: '执行失败' },
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

export function ToolCall({ className, ...props }: ToolCallProps) {
  return (
    <BaseCollapsible.Root
      data-slot="tool-call"
      className={cn('w-full rounded-inner bg-glaze-n25 px-4 py-3', className)}
      {...props}
    />
  )
}

export interface ToolCallHeaderProps
  extends Omit<React.ComponentProps<typeof BaseCollapsible.Trigger>, 'name' | 'title'> {
  /** 工具函数名，如 `query_metrics` */
  name: string
  /** 工具的中文名 */
  title?: string
  state: ToolCallState
  duration?: string
  icon?: React.ReactNode
}

export function ToolCallHeader({
  name,
  title,
  state,
  duration,
  icon,
  className,
  ...props
}: ToolCallHeaderProps) {
  const mapped = TOOL_STATE_MAP[state]
  return (
    <BaseCollapsible.Trigger
      data-slot="tool-call-header"
      data-tool-state={state}
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-left outline-none',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px] bg-glaze-n0 text-glaze-sky-900">
          {icon ?? <Wrench size={14} weight="duotone" />}
        </span>
        <span className="truncate font-glaze-mono text-[12px] font-semibold text-glaze-n900">
          {name}
        </span>
        {title && (
          <span className="hidden truncate text-[12px] text-glaze-n600 sm:inline">{title}</span>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {duration && (
          <span className="font-glaze-mono text-[12px] text-glaze-n600">{duration}</span>
        )}
        <StatusPill status={mapped.status} size="sm">{mapped.label}</StatusPill>
        <CaretDown
          size={14}
          weight="bold"
          className="text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
        />
      </div>
    </BaseCollapsible.Trigger>
  )
}

export function ToolCallContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="tool-call-content"
      className={cn(PANEL_MOTION, 'mt-3 flex flex-col gap-2.5', className)}
      {...props}
    />
  )
}

function formatPayload(value: unknown) {
  return typeof value === 'string' ? value : JSON.stringify(value, null, 2)
}

export interface ToolCallInputProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  input: unknown
  label?: React.ReactNode
}

export function ToolCallInput({ input, label = '调用参数', className, ...props }: ToolCallInputProps) {
  return (
    <div data-slot="tool-call-input" className={cn('flex flex-col gap-1', className)} {...props}>
      <span className="text-[12px] font-semibold tracking-[0.04em] text-glaze-n600 uppercase">
        {label}
      </span>
      <pre className="m-0 overflow-x-auto rounded-item bg-glaze-n0 p-3 font-glaze-mono text-[12px] leading-relaxed text-glaze-n900">
        <code>{formatPayload(input)}</code>
      </pre>
    </div>
  )
}

export interface ToolCallOutputProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  output?: unknown
  errorText?: string
  label?: React.ReactNode
}

export function ToolCallOutput({
  output,
  errorText,
  label = '返回结果',
  className,
  ...props
}: ToolCallOutputProps) {
  if (!output && !errorText) return null
  const isError = Boolean(errorText)

  return (
    <div
      data-slot="tool-call-output"
      data-error={isError ? '' : undefined}
      className={cn('flex flex-col gap-1', className)}
      {...props}
    >
      <span
        className={cn(
          'text-[12px] font-semibold tracking-[0.04em] uppercase',
          isError ? 'text-glaze-coral-700' : 'text-glaze-n500',
        )}
      >
        {isError ? '错误信息' : label}
      </span>
      <pre
        className={cn(
          'm-0 overflow-x-auto rounded-item p-3 font-glaze-mono text-[12px] leading-relaxed',
          isError ? 'bg-glaze-coral-50 text-glaze-coral-700' : 'bg-glaze-n0 text-glaze-n900',
        )}
      >
        <code>{errorText ?? formatPayload(output)}</code>
      </pre>
    </div>
  )
}
```
