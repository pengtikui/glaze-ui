# AiConversation (AI 对话)

> AI 对话的消息列表、气泡、引用与排队续问。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-conversation
```

- **Registry JSON**: `/r/ai-conversation.json`
- **Import Path**: `@/components/ui/ai-conversation`
- **Exports**: `useAiConversation`, `AiConversation`, `AiConversationContent`, `AiConversationDivider`, `AiConversationScrollButton`, `AiMessage`, `AiMessageAvatar`, `AiMessageContent`, `AiMessageQuote`, `AiMessageActions`, `AiMessageAction`, `AiMessageQuickToolbar`, `AiMessageBranch`, `AiQueuedMessages`, `AiQueuedMessage`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/copy-button`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- AI 问答或 Agent 工作台的主消息流，内置自动贴底滚动、回到底部按钮与分支切换

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiTraceWaterfall (AI 执行瀑布流)](/llms/components/ai-trace-waterfall.md) | 排查多 Agent / 工具调用的毫秒级耗时瀑布流 |

## API Reference

### useAiConversation

Inherits standard Base UI / HTML element props.

### AiConversation

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoScroll?` | `boolean` | `true` | 用户停在底部附近时，内容更新后自动滚到底 |

### AiConversationContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiConversationDivider

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiConversationScrollButton

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceVisible?` | `boolean` | `false` | 不论滚动位置都显示 |

### AiMessage

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `AiMessageRole` | — | 发送者；AiMessageAvatar、AiMessageContent 按它取默认样式 |

### AiMessageAvatar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | — | — |
| `label?` | `string` | — | 显示前两个字；也作为读屏名称 |
| `icon?` | `React.ReactNode` | — | — |

### AiMessageContent

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'flat' \| 'bubble' \| 'tinted'` | — | 默认用户消息为 bubble，其余为 flat |
| `hue?` | `Hue` | `'periwinkle'` | — |

### AiMessageQuote

Extends: `React.ComponentProps<'blockquote'>`

Inherits standard Base UI / HTML element props.

### AiMessageActions

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alwaysVisible?` | `boolean` | `true` | 关掉后只在悬停消息时显示 |

### AiMessageAction

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | 悬停提示和读屏名称 |
| `active?` | `boolean` | `false` | — |

### AiMessageQuickToolbar

Extends: `AiMessageActionsProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `textToCopy?` | `string` | — | 传了才显示复制按钮 |
| `onRegenerate?` | `() => void` | — | — |
| `onFeedback?` | `(value: 'up' \| 'down' \| null) => void` | — | — |

### AiMessageBranch

Extends: `Omit<React.ComponentProps<'div'>, 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `current` | `number` | — | 当前版本，从 1 开始 |
| `total` | `number` | — | — |
| `onChange` | `(nextIndex: number) => void` | — | — |

