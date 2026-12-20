# AiTraceWaterfall (AI 执行瀑布流)

> 展示多智能体与工具并行调用的耗时跨度与费用。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-trace-waterfall
```

- **Registry JSON**: `/r/ai-trace-waterfall.json`
- **Import Path**: `@/components/ui/ai-trace-waterfall`
- **Exports**: `AiTraceWaterfall`, `AiTraceHeader`, `AiTraceAxis`, `AiTraceSpan`, `AiTraceInspector`, `AiTraceLegend`
- **NPM Dependencies**: `cn`, `motion`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Agent 可观测性与调试面板：按父子层级、时间偏移条和 Token/状态展示完整执行链路

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiChainOfThought (AI 思考步骤)](/llms/components/ai-chain-of-thought.md) | 面向终端用户的简化思考步骤展示 |
| [AiToolCall (AI 工具调用)](/llms/components/ai-tool-call.md) | 对话流中展示单次工具调用的入参和返回结果 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | 展开或折叠子 Span 节点 |

- **Reduced Motion**: useReducedMotion 开启时关闭新增行弹簧动画，直接渲染位置

## API Reference

### AiTraceWaterfall

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `totalMs` | `number` | — | 本次运行总时长标尺（毫秒） |
| `elapsedMs?` | `number` | — | 实时回放或流式推进时的当前游标位置（毫秒） |
| `selectedSpanId?` | `string` | — | 当前选中的 Span ID |
| `onSelectSpan?` | `(id: string) => void` | — | — |

### AiTraceHeader

Extends: `Omit<React.ComponentProps<'div'>, 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `React.ReactNode` | `'执行追踪'` | — |
| `duration?` | `React.ReactNode` | — | 总耗时文字，不传则按 elapsedMs / totalMs 格式化 |
| `meta?` | `React.ReactNode` | — | 总费用或 Token 摘要 |
| `actions?` | `React.ReactNode` | — | 右侧附加操作（如重播按钮） |

### AiTraceAxis

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiTraceSpan

Extends: `Omit<React.ComponentProps<'button'>, 'id'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | — |
| `label` | `React.ReactNode` | — | 跨度名称 |
| `kind?` | `AiTraceSpanKind` | `'tool'` | 跨度类型，决定条形颜色 |
| `depth?` | `number` | `0` | 嵌套层级（0 为顶层） |
| `startMs` | `number` | — | 起始偏移（毫秒） |
| `durationMs` | `number` | — | 持续耗时（毫秒） |
| `gapBeforeMs?` | `number` | — | 前置未追踪等待间隙（毫秒），渲染斜纹占位 |
| `status?` | `AiTraceSpanStatus` | `'complete'` | — |
| `meta?` | `React.ReactNode` | — | 右侧附加指标，如 Token 或费用 |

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
| `elapsedMs` | `number` | No |
| `selectedSpanId` | `string` | No |
| `onSelectSpan` | `(id: string) => void` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | 跨度类型（agent | llm | tool | retrieval） |
| `data-status` | 执行状态（running | complete | error） |
| `data-selected` | 当前选中跨度 |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from 'cn'
import { alpha, HUE_PALETTES, type Hue } from '@/lib/tokens'

export type AiTraceSpanKind = 'agent' | 'llm' | 'tool' | 'retrieval'
export type AiTraceSpanStatus = 'running' | 'complete' | 'error'

export interface AiTraceWaterfallProps extends React.ComponentProps<'div'> {
  /** 本次运行总时长标尺（毫秒） */
  totalMs: number
  /** 实时回放或流式推进时的当前游标位置（毫秒） */
  elapsedMs?: number
  /** 当前选中的 Span ID */
  selectedSpanId?: string
  onSelectSpan?: (id: string) => void
}

interface AiTraceContextValue {
  totalMs: number
  elapsedMs?: number
  selectedSpanId?: string
  onSelectSpan?: (id: string) => void
}

const AiTraceContext = React.createContext<AiTraceContextValue>({ totalMs: 1000 })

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
  selectedSpanId,
  onSelectSpan,
  className,
  children,
  ...props
}: AiTraceWaterfallProps) {
  const ctx = React.useMemo(
    () => ({ totalMs: Math.max(1, totalMs), elapsedMs, selectedSpanId, onSelectSpan }),
    [totalMs, elapsedMs, selectedSpanId, onSelectSpan],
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

export interface AiTraceHeaderProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  title?: React.ReactNode
  /** 总耗时文字，不传则按 elapsedMs / totalMs 格式化 */
  duration?: React.ReactNode
  /** 总费用或 Token 摘要 */
  meta?: React.ReactNode
  /** 右侧附加操作（如重播按钮） */
  actions?: React.ReactNode
}

export function AiTraceHeader({
  title = '执行追踪',
  duration,
  meta,
  actions,
  className,
  ...props
}: AiTraceHeaderProps) {
  const { totalMs, elapsedMs } = React.useContext(AiTraceContext)
  const formattedTotal = duration ?? formatMs(elapsedMs !== undefined ? elapsedMs : totalMs)

  return (
    <div
      data-slot="ai-trace-header"
      className={cn('mb-2 flex flex-wrap items-center justify-between gap-2', className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate font-glaze-display text-[15px] font-semibold text-glaze-n900">
          {title}
        </span>
        {actions}
      </div>
      <div className="flex items-center gap-2 font-glaze-mono text-[12px] text-glaze-n600 tabular-nums">
        {meta && <span>{meta}</span>}
        <span className="min-w-14 rounded-full bg-glaze-n0 px-2.5 py-0.5 text-center font-semibold text-glaze-n900">
          {formattedTotal}
        </span>
      </div>
    </div>
  )
}

/** 时间轴刻度尺，与下方跨度条对齐。 */
export function AiTraceAxis({ className, ...props }: React.ComponentProps<'div'>) {
  const { totalMs } = React.useContext(AiTraceContext)
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <div
      data-slot="ai-trace-axis"
      aria-hidden="true"
      className={cn(
        'mb-1 grid items-center gap-3 px-2.5 pb-1 font-glaze-mono text-[11px] text-glaze-n500 tabular-nums',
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

export interface AiTraceSpanProps extends Omit<React.ComponentProps<'button'>, 'id'> {
  id: string
  /** 跨度名称 */
  label: React.ReactNode
  /** 跨度类型，决定条形颜色 */
  kind?: AiTraceSpanKind
  /** 嵌套层级（0 为顶层） */
  depth?: number
  /** 起始偏移（毫秒） */
  startMs: number
  /** 持续耗时（毫秒） */
  durationMs: number
  /** 前置未追踪等待间隙（毫秒），渲染斜纹占位 */
  gapBeforeMs?: number
  status?: AiTraceSpanStatus
  /** 右侧附加指标，如 Token 或费用 */
  meta?: React.ReactNode
}

export function AiTraceSpan({
  id,
  label,
  kind = 'tool',
  depth = 0,
  startMs,
  durationMs,
  gapBeforeMs,
  status = 'complete',
  meta,
  className,
  onClick,
  ...props
}: AiTraceSpanProps) {
  const reducedMotion = useReducedMotion()
  const { totalMs, elapsedMs, selectedSpanId, onSelectSpan } = React.useContext(AiTraceContext)
  const selected = selectedSpanId === id
  const isLive = elapsedMs !== undefined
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
      initial={isLive && !reducedMotion ? { opacity: 0, height: 0, y: -4 } : false}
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
          onClick={(e) => {
            onSelectSpan?.(id)
            onClick?.(e)
          }}
          className={cn(
            'grid w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-left transition-colors outline-none',
            TRACE_ROW_GRID,
            'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-periwinkle-500',
            selected
              ? 'bg-glaze-n0 ring-2 ring-inset ring-glaze-periwinkle-500/50'
              : 'hover:bg-glaze-n0/80',
            className,
          )}
          {...props}
        >
          <div className="flex min-w-0 items-center gap-1.5" style={{ paddingLeft: depth * 14 }}>
            <span
              className={cn(
                'h-2 w-2 shrink-0 rounded-full',
                status === 'running' && 'animate-glaze-blink',
              )}
              style={{ backgroundColor: palette[500] }}
            />
            <span className="truncate text-[13px] font-semibold text-glaze-n900">{label}</span>
          </div>

          <div className="relative h-5 w-full overflow-hidden rounded-full bg-glaze-n50">
            {/* 25% / 50% / 75% 背景刻度线 */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/4 w-px bg-glaze-n100" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-glaze-n100" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3/4 w-px bg-glaze-n100" />

            {/* 未追踪等待间隙（斜纹） */}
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

            {/* 跨度条：clip-path 推进避免每帧触发 layout，运行中带扫光 */}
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

            {/* 实时推进游标线（GPU transform） */}
            {cursorPct !== null && cursorPct < 100 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ transform: `translateX(${cursorPct}%)`, willChange: 'transform' }}
              >
                <span className="block h-full w-[1.5px] bg-glaze-periwinkle-500" />
              </span>
            )}
          </div>

          <div className="flex min-w-0 items-center justify-end gap-1.5 font-glaze-mono text-[12px] tabular-nums">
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

/** 选中跨度的详情摘要栏，放在瀑布流底部。 */
export function AiTraceInspector({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-trace-inspector"
      className={cn(
        'mt-1.5 flex min-h-10 flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n0 px-3.5 py-2 text-[12px] text-glaze-n700',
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
      className={cn('mt-2 flex flex-wrap items-center gap-3 text-[12px] text-glaze-n600', className)}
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
