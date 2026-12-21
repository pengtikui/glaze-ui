# AiReasoning

> Collapsible AI reasoning panel with live timer and skip-to-answer action.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-reasoning
```

- **Registry JSON**: `/r/ai-reasoning.json`
- **Import Path**: `@/components/ui/ai-reasoning`
- **Exports**: `AiReasoning`, `AiReasoningTrigger`, `AiReasoningAction`, `AiReasoningContent`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Single streaming thought block (e.g. DeepSeek / Claude Thinking) that auto-collapses with elapsed time once finished

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiChainOfThought](/llms/components/ai-chain-of-thought.md) | Structured multi-step stages (search, analyze, conclude) |
| [AiTraceWaterfall](/llms/components/ai-trace-waterfall.md) | Exact timelines and parent-child span latency breakdowns |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Expand or collapse reasoning details |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### AiReasoning

Extends: `Omit<React.ComponentProps<typeof BaseCollapsible.Root>, 'onOpenChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isStreaming?` | `boolean` | `false` | The model is streaming its reasoning |
| `duration?` | `number` | — | Thinking time (seconds); counted live during streaming when omitted |
| `onOpenChange?` | `(open: boolean) => void` | — | — |
| `autoCollapse?` | `boolean` | `false` | Opens when output starts, closes when it ends |
| `hue?` | `Hue` | `'accent'` | — |

### AiReasoningTrigger

Extends: `React.ComponentProps<typeof BaseCollapsible.Trigger>`

Inherits standard Base UI / HTML element props.