### AiQueuedMessages

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiQueuedMessage

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onRemove?` | `() => void` | — | — |

### Supporting Types

#### `AiConversationContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `scrollRef` | `React.RefObject<HTMLDivElement \| null>` | Yes |
| `isAtBottom` | `boolean` | Yes |
| `scrollToBottom` | `(behavior?: ScrollBehavior) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-at-bottom` | 对话流滚动区当前处于底部 |
| `data-role` | 消息发送者角色（user | assistant | system） |
| `data-variant` | 消息内容样式（flat | bubble | tinted） |
| `data-active` | 消息快捷操作按钮处于激活态 |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import {
  ArrowDown,
  ArrowsClockwise,
  CaretLeft,
  CaretRight,
  Quotes,
  Robot,
  ThumbsDown,
  ThumbsUp,
  User,
  X,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { CopyButton } from '@/components/ui/copy-button'
import type { Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiConversationProps extends React.ComponentProps<'div'> {
  /** 用户停在底部附近时，内容更新后自动滚到底 */
  autoScroll?: boolean
}

interface AiConversationContextValue {
  scrollRef: React.RefObject<HTMLDivElement | null>
  isAtBottom: boolean
  scrollToBottom: (behavior?: ScrollBehavior) => void
}

const AiConversationContext = React.createContext<AiConversationContextValue | null>(null)

export function useAiConversation() {
  return React.useContext(AiConversationContext)
}

const AVATAR_HUE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

const TINTED_HUE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-50 text-glaze-sky-900',
  mint: 'bg-glaze-mint-50 text-glaze-mint-900',
  peach: 'bg-glaze-peach-50 text-glaze-peach-900',
  lilac: 'bg-glaze-lilac-50 text-glaze-lilac-900',
  rose: 'bg-glaze-rose-50 text-glaze-rose-900',
  lemon: 'bg-glaze-lemon-50 text-glaze-lemon-900',
  aqua: 'bg-glaze-aqua-50 text-glaze-aqua-900',
  periwinkle: 'bg-glaze-periwinkle-50 text-glaze-periwinkle-900',
  coral: 'bg-glaze-coral-50 text-glaze-coral-900',
}

export function AiConversation({
  autoScroll = true,
  className,
  children,
  ...props
}: AiConversationProps) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [isAtBottom, setIsAtBottom] = React.useState(true)

  const checkBottom = React.useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const threshold = 48
    setIsAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight <= threshold)
  }, [])

  const scrollToBottom = React.useCallback((behavior: ScrollBehavior = 'smooth') => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior })
    setIsAtBottom(true)
  }, [])

  React.useEffect(() => {
    if (!autoScroll || !isAtBottom) return
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [children, autoScroll, isAtBottom])

  const value = React.useMemo(
    () => ({ scrollRef, isAtBottom, scrollToBottom }),
    [isAtBottom, scrollToBottom],
  )

  return (
    <AiConversationContext.Provider value={value}>
      <div
        data-slot="ai-conversation"
        data-at-bottom={isAtBottom ? '' : undefined}
        className={cn('relative flex min-h-0 flex-1 flex-col overflow-hidden', className)}
        {...props}
      >
        <div
          ref={scrollRef}
          role="log"
          data-slot="ai-conversation-viewport"
          onScroll={checkBottom}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto scroll-smooth"
        >
          {children}
        </div>
      </div>
    </AiConversationContext.Provider>
  )
}

export function AiConversationContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-conversation-content"
      className={cn('mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-5 sm:px-6', className)}
      {...props}
    />
  )
}

/** 对话流内的上下文压缩或阶段分隔线。 */
export function AiConversationDivider({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-conversation-divider"
      className={cn('flex w-full items-center gap-3 py-1', className)}
      {...props}
    >
      <span className="h-px flex-1 bg-glaze-n100" />
      <span className="inline-flex items-center gap-1.5 rounded-full bg-glaze-n25 px-3 py-1 text-[12px] font-semibold text-glaze-n600">
        {children}
      </span>
      <span className="h-px flex-1 bg-glaze-n100" />
    </div>
  )
}

export interface AiConversationScrollButtonProps extends React.ComponentProps<'button'> {
  /** 不论滚动位置都显示 */
  forceVisible?: boolean
}

export function AiConversationScrollButton({
  forceVisible = false,
  className,
  onClick,
  children,
  ...props
}: AiConversationScrollButtonProps) {
  const ctx = useAiConversation()
  const visible = forceVisible || (ctx ? !ctx.isAtBottom : false)
  if (!visible) return null

  return (
    <button
      data-slot="ai-conversation-scroll-button"
      type="button"
      aria-label="回到底部"
      onClick={(e) => {
        ctx?.scrollToBottom('smooth')
        onClick?.(e)
      }}
      className={cn(
        'absolute bottom-4 left-1/2 z-20 inline-flex h-9 -translate-x-1/2 cursor-pointer items-center gap-1.5 rounded-full border border-glaze-n100 bg-glaze-n0 px-3.5 text-[12px] font-semibold text-glaze-n900 shadow-glaze-overlay outline-none hover:bg-glaze-n25',
        PRESS_CLASS,
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <ArrowDown size={14} weight="bold" />
          <span>回到底部</span>
        </>
      )}
    </button>
  )
}

export type AiMessageRole = 'user' | 'assistant' | 'system'

const AiMessageContext = React.createContext<AiMessageRole>('assistant')

export interface AiMessageProps extends React.ComponentProps<'div'> {
  /** 发送者；AiMessageAvatar、AiMessageContent 按它取默认样式 */
  from: AiMessageRole
}

export function AiMessage({ from, className, ...props }: AiMessageProps) {
  return (
    <AiMessageContext.Provider value={from}>
      <div
        data-slot="ai-message"
        data-role={from}
        className={cn(
          'group/message flex w-full gap-3',
          from === 'user' && 'flex-row-reverse',
          from === 'system' && 'justify-center',
          className,
        )}
        {...props}
      />
    </AiMessageContext.Provider>
  )
}

