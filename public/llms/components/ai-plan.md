# AiPlan (执行计划)

> AI 拆出的任务步骤和进度。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-plan
```

- **Registry JSON**: `/r/ai-plan.json`
- **Import Path**: `@/components/ui/ai-plan`
- **Exports**: `AiPlan`, `AiPlanHeader`, `AiPlanTitle`, `AiPlanDescription`, `AiPlanContent`, `AiPlanStep`, `AiPlanFooter`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Agent 动手前先给出分步执行计划，并在执行中实时更新每项完成进度

| Alternative | When to Choose It Instead |
| --- | --- |
| [Stepper (步骤条)](/llms/components/stepper.md) | 普通业务表单或向导页面的固定流程条 |
| [AiChainOfThought (AI 思考步骤)](/llms/components/ai-chain-of-thought.md) | 事后或实时回放模型的思考检索轨迹 |

## API Reference

### AiPlan

Extends: `React.ComponentProps<typeof BaseCollapsible.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `completed?` | `number` | — | 已完成步数，和 total 一起显示计数与进度条 |
| `total?` | `number` | — | — |
| `streaming?` | `boolean` | `false` | 计划仍在生成，标题显示流光 |
| `hue?` | `Hue` | `'periwinkle'` | — |

### AiPlanHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiPlanTitle

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiPlanDescription

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiPlanContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### AiPlanStep

Extends: `Omit<React.ComponentProps<'div'>, 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | — |
| `detail?` | `React.ReactNode` | — | — |
| `status?` | `AiPlanStepStatus` | `'pending'` | — |
| `duration?` | `string` | — | — |

### AiPlanFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiPlanStepItem`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `detail` | `string` | No |
| `status` | `AiPlanStepStatus` | Yes |
| `duration` | `string` | No |

