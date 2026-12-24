# AiTraceWaterfall

> Waterfall timeline showing multi-agent and tool span durations and costs.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-trace-waterfall
```

- **Registry JSON**: `/r/ai-trace-waterfall.json`
- **Import Path**: `@/components/ui/ai-trace-waterfall`
- **Exports**: `AiTraceWaterfall`, `AiTraceHeader`, `AiTraceTitle`, `AiTraceSummary`, `AiTraceDuration`, `AiTraceAxis`, `AiTraceSpan`, `AiTraceInspector`, `AiTraceLegend`
- **NPM Dependencies**: `@base-ui/react`, `cn`, `motion`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Agent observability and debugging panel showing nested spans, timing offset bars, token counts, and statuses

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiChainOfThought](/llms/components/ai-chain-of-thought.md) | Simplified user-facing reasoning steps |
| [AiToolCall](/llms/components/ai-tool-call.md) | Single tool invocation inputs and outputs inline in chat |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Select the focused span |

- **Reduced Motion**: With reduced motion, new rows appear immediately and the demo starts with the complete trace

## API Reference

### AiTraceWaterfall

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `totalMs` | `number` | — | Total duration scale for this run (ms) |
| `elapsedMs?` | `number` | — | Current cursor position during live replay or streaming (ms) |
| `value?` | `string` | — | Value of the selected span (controlled) |
| `defaultValue?` | `string` | — | Initially selected span (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: AiTraceChangeEventDetails) => void` | — | Called when a span is selected |

### AiTraceHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiTraceTitle

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### AiTraceSummary

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiTraceDuration

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### AiTraceAxis

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiTraceSpan

Extends: `Omit<React.ComponentProps<'button'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Identifies the span |
| `label` | `React.ReactNode` | — | Span name |
| `kind?` | `AiTraceSpanKind` | `'tool'` | Span type; sets the bar color |
| `depth?` | `number` | `0` | Nesting depth (0 is top level) |
| `startMs` | `number` | — | Start offset (ms) |
| `durationMs` | `number` | — | Duration (ms) |
| `gapBeforeMs?` | `number` | — | Untraced wait gap before the span (ms), rendered as a hatched placeholder |
| `status?` | `AiTraceSpanStatus` | `'complete'` | — |
| `meta?` | `React.ReactNode` | — | Extra metric on the right, e.g. tokens or cost |

### AiTraceInspector

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiTraceLegend

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiTraceContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `totalMs` | `number` | Yes |
| `animateRows` | `boolean` | Yes |
| `elapsedMs` | `number` | No |
| `value` | `string` | No |
| `select` | `(value: string, eventDetails: AiTraceChangeEventDetails) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | Span type (agent | llm | tool | retrieval) |
| `data-status` | Execution status (running | complete | error) |
| `data-selected` | Present on the selected span |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { motion } from 'motion/react'
import { cn } from 'cn'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { useReducedMotionPreference } from '@/lib/motion'
import { alpha, HUE_PALETTES, type Hue } from '@/lib/tokens'

export type AiTraceSpanKind = 'agent' | 'llm' | 'tool' | 'retrieval'
export type AiTraceSpanStatus = 'running' | 'complete' | 'error'

export type AiTraceChangeEventDetails = ChangeEventDetails<'item-press'>

export interface AiTraceWaterfallProps
  extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Total duration scale for this run (ms) */
  totalMs: number
  /** Current cursor position during live replay or streaming (ms) */
  elapsedMs?: number
  /** Value of the selected span (controlled) */
  value?: string
  /** Initially selected span (uncontrolled) */
  defaultValue?: string
  /** Called when a span is selected */
  onValueChange?: (value: string, eventDetails: AiTraceChangeEventDetails) => void
}

interface AiTraceContextValue {
  totalMs: number
  animateRows: boolean
  elapsedMs?: number
  value?: string
  select: (value: string, eventDetails: AiTraceChangeEventDetails) => void
}

const AiTraceContext = React.createContext<AiTraceContextValue>({
  totalMs: 1000,
  animateRows: false,
  select: () => {},
})

const TRACE_ROW_GRID = 'grid-cols-[minmax(112px,30%)_minmax(0,1fr)_116px]'

const KIND_HUE: Record<AiTraceSpanKind, Hue> = {
  agent: 'periwinkle',
  llm: 'lilac',
  tool: 'sky',
  retrieval: 'aqua',
}

const KIND_LABEL: Record<AiTraceSpanKind, string> = {
  agent: '智能体',
  llm: '模型推理',
  tool: '工具调用',
  retrieval: '检索',
}

const ROW_TRANSITION = {
  height: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
  opacity: { duration: 0.2, ease: 'easeOut' as const },
  y: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
}

