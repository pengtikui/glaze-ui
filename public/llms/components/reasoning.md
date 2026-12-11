# Reasoning (推理过程)

> 可折叠的 AI 思考过程。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/reasoning
```

- **Registry JSON**: `/r/reasoning.json`
- **Import Path**: `@/components/ui/reasoning`
- **Exports**: `Reasoning`, `ReasoningTrigger`, `ReasoningContent`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## API Reference

### Reasoning

Extends: `Omit<React.ComponentProps<typeof BaseCollapsible.Root>, 'onOpenChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isStreaming?` | `boolean` | `false` | 模型正在输出思考内容 |
| `duration?` | `number` | — | 思考用时（秒） |
| `onOpenChange?` | `(open: boolean) => void` | — | — |
| `autoCollapse?` | `boolean` | `false` | 开始输出时展开，结束后收起 |
| `hue?` | `Hue` | `'lilac'` | — |

### ReasoningTrigger

Extends: `React.ComponentProps<typeof BaseCollapsible.Trigger>`

Inherits standard Base UI / HTML element props.

### ReasoningContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `ReasoningContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `isStreaming` | `boolean` | Yes |
| `duration` | `number` | No |
| `hue` | `Hue` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-streaming` | 推理内容正在流式输出 |
| `data-panel-open` | 推理明细面板已展开 |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { Brain, CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface ReasoningProps
  extends Omit<React.ComponentProps<typeof BaseCollapsible.Root>, 'onOpenChange'> {
  /** 模型正在输出思考内容 */
  isStreaming?: boolean
  /** 思考用时（秒） */
  duration?: number
  onOpenChange?: (open: boolean) => void
  /** 开始输出时展开，结束后收起 */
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
  coral: 'border-glaze-coral-300 text-glaze-coral-700',
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

interface ReasoningContextValue {
  isStreaming: boolean
  duration?: number
  hue: Hue
}

const ReasoningContext = React.createContext<ReasoningContextValue>({
  isStreaming: false,
  hue: 'lilac',
})

export function Reasoning({
  isStreaming = false,
  duration,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  autoCollapse = false,
  hue = 'lilac',
  className,
  ...props
}: ReasoningProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen || isStreaming)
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

  const value = React.useMemo(() => ({ isStreaming, duration, hue }), [isStreaming, duration, hue])

  return (
    <ReasoningContext.Provider value={value}>
      <BaseCollapsible.Root
        data-slot="reasoning"
        data-streaming={isStreaming ? '' : undefined}
        open={open}
        onOpenChange={(next) => handleOpenChange(next)}
        className={cn('w-full rounded-inner px-3.5 py-2.5', REASONING_SURFACE[hue], className)}
        {...props}
      />
    </ReasoningContext.Provider>
  )
}

/** 默认显示「思考中…」或用时；传 children 换成自己的文字。 */
export function ReasoningTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Trigger>) {
  const { isStreaming, duration, hue } = React.useContext(ReasoningContext)
  const palette = HUE_PALETTES[hue]

  const defaultLabel = isStreaming
    ? '思考中…'
    : duration !== undefined
      ? `已思考 ${duration.toFixed(duration % 1 === 0 ? 0 : 1)} 秒`
      : '推理过程'

  return (
    <BaseCollapsible.Trigger
      data-slot="reasoning-trigger"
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
          className={cn('truncate text-[13px] font-bold', isStreaming && 'animate-glaze-shimmer')}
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

export function ReasoningContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  const { isStreaming, hue } = React.useContext(ReasoningContext)
  const palette = HUE_PALETTES[hue]

  return (
    <BaseCollapsible.Panel
      data-slot="reasoning-content"
      className={cn(
        PANEL_MOTION,
        'mt-2.5 border-l-2 pl-3 text-[12.5px] leading-relaxed whitespace-pre-line',
        REASONING_TEXT[hue],
        className,
      )}
      {...props}
    >
      {children}
      {isStreaming && (
        <span
          aria-hidden="true"
          className="animate-glaze-caret ml-1 inline-block h-3.5 w-1.5 rounded-full align-middle"
          style={{ backgroundColor: palette[500] }}
        />
      )}
    </BaseCollapsible.Panel>
  )
}
```