export interface AiMessageAvatarProps extends React.ComponentProps<'div'> {
  hue?: Hue
  /** 显示前两个字；也作为读屏名称 */
  label?: string
  icon?: React.ReactNode
}

export function AiMessageAvatar({ hue, label, icon, className, ...props }: AiMessageAvatarProps) {
  const from = React.useContext(AiMessageContext)
  const isUser = from === 'user'

  return (
    <div
      data-slot="ai-message-avatar"
      aria-label={label ?? (isUser ? '用户' : 'AI 助手')}
      className={cn(
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold select-none',
        isUser && !hue ? 'bg-glaze-sky-900 text-glaze-on-inverse' : AVATAR_HUE[hue ?? 'periwinkle'],
        className,
      )}
      {...props}
    >
      {icon ??
        (label ? (
          <span>{label.slice(0, 2)}</span>
        ) : isUser ? (
          <User size={15} weight="bold" />
        ) : (
          <Robot size={16} weight="duotone" />
        ))}
    </div>
  )
}

export interface AiMessageContentProps extends React.ComponentProps<'div'> {
  /** 默认用户消息为 bubble，其余为 flat */
  variant?: 'flat' | 'bubble' | 'tinted'
  hue?: Hue
}

export function AiMessageContent({
  variant,
  hue = 'periwinkle',
  className,
  ...props
}: AiMessageContentProps) {
  const from = React.useContext(AiMessageContext)
  const resolvedVariant = variant ?? (from === 'user' ? 'bubble' : 'flat')

  return (
    <div
      data-slot="ai-message-content"
      data-variant={resolvedVariant}
      className={cn(
        'flex min-w-0 flex-col gap-2.5 text-[14px] leading-relaxed',
        from === 'user' ? 'max-w-[82%] items-end' : 'max-w-full flex-1 items-start',
        resolvedVariant === 'bubble' &&
          'glaze-on-dark rounded-inner bg-glaze-ink px-4 py-3 text-glaze-n0',
        resolvedVariant === 'tinted' && cn('rounded-inner px-4 py-3', TINTED_HUE[hue]),
        resolvedVariant === 'flat' && 'text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

/** 划词引用回复时附带在消息顶部的原文摘录。 */
export function AiMessageQuote({ className, children, ...props }: React.ComponentProps<'blockquote'>) {
  const from = React.useContext(AiMessageContext)
  return (
    <blockquote
      data-slot="ai-message-quote"
      className={cn(
        'm-0 flex items-start gap-2 rounded-control px-3 py-1.5 text-[12px] leading-relaxed',
        from === 'user'
          ? 'bg-glaze-n0/12 text-glaze-n0/85'
          : 'bg-glaze-n50 text-glaze-n700',
        className,
      )}
      {...props}
    >
      <Quotes size={13} weight="fill" className="mt-0.5 shrink-0 opacity-65" />
      <span className="line-clamp-2 min-w-0">{children}</span>
    </blockquote>
  )
}

export interface AiMessageActionsProps extends React.ComponentProps<'div'> {
  /** 关掉后只在悬停消息时显示 */
  alwaysVisible?: boolean
}

export function AiMessageActions({
  alwaysVisible = true,
  className,
  ...props
}: AiMessageActionsProps) {
  return (
    <div
      data-slot="ai-message-actions"
      className={cn(
        'flex flex-wrap items-center gap-1 pt-0.5 transition-opacity duration-150',
        !alwaysVisible && 'opacity-0 group-hover/message:opacity-100 focus-within:opacity-100',
        className,
      )}
      {...props}
    />
  )
}

export interface AiMessageActionProps extends React.ComponentProps<'button'> {
  /** 悬停提示和读屏名称 */
  label: string
  active?: boolean
}

export function AiMessageAction({
  label,
  active = false,
  className,
  ...props
}: AiMessageActionProps) {
  return (
    <button
      data-slot="ai-message-action"
      type="button"
      title={label}
      aria-label={label}
      data-active={active ? '' : undefined}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-[12px] font-medium outline-none',
        PRESS_CLASS,
        active
          ? 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900'
          : 'bg-transparent text-glaze-n600 hover:bg-glaze-n50 hover:text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export interface AiMessageQuickToolbarProps extends AiMessageActionsProps {
  /** 传了才显示复制按钮 */
  textToCopy?: string
  onRegenerate?: () => void
  onFeedback?: (value: 'up' | 'down' | null) => void
}

/** 复制、重试、点赞点踩的常用组合；要换按钮就用 AiMessageActions + AiMessageAction。 */
export function AiMessageQuickToolbar({
  textToCopy,
  onRegenerate,
  onFeedback,
  children,
  ...props
}: AiMessageQuickToolbarProps) {
  const [feedback, setFeedback] = React.useState<'up' | 'down' | null>(null)

  const toggleFeedback = (next: 'up' | 'down') => {
    const value = feedback === next ? null : next
    setFeedback(value)
    onFeedback?.(value)
  }

  return (
    <AiMessageActions {...props}>
      {textToCopy !== undefined && (
        <CopyButton
          value={textToCopy}
          variant="ghost"
          size="sm"
          className="h-7 gap-1 px-2 text-[12px] font-medium text-glaze-n600 data-copied:bg-glaze-periwinkle-100 data-copied:text-glaze-periwinkle-900"
        />
      )}
      {onRegenerate && (
        <AiMessageAction label="重新生成" onClick={onRegenerate}>
          <ArrowsClockwise size={14} />
          <span>重试</span>
        </AiMessageAction>
      )}
      <AiMessageAction
        label="有帮助"
        active={feedback === 'up'}
        onClick={() => toggleFeedback('up')}
      >
        <ThumbsUp size={14} weight={feedback === 'up' ? 'fill' : 'regular'} />
      </AiMessageAction>
      <AiMessageAction
        label="没帮助"
        active={feedback === 'down'}
        onClick={() => toggleFeedback('down')}
      >
        <ThumbsDown size={14} weight={feedback === 'down' ? 'fill' : 'regular'} />
      </AiMessageAction>
      {children}
    </AiMessageActions>
  )
}

export interface AiMessageBranchProps extends Omit<React.ComponentProps<'div'>, 'onChange'> {
  /** 当前版本，从 1 开始 */
  current: number
  total: number
  onChange: (nextIndex: number) => void
}

export function AiMessageBranch({
  current,
  total,
  onChange,
  className,
  ...props
}: AiMessageBranchProps) {
  if (total <= 1) return null
  return (
    <div
      data-slot="ai-message-branch"
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full bg-glaze-n25 px-1 py-0.5 text-[12px] font-semibold text-glaze-n700',
        className,
      )}
      {...props}
    >
      <button
        type="button"
        disabled={current <= 1}
        onClick={() => onChange(Math.max(1, current - 1))}
        aria-label="上一版本"
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-raised disabled:pointer-events-none disabled:opacity-40"
      >
        <CaretLeft size={14} weight="bold" />
      </button>
      <span className="px-1 font-glaze-mono tabular-nums">
        {current} / {total}
      </span>
      <button
        type="button"
        disabled={current >= total}
        onClick={() => onChange(Math.min(total, current + 1))}
        aria-label="下一版本"
        className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-raised disabled:pointer-events-none disabled:opacity-40"
      >
        <CaretRight size={14} weight="bold" />
      </button>
    </div>
  )
}

/** 流式回答期间待发送的后续提问队列容器。 */
export function AiQueuedMessages({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-queued-messages"
      className={cn('flex w-full flex-col gap-1.5 empty:hidden', className)}
      {...props}
    />
  )
}

export interface AiQueuedMessageProps extends React.ComponentProps<'div'> {
  onRemove?: () => void
}

export function AiQueuedMessage({
  onRemove,
  className,
  children,
  ...props
}: AiQueuedMessageProps) {
  return (
    <div
      data-slot="ai-queued-message"
      className={cn(
        'flex items-center justify-between gap-2 rounded-control bg-glaze-periwinkle-50 px-3 py-1.5 text-[12px] font-medium text-glaze-periwinkle-900',
        className,
      )}
      {...props}
    >
      <span className="min-w-0 truncate">{children}</span>
      {onRemove && (
        <button
          type="button"
          aria-label="移除排队消息"
          onClick={onRemove}
          className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-periwinkle-700 hover:bg-glaze-periwinkle-100"
        >
          <X size={12} weight="bold" />
        </button>
      )}
    </div>
  )
}
```