function formatMs(ms: number) {
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)}s` : `${Math.round(ms)}ms`
}

export function AiTraceWaterfall({
  totalMs,
  elapsedMs,
  value: controlledValue,
  defaultValue,
  onValueChange,
  className,
  children,
  ...props
}: AiTraceWaterfallProps) {
  const [value, select] = useControllableState(
    controlledValue,
    defaultValue,
    onValueChange as (value: string | undefined, eventDetails: AiTraceChangeEventDetails) => void,
  )
  const reducedMotion = useReducedMotionPreference()
  const animateRows = elapsedMs !== undefined && reducedMotion === false
  const ctx = React.useMemo(
    () => ({ totalMs: Math.max(1, totalMs), elapsedMs, value, select, animateRows }),
    [totalMs, elapsedMs, value, select, animateRows],
  )

  return (
    <AiTraceContext.Provider value={ctx}>
      <div
        data-slot="ai-trace-waterfall"
        className={cn('flex w-full flex-col rounded-inner bg-glaze-n25 p-4', className)}
        {...props}
      >
        {children}
      </div>
    </AiTraceContext.Provider>
  )
}

/** Row above the timeline. Shows the title and the duration when children is omitted. */
export function AiTraceHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-trace-header"
      className={cn('mb-2 flex flex-wrap items-center gap-2', className)}
      {...props}
    >
      {children ?? (
        <>
          <AiTraceTitle />
          <AiTraceSummary />
        </>
      )}
    </div>
  )
}

export function AiTraceTitle({ className, children = '执行追踪', ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="ai-trace-title"
      className={cn('truncate font-glaze-display text-base font-semibold text-glaze-n900', className)}
      {...props}
    >
      {children}
    </span>
  )
}

/** Totals at the end of the header, such as cost and tokens. Holds the duration when children is omitted. */
export function AiTraceSummary({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-trace-summary"
      className={cn('ml-auto flex items-center gap-2 text-xs text-glaze-n600', className)}
      {...props}
    >
      {children ?? <AiTraceDuration />}
    </div>
  )
}

/** Time spent so far, or the total; children replace it. */
export function AiTraceDuration({ className, children, ...props }: React.ComponentProps<'span'>) {
  const { totalMs, elapsedMs } = React.useContext(AiTraceContext)
  return (
    <span
      data-slot="ai-trace-duration"
      className={cn(
        'min-w-14 rounded-full bg-glaze-n0 px-2.5 py-0.5 text-center font-medium text-glaze-n900',
        className,
      )}
      {...props}
    >
      {children ?? formatMs(elapsedMs ?? totalMs)}
    </span>
  )
}

/** Timeline ruler, aligned with the span bars below. */
export function AiTraceAxis({ className, ...props }: React.ComponentProps<'div'>) {
  const { totalMs } = React.useContext(AiTraceContext)
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <div
      data-slot="ai-trace-axis"
      aria-hidden="true"
      className={cn(
        'mb-1 grid items-center gap-3 px-2.5 pb-1 font-glaze-mono text-2xs text-glaze-n500 tabular-nums',
        TRACE_ROW_GRID,
        className,
      )}
      {...props}
    >
      <span>阶段</span>
      <div className="flex items-center justify-between">
        {ticks.map((ratio) => (
          <span key={ratio}>{formatMs(totalMs * ratio)}</span>
        ))}
      </div>
      <span className="text-right">耗时</span>
    </div>
  )
}

export interface AiTraceSpanProps extends Omit<React.ComponentProps<'button'>, 'value'> {
  /** Identifies the span */
  value: string
  /** Span name */
  label: React.ReactNode
  /** Span type; sets the bar color */
  kind?: AiTraceSpanKind
  /** Nesting depth (0 is top level) */
  depth?: number
  /** Start offset (ms) */
  startMs: number
  /** Duration (ms) */
  durationMs: number
  /** Untraced wait gap before the span (ms), rendered as a hatched placeholder */
  gapBeforeMs?: number
  status?: AiTraceSpanStatus
  /** Extra metric on the right, e.g. tokens or cost */
  meta?: React.ReactNode
}

export function AiTraceSpan({
  value,
  label,
  kind = 'tool',
  depth = 0,
  startMs,
  durationMs,
  gapBeforeMs,
  status = 'complete',
  meta,
  className,
  ...props
}: AiTraceSpanProps) {
  const { totalMs, elapsedMs, value: current, select, animateRows } = React.useContext(AiTraceContext)
  const selected = current === value
  const hue = status === 'error' ? 'coral' : KIND_HUE[kind]
  const palette = HUE_PALETTES[hue]

  const leftPct = Math.min(100, Math.max(0, (startMs / totalMs) * 100))
  const widthPct = Math.min(100 - leftPct, Math.max(0, (durationMs / totalMs) * 100))
  const visibleWidthPct = durationMs > 0 || status === 'running' ? Math.max(widthPct, 0.8) : 0
  const rightInsetPct = Math.max(0, 100 - leftPct - visibleWidthPct)

  const gapStartMs = gapBeforeMs ? Math.max(0, startMs - gapBeforeMs) : 0
  const gapLeftPct = (gapStartMs / totalMs) * 100
  const gapRightInsetPct = gapBeforeMs ? Math.max(0, 100 - leftPct) : 100
  const hasGap = Boolean(gapBeforeMs && leftPct - gapLeftPct > 0.4)

  const cursorPct =
    elapsedMs !== undefined ? Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100)) : null

  return (
    <motion.div
      data-slot="ai-trace-span-row"
      initial={animateRows ? { opacity: 0, height: 0, y: -4 } : false}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      transition={ROW_TRANSITION}
      className="overflow-hidden"
    >
      <div className="pb-1">
        <button
          type="button"
          data-slot="ai-trace-span"
          data-kind={kind}
          data-status={status}
          data-selected={selected ? '' : undefined}
          aria-pressed={selected}
          className={cn(
            'grid w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-left transition-colors outline-none',
            TRACE_ROW_GRID,
            'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-accent-500',
            selected
              ? 'bg-glaze-n0 ring-2 ring-inset ring-glaze-accent-500/50'
              : 'hover:bg-glaze-n0/80',
            className,
          )}
          {...mergeProps<'button'>(
            { onClick: (event) => select(value, createChangeEventDetails('item-press', event)) },
            props,
          )}
        >
          <div className="flex min-w-0 items-center gap-1.5" style={{ paddingLeft: depth * 14 }}>
            <span
              className={cn(
                'h-2 w-2 shrink-0 rounded-full',
                status === 'running' && 'animate-glaze-blink',
              )}
              style={{ backgroundColor: palette[500] }}
            />
            <span className="truncate text-sm font-medium text-glaze-n900">{label}</span>
          </div>

          <div className="relative h-5 w-full overflow-hidden rounded-full bg-glaze-n50">
            {/* 25% / 50% / 75% background grid lines */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-glaze-n100" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-glaze-n100" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-glaze-n100" />

            {/* Untraced wait gap (hatched) */}
            {hasGap && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1.5 bottom-1.5"
                style={{
                  clipPath: `inset(0 ${gapRightInsetPct}% 0 ${gapLeftPct}% round 9999px)`,
                  backgroundImage: `repeating-linear-gradient(-45deg, transparent 0 3px, ${alpha('var(--glaze-n500)', 28)} 3px 5px)`,
                }}
              />
            )}

            {/* Span bar: advances via clip-path to avoid layout every frame; shows a sweep while running */}
            {visibleWidthPct > 0 && (
              <span
                className={cn(
                  'absolute inset-x-0 top-1 bottom-1',
                  status === 'running' && 'animate-glaze-skeleton',
                )}
                style={{
                  backgroundColor: palette[500],
                  clipPath: `inset(0 ${rightInsetPct}% 0 ${leftPct}% round 9999px)`,
                  willChange: status === 'running' ? 'clip-path' : undefined,
                }}
              />
            )}

            {/* Live cursor line (GPU transform) */}
            {cursorPct !== null && cursorPct < 100 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ transform: `translateX(${cursorPct}%)`, willChange: 'transform' }}
              >
                <span className="block h-full w-[1.5px] bg-glaze-accent-500" />
              </span>
            )}
          </div>

          <div className="flex min-w-0 items-center justify-end gap-1.5 font-glaze-mono text-xs tabular-nums">
            {status === 'error' ? (
              <span className="truncate font-semibold text-glaze-coral-700">失败</span>
            ) : meta ? (
              <span className="hidden truncate text-glaze-n500 sm:inline">{meta}</span>
            ) : null}
            <span
              className={cn(
                'shrink-0 text-right font-semibold',
                status === 'error' ? 'text-glaze-coral-700' : 'text-glaze-n700',
              )}
              style={status === 'running' ? { color: palette[700] } : undefined}
            >
              {formatMs(durationMs)}
            </span>
          </div>
        </button>
      </div>
    </motion.div>
  )
}

/** Detail summary bar for the selected span, placed at the bottom of the waterfall. */
export function AiTraceInspector({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-trace-inspector"
      className={cn(
        'mt-1.5 flex min-h-10 flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n0 px-3.5 py-2 text-xs text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}

export function AiTraceLegend({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-trace-legend"
      className={cn('mt-2 flex flex-wrap items-center gap-3 text-xs text-glaze-n600', className)}
      {...props}
    >
      {(Object.keys(KIND_HUE) as AiTraceSpanKind[]).map((kind) => (
        <span key={kind} className="inline-flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: HUE_PALETTES[KIND_HUE[kind]][500] }}
          />
          <span>{KIND_LABEL[kind]}</span>
        </span>
      ))}
    </div>
  )
}
```
