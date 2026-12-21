# AiChainOfThought

> Timeline view for multi-step AI retrieval and analysis.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-chain-of-thought
```

- **Registry JSON**: `/r/ai-chain-of-thought.json`
- **Import Path**: `@/components/ui/ai-chain-of-thought`
- **Exports**: `AiChainOfThought`, `AiChainOfThoughtHeader`, `AiChainOfThoughtContent`, `AiChainOfThoughtStep`, `AiChainOfThoughtSearchResults`, `AiChainOfThoughtSearchResult`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Ordered step list presenting an agent’s retrieval, tool, and synthesis stages with per-step status

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiReasoning](/llms/components/ai-reasoning.md) | Single continuous stream of model thinking text |
| [AiPlan](/llms/components/ai-plan.md) | Upfront checklist of planned tasks updated as each step completes |
| [AiTraceWaterfall](/llms/components/ai-trace-waterfall.md) | Engineering-grade span waterfall with full timing data |

## API Reference

### AiChainOfThought

Extends: `React.ComponentProps<typeof BaseCollapsible.Root>`

Inherits standard Base UI / HTML element props.

### AiChainOfThoughtHeader

Extends: `React.ComponentProps<typeof BaseCollapsible.Trigger>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge?` | `React.ReactNode` | — | Tag to the right of the title, e.g. the step count |

### AiChainOfThoughtContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### AiChainOfThoughtStep

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | — |
| `description?` | `React.ReactNode` | — | — |
| `status?` | `AiChainStepStatus` | `'complete'` | — |
| `icon?` | `React.ReactNode` | — | — |
| `duration?` | `string` | — | — |

### AiChainOfThoughtSearchResults

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiChainOfThoughtSearchResult

Extends: `React.ComponentProps<'a'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-status` | Step status (complete | active | pending | error) |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import {
  CaretDown,
  CheckCircle,
  Circle,
  CircleNotch,
  Globe,
  Path,
  WarningCircle,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue } from '@/lib/tokens'

export type AiChainStepStatus = 'complete' | 'active' | 'pending' | 'error'

export interface AiChainOfThoughtProps extends React.ComponentProps<typeof BaseCollapsible.Root> {}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

const SEARCH_RESULT_HUE: Record<Hue, string> = {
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

export function AiChainOfThought({
  defaultOpen = true,
  className,
  ...props
}: AiChainOfThoughtProps) {
  return (
    <BaseCollapsible.Root
      data-slot="ai-chain-of-thought"
      defaultOpen={defaultOpen}
      className={cn('w-full rounded-inner bg-glaze-n25 px-4 py-3', className)}
      {...props}
    />
  )
}

export interface AiChainOfThoughtHeaderProps
  extends React.ComponentProps<typeof BaseCollapsible.Trigger> {
  /** Tag to the right of the title, e.g. the step count */
  badge?: React.ReactNode
}

export function AiChainOfThoughtHeader({
  children = '思考步骤',
  badge,
  className,
  ...props
}: AiChainOfThoughtHeaderProps) {
  return (
    <BaseCollapsible.Trigger
      data-slot="ai-chain-of-thought-header"
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-left outline-none',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-glaze-accent-100 text-glaze-accent-700">
          <Path size={14} weight="bold" />
        </span>
        <span className="truncate text-sm font-semibold text-glaze-n900">{children}</span>
        {badge}
      </div>
      <CaretDown
        size={14}
        weight="bold"
        className="shrink-0 text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
      />
    </BaseCollapsible.Trigger>
  )
}

export function AiChainOfThoughtContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="ai-chain-of-thought-content"
      className={cn(PANEL_MOTION, 'mt-3 flex flex-col gap-3', className)}
      {...props}
    />
  )
}

export interface AiChainOfThoughtStepProps extends React.ComponentProps<'div'> {
  label: React.ReactNode
  description?: React.ReactNode
  status?: AiChainStepStatus
  icon?: React.ReactNode
  duration?: string
}

export function AiChainOfThoughtStep({
  label,
  description,
  status = 'complete',
  icon,
  duration,
  className,
  children,
  ...props
}: AiChainOfThoughtStepProps) {
  const statusIcon =
    icon ??
    (status === 'complete' ? (
      <CheckCircle size={15} weight="fill" style={{ color: SEMANTIC_TOKENS.normal.dot }} />
    ) : status === 'active' ? (
      <CircleNotch
        size={15}
        weight="bold"
        className="animate-spin"
        style={{ color: HUE_PALETTES.accent[500] }}
      />
    ) : status === 'error' ? (
      <WarningCircle size={15} weight="fill" style={{ color: SEMANTIC_TOKENS.error.dot }} />
    ) : (
      <Circle size={14} weight="bold" className="text-glaze-n300" />
    ))

  return (
    <div
      data-slot="ai-chain-of-thought-step"
      data-status={status}
      className={cn(
        'relative flex gap-2.5 pl-0.5',
        status === 'pending' && 'opacity-60',
        className,
      )}
      {...props}
    >
      <div className="relative flex flex-col items-center">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-glaze-n0">
          {statusIcon}
        </span>
        <span
          aria-hidden="true"
          className="mt-1 w-[1.5px] flex-1 rounded-full bg-glaze-n100 last:hidden"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1 pb-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'text-sm font-semibold text-glaze-n900',
              status === 'active' && 'animate-glaze-shimmer',
            )}
          >
            {label}
          </span>
          {duration && (
            <span className="shrink-0 font-glaze-mono text-xs text-glaze-n600">{duration}</span>
          )}
        </div>
        {description && (
          <p className="m-0 text-xs leading-relaxed text-glaze-n600">{description}</p>
        )}
        {children && <div className="mt-1">{children}</div>}
      </div>
    </div>
  )
}

export function AiChainOfThoughtSearchResults({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-chain-of-thought-search-results"
      className={cn('flex flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  )
}

export interface AiChainOfThoughtSearchResultProps extends React.ComponentProps<'a'> {
  hue?: Hue
}

export function AiChainOfThoughtSearchResult({
  hue = 'accent',
  className,
  children,
  ...props
}: AiChainOfThoughtSearchResultProps) {
  return (
    <a
      data-slot="ai-chain-of-thought-search-result"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium no-underline transition-opacity hover:opacity-80',
        SEARCH_RESULT_HUE[hue],
        className,
      )}
      {...props}
    >
      <Globe size={14} weight="bold" />
      <span>{children}</span>
    </a>
  )
}
```