#### `AiPlanContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `completed` | `number` | No |
| `total` | `number` | No |
| `streaming` | `boolean` | Yes |
| `hue` | `Hue` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-streaming` | 计划仍在生成 |
| `data-status` | 计划步骤状态（pending | running | done | skipped | error） |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { Progress as BaseProgress } from '@base-ui/react/progress'
import {
  CaretDown,
  CheckCircle,
  Circle,
  CircleNotch,
  ListChecks,
  MinusCircle,
  WarningCircle,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue } from '@/lib/tokens'

export type AiPlanStepStatus = 'pending' | 'running' | 'done' | 'skipped' | 'error'

export interface AiPlanProps extends React.ComponentProps<typeof BaseCollapsible.Root> {
  /** 已完成步数，和 total 一起显示计数与进度条 */
  completed?: number
  total?: number
  /** 计划仍在生成，标题显示流光 */
  streaming?: boolean
  hue?: Hue
}

export interface AiPlanStepItem {
  id: string
  title: string
  detail?: string
  status: AiPlanStepStatus
  duration?: string
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

interface AiPlanContextValue {
  completed?: number
  total?: number
  streaming: boolean
  hue: Hue
}

const AiPlanContext = React.createContext<AiPlanContextValue>({
  streaming: false,
  hue: 'periwinkle',
})

export function AiPlan({
  completed,
  total,
  streaming = false,
  hue = 'periwinkle',
  defaultOpen = true,
  className,
  ...props
}: AiPlanProps) {
  const value = React.useMemo(
    () => ({ completed, total, streaming, hue }),
    [completed, total, streaming, hue],
  )
  return (
    <AiPlanContext.Provider value={value}>
      <BaseCollapsible.Root
        data-slot="ai-plan"
        data-streaming={streaming ? '' : undefined}
        defaultOpen={defaultOpen}
        className={cn('w-full rounded-inner bg-glaze-n25 p-4', className)}
        {...props}
      />
    </AiPlanContext.Provider>
  )
}

/** 折叠触发行和进度条；children 放 AiPlanTitle、AiPlanDescription。 */
export function AiPlanHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { completed, total, hue } = React.useContext(AiPlanContext)
  const palette = HUE_PALETTES[hue]
  const hasCount = completed !== undefined && total !== undefined
  const pct = hasCount && total > 0 ? Math.round((completed / total) * 100) : null

  return (
    <div data-slot="ai-plan-header" className={cn('flex flex-col gap-2.5', className)} {...props}>
      <BaseCollapsible.Trigger
        data-slot="ai-plan-trigger"
        className="group flex w-full cursor-pointer items-center justify-between gap-3 text-left outline-none"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-icon"
            style={{ backgroundColor: palette[100], color: palette[700] }}
          >
            <ListChecks size={15} weight="bold" />
          </span>
          <div className="min-w-0">{children}</div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {hasCount && (
            <span
              className="rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold"
              style={{ backgroundColor: palette[100], color: palette[700] }}
            >
              {completed}/{total}
            </span>
          )}
          <CaretDown
            size={14}
            weight="bold"
            className="text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
          />
        </div>
      </BaseCollapsible.Trigger>
      {pct !== null && (
        <BaseProgress.Root data-slot="ai-plan-progress" value={pct}>
          <BaseProgress.Track className="h-1.5 w-full overflow-hidden rounded-full bg-glaze-track">
            <BaseProgress.Indicator
              className="h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ backgroundColor: palette[500] }}
            />
          </BaseProgress.Track>
        </BaseProgress.Root>
      )}
    </div>
  )
}

export function AiPlanTitle({ className, ...props }: React.ComponentProps<'div'>) {
  const { streaming } = React.useContext(AiPlanContext)
  return (
    <div
      data-slot="ai-plan-title"
      className={cn(
        'truncate font-glaze-display text-[14px] font-semibold text-glaze-n900',
        streaming && 'animate-glaze-shimmer',
        className,
      )}
      {...props}
    />
  )
}

export function AiPlanDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-plan-description"
      className={cn('truncate text-[12px] text-glaze-n600', className)}
      {...props}
    />
  )
}

export function AiPlanContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="ai-plan-content"
      className={cn(PANEL_MOTION, 'mt-3 flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export interface AiPlanStepProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  title: React.ReactNode
  detail?: React.ReactNode
  status?: AiPlanStepStatus
  duration?: string
}

export function AiPlanStep({
  title,
  detail,
  status = 'pending',
  duration,
  className,
  ...props
}: AiPlanStepProps) {
  const icon =
    status === 'done' ? (
      <CheckCircle size={15} weight="fill" style={{ color: SEMANTIC_TOKENS.normal.dot }} />
    ) : status === 'running' ? (
      <CircleNotch
        size={15}
        weight="bold"
        className="animate-spin"
        style={{ color: HUE_PALETTES.periwinkle[500] }}
      />
    ) : status === 'error' ? (
      <WarningCircle size={15} weight="fill" style={{ color: SEMANTIC_TOKENS.error.dot }} />
    ) : status === 'skipped' ? (
      <MinusCircle size={15} weight="fill" className="text-glaze-n300" />
    ) : (
      <Circle size={14} weight="bold" className="text-glaze-n300" />
    )

  return (
    <div
      data-slot="ai-plan-step"
      data-status={status}
      className={cn(
        'flex items-start gap-2.5 rounded-item px-3 py-2 transition-colors',
        status === 'running' ? 'bg-glaze-n0' : 'bg-transparent',
        status === 'skipped' && 'opacity-55',
        className,
      )}
      {...props}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'text-[14px] font-semibold',
              status === 'done'
                ? 'text-glaze-n700 line-through decoration-glaze-n300'
                : 'text-glaze-n900',
              status === 'running' && 'text-glaze-periwinkle-900',
            )}
          >
            {title}
          </span>
          {duration && (
            <span className="shrink-0 font-glaze-mono text-[12px] text-glaze-n600">{duration}</span>
          )}
        </div>
        {detail && <div className="mt-0.5 text-[12px] text-glaze-n600">{detail}</div>}
      </div>
    </div>
  )
}

export function AiPlanFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-plan-footer"
      className={cn('mt-3 flex flex-wrap items-center justify-end gap-2 pt-2', className)}
      {...props}
    />
  )
}
```