### AiReasoningAction

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### AiReasoningContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiReasoningContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `isStreaming` | `boolean` | Yes |
| `duration` | `number` | No |
| `elapsed` | `number` | No |
| `hue` | `Hue` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-streaming` | Present while reasoning text is streaming |
| `data-panel-open` | Present when the reasoning details panel is expanded |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { Brain, CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface AiReasoningProps
  extends Omit<React.ComponentProps<typeof BaseCollapsible.Root>, 'onOpenChange'> {
  /** The model is streaming its reasoning */
  isStreaming?: boolean
  /** Thinking time (seconds); counted live during streaming when omitted */
  duration?: number
  onOpenChange?: (open: boolean) => void
  /** Opens when output starts, closes when it ends */
  autoCollapse?: boolean
  hue?: Hue
}

const REASONING_SURFACE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-50',
  mint: 'bg-glaze-mint-50',
  peach: 'bg-glaze-peach-50',
  lilac: 'bg-glaze-lilac-50',
  rose: 'bg-glaze-rose-50',
  lemon: 'bg-glaze-lemon-50',
  aqua: 'bg-glaze-aqua-50',
  periwinkle: 'bg-glaze-periwinkle-50',
  accent: 'bg-glaze-accent-50',
  coral: 'bg-glaze-coral-50',
}

const REASONING_TEXT: Record<Hue, string> = {
  sky: 'border-glaze-sky-300 text-glaze-sky-700',
  mint: 'border-glaze-mint-300 text-glaze-mint-700',
  peach: 'border-glaze-peach-300 text-glaze-peach-700',
  lilac: 'border-glaze-lilac-300 text-glaze-lilac-700',
  rose: 'border-glaze-rose-300 text-glaze-rose-700',
  lemon: 'border-glaze-lemon-300 text-glaze-lemon-700',
  aqua: 'border-glaze-aqua-300 text-glaze-aqua-700',
  periwinkle: 'border-glaze-periwinkle-300 text-glaze-periwinkle-700',
  accent: 'border-glaze-accent-300 text-glaze-accent-700',
  coral: 'border-glaze-coral-300 text-glaze-coral-700',
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

interface AiReasoningContextValue {
  isStreaming: boolean
  duration?: number
  elapsed?: number
  hue: Hue
}

const AiReasoningContext = React.createContext<AiReasoningContextValue>({
  isStreaming: false,
  hue: 'lilac',
})

export function AiReasoning({
  isStreaming = false,
  duration,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  autoCollapse = false,
  hue = 'accent',
  className,
  ...props
}: AiReasoningProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen || isStreaming)
  const [elapsed, setElapsed] = React.useState<number | undefined>(undefined)
  const isControlled = controlledOpen !== undefined
  const open = isControlled ? controlledOpen : uncontrolledOpen

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next)
      onOpenChange?.(next)
    },
    [isControlled, onOpenChange],
  )

  const prevStreaming = React.useRef(isStreaming)
  React.useEffect(() => {
    if (isStreaming && !prevStreaming.current) {
      handleOpenChange(true)
    } else if (!isStreaming && prevStreaming.current && autoCollapse) {
      handleOpenChange(false)
    }
    prevStreaming.current = isStreaming
  }, [isStreaming, autoCollapse, handleOpenChange])

  React.useEffect(() => {
    if (!isStreaming || duration !== undefined) return
    const started = Date.now()
    setElapsed(0)
    const id = window.setInterval(() => {
      setElapsed(Number(((Date.now() - started) / 1000).toFixed(1)))
    }, 100)
    return () => window.clearInterval(id)
  }, [isStreaming, duration])

  const value = React.useMemo(
    () => ({ isStreaming, duration, elapsed, hue }),
    [isStreaming, duration, elapsed, hue],
  )

  return (
    <AiReasoningContext.Provider value={value}>
      <BaseCollapsible.Root
        data-slot="ai-reasoning"
        data-streaming={isStreaming ? '' : undefined}
        open={open}
        onOpenChange={(next) => handleOpenChange(next)}
        className={cn('w-full rounded-inner px-3.5 py-2.5', REASONING_SURFACE[hue], className)}
        {...props}
      />
    </AiReasoningContext.Provider>
  )
}

/** Shows a Chinese "Thinking…" label or the elapsed time by default; pass children to use your own text. */
export function AiReasoningTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Trigger>) {
  const { isStreaming, duration, elapsed, hue } = React.useContext(AiReasoningContext)
  const palette = HUE_PALETTES[hue]
  const resolvedDuration = duration ?? elapsed

  const defaultLabel = isStreaming
    ? resolvedDuration !== undefined && resolvedDuration > 0
      ? `思考中 ${resolvedDuration.toFixed(1)}s`
      : '思考中…'
    : resolvedDuration !== undefined
      ? `已思考 ${resolvedDuration.toFixed(resolvedDuration % 1 === 0 ? 0 : 1)} 秒`
      : '推理过程'

  return (
    <BaseCollapsible.Trigger
      data-slot="ai-reasoning-trigger"
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-left outline-none',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          className={cn(
            'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
            isStreaming && 'animate-glaze-blink',
          )}
          style={{ backgroundColor: palette[100], color: palette[700] }}
        >
          <Brain size={14} weight="duotone" />
        </span>
        <span
          className={cn(
            'truncate text-sm font-semibold tabular-nums',
            isStreaming && 'animate-glaze-shimmer',
          )}
          style={isStreaming ? undefined : { color: palette[900] }}
        >
          {children ?? defaultLabel}
        </span>
      </div>
      <CaretDown
        size={14}
        weight="bold"
        className="shrink-0 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
        style={{ color: palette[700] }}
      />
    </BaseCollapsible.Trigger>
  )
}

/** Action buttons during streamed reasoning (e.g. "Answer now" to cut deep thinking short). */
export function AiReasoningAction({
  className,
  children = '立即回答',
  ...props
}: React.ComponentProps<'button'>) {
  const { isStreaming, hue } = React.useContext(AiReasoningContext)
  if (!isStreaming) return null
  const palette = HUE_PALETTES[hue]

  return (
    <button
      type="button"
      data-slot="ai-reasoning-action"
      className={cn(
        'mt-2 inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-medium outline-none hover:brightness-95 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        PRESS_CLASS,
        className,
      )}
      style={{ backgroundColor: palette[100], color: palette[900] }}
      {...props}
    >
      {children}
    </button>
  )
}

export function AiReasoningContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  const { isStreaming, hue } = React.useContext(AiReasoningContext)

  return (
    <BaseCollapsible.Panel
      data-slot="ai-reasoning-content"
      className={cn(PANEL_MOTION, 'mt-2.5', className)}
      {...props}
    >
      <div
        className={cn(
          'border-l-2 pl-3 text-xs leading-relaxed whitespace-pre-wrap',
          REASONING_TEXT[hue],
        )}
      >
        {children}
        {isStreaming && (
          <span
            aria-hidden="true"
            className="animate-glaze-caret ml-0.5 inline-block h-3.5 w-1.5 rounded-[1px] bg-current align-middle"
          />
        )}
      </div>
    </BaseCollapsible.Panel>
  )
}
```
