# Conversation (对话)

> AI 对话的消息列表和气泡。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/conversation
```

- **Registry JSON**: `/r/conversation.json`
- **Import Path**: `@/components/ui/conversation`
- **Exports**: `useConversation`, `Conversation`, `ConversationContent`, `ConversationEmptyState`, `ConversationScrollButton`, `Message`, `MessageAvatar`, `MessageContent`, `MessageActions`, `MessageAction`, `MessageQuickToolbar`, `MessageBranch`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
- **Registry Dependencies**: `@glaze/feature-icon`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## API Reference

### useConversation

Inherits standard Base UI / HTML element props.

### Conversation

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoScroll?` | `boolean` | `true` | 用户停在底部附近时，内容更新后自动滚到底 |

### ConversationContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### ConversationEmptyState

Extends: `Omit<React.ComponentProps<'div'>, 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `FeatureIconProps['icon']` | — | — |
| `title?` | `React.ReactNode` | `'开始新对话'` | — |
| `description?` | `React.ReactNode` | — | — |
| `hue?` | `Hue` | `'periwinkle'` | — |

### ConversationScrollButton

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceVisible?` | `boolean` | `false` | 不论滚动位置都显示 |

### Message

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `MessageRole` | — | 发送者；MessageAvatar、MessageContent 按它取默认样式 |

### MessageAvatar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | — | — |
| `label?` | `string` | — | 显示前两个字；也作为读屏名称 |
| `icon?` | `React.ReactNode` | — | — |

### MessageContent

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'flat' \| 'bubble' \| 'tinted'` | — | 默认用户消息为 bubble，其余为 flat |
| `hue?` | `Hue` | `'periwinkle'` | — |

### MessageActions

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alwaysVisible?` | `boolean` | `true` | 关掉后只在悬停消息时显示 |

### MessageAction

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | 悬停提示和读屏名称 |
| `active?` | `boolean` | `false` | — |

### MessageQuickToolbar

Extends: `MessageActionsProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `textToCopy?` | `string` | — | 传了才显示复制按钮 |
| `onRegenerate?` | `() => void` | — | — |
| `onFeedback?` | `(value: 'up' \| 'down' \| null) => void` | — | — |

### MessageBranch

Extends: `Omit<React.ComponentProps<'div'>, 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `current` | `number` | — | 当前版本，从 1 开始 |
| `total` | `number` | — | — |
| `onChange` | `(nextIndex: number) => void` | — | — |

### Supporting Types

#### `ConversationContextValue`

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
  Check,
  Copy,
  Robot,
  ThumbsDown,
  ThumbsUp,
  User,
} from '@phosphor-icons/react'
import { Sparkles } from 'kubai-icons-react/duotone'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'

export interface ConversationProps extends React.ComponentProps<'div'> {
  /** 用户停在底部附近时，内容更新后自动滚到底 */
  autoScroll?: boolean
}

interface ConversationContextValue {
  scrollRef: React.RefObject<HTMLDivElement | null>
  isAtBottom: boolean
  scrollToBottom: (behavior?: ScrollBehavior) => void
}

const ConversationContext = React.createContext<ConversationContextValue | null>(null)

export function useConversation() {
  return React.useContext(ConversationContext)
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

export function Conversation({
  autoScroll = true,
  className,
  children,
  ...props
}: ConversationProps) {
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
    <ConversationContext.Provider value={value}>
      <div
        data-slot="conversation"
        data-at-bottom={isAtBottom ? '' : undefined}
        className={cn('relative flex min-h-0 flex-1 flex-col overflow-hidden', className)}
        {...props}
      >
        <div
          ref={scrollRef}
          role="log"
          data-slot="conversation-viewport"
          onScroll={checkBottom}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto scroll-smooth"
        >
          {children}
        </div>
      </div>
    </ConversationContext.Provider>
  )
}

export function ConversationContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="conversation-content"
      className={cn('mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-5 sm:px-6', className)}
      {...props}
    />
  )
}

export interface ConversationEmptyStateProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  icon?: FeatureIconProps['icon']
  title?: React.ReactNode
  description?: React.ReactNode
  hue?: Hue
}

export function ConversationEmptyState({
  icon,
  title = '开始新对话',
  description,
  hue = 'periwinkle',
  className,
  children,
  ...props
}: ConversationEmptyStateProps) {
  return (
    <div
      data-slot="conversation-empty-state"
      className={cn(
        'flex flex-1 flex-col items-center justify-center gap-3 px-6 py-12 text-center',
        className,
      )}
      {...props}
    >
      <FeatureIcon icon={icon ?? Sparkles} hue={hue} surface="tinted" size="lg" />
      <div className="flex max-w-md flex-col gap-1">
        <h3 className="m-0 font-glaze-display text-[22px] font-semibold text-glaze-sky-900">
          {title}
        </h3>
        {description && (
          <p className="m-0 text-[14px] leading-relaxed text-glaze-n600">{description}</p>
        )}
      </div>
      {children && <div className="mt-2">{children}</div>}
    </div>
  )
}

export interface ConversationScrollButtonProps extends React.ComponentProps<'button'> {
  /** 不论滚动位置都显示 */
  forceVisible?: boolean
}

export function ConversationScrollButton({
  forceVisible = false,
  className,
  onClick,
  children,
  ...props
}: ConversationScrollButtonProps) {
  const ctx = useConversation()
  const visible = forceVisible || (ctx ? !ctx.isAtBottom : false)
  if (!visible) return null

  return (
    <button
      data-slot="conversation-scroll-button"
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

export type MessageRole = 'user' | 'assistant' | 'system'

const MessageContext = React.createContext<MessageRole>('assistant')

export interface MessageProps extends React.ComponentProps<'div'> {
  /** 发送者；MessageAvatar、MessageContent 按它取默认样式 */
  from: MessageRole
}

export function Message({ from, className, ...props }: MessageProps) {
  return (
    <MessageContext.Provider value={from}>
      <div
        data-slot="message"
        data-role={from}
        className={cn(
          'group/message flex w-full gap-3',
          from === 'user' && 'flex-row-reverse',
          from === 'system' && 'justify-center',
          className,
        )}
        {...props}
      />
    </MessageContext.Provider>
  )
}

export interface MessageAvatarProps extends React.ComponentProps<'div'> {
  hue?: Hue
  /** 显示前两个字；也作为读屏名称 */
  label?: string
  icon?: React.ReactNode
}

export function MessageAvatar({ hue, label, icon, className, ...props }: MessageAvatarProps) {
  const from = React.useContext(MessageContext)
  const isUser = from === 'user'

  return (
    <div
      data-slot="message-avatar"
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

export interface MessageContentProps extends React.ComponentProps<'div'> {
  /** 默认用户消息为 bubble，其余为 flat */
  variant?: 'flat' | 'bubble' | 'tinted'
  hue?: Hue
}

export function MessageContent({
  variant,
  hue = 'periwinkle',
  className,
  ...props
}: MessageContentProps) {
  const from = React.useContext(MessageContext)
  const resolvedVariant = variant ?? (from === 'user' ? 'bubble' : 'flat')

  return (
    <div
      data-slot="message-content"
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

export interface MessageActionsProps extends React.ComponentProps<'div'> {
  /** 关掉后只在悬停消息时显示 */
  alwaysVisible?: boolean
}

export function MessageActions({
  alwaysVisible = true,
  className,
  ...props
}: MessageActionsProps) {
  return (
    <div
      data-slot="message-actions"
      className={cn(
        'flex flex-wrap items-center gap-1 pt-0.5 transition-opacity duration-150',
        !alwaysVisible && 'opacity-0 group-hover/message:opacity-100 focus-within:opacity-100',
        className,
      )}
      {...props}
    />
  )
}

export interface MessageActionProps extends React.ComponentProps<'button'> {
  /** 悬停提示和读屏名称 */
  label: string
  active?: boolean
}

export function MessageAction({
  label,
  active = false,
  className,
  ...props
}: MessageActionProps) {
  return (
    <button
      data-slot="message-action"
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

export interface MessageQuickToolbarProps extends MessageActionsProps {
  /** 传了才显示复制按钮 */
  textToCopy?: string
  onRegenerate?: () => void
  onFeedback?: (value: 'up' | 'down' | null) => void
}

/** 复制、重试、点赞点踩的常用组合；要换按钮就用 MessageActions + MessageAction。 */
export function MessageQuickToolbar({
  textToCopy,
  onRegenerate,
  onFeedback,
  children,
  ...props
}: MessageQuickToolbarProps) {
  const [copied, setCopied] = React.useState(false)
  const [feedback, setFeedback] = React.useState<'up' | 'down' | null>(null)

  const handleCopy = () => {
    if (textToCopy) {
      navigator.clipboard?.writeText(textToCopy).catch(() => {})
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const toggleFeedback = (next: 'up' | 'down') => {
    const value = feedback === next ? null : next
    setFeedback(value)
    onFeedback?.(value)
  }

  return (
    <MessageActions {...props}>
      {textToCopy !== undefined && (
        <MessageAction label={copied ? '已复制' : '复制回复'} active={copied} onClick={handleCopy}>
          {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
          <span>{copied ? '已复制' : '复制'}</span>
        </MessageAction>
      )}
      {onRegenerate && (
        <MessageAction label="重新生成" onClick={onRegenerate}>
          <ArrowsClockwise size={14} />
          <span>重试</span>
        </MessageAction>
      )}
      <MessageAction
        label="有帮助"
        active={feedback === 'up'}
        onClick={() => toggleFeedback('up')}
      >
        <ThumbsUp size={14} weight={feedback === 'up' ? 'fill' : 'regular'} />
      </MessageAction>
      <MessageAction
        label="没帮助"
        active={feedback === 'down'}
        onClick={() => toggleFeedback('down')}
      >
        <ThumbsDown size={14} weight={feedback === 'down' ? 'fill' : 'regular'} />
      </MessageAction>
      {children}
    </MessageActions>
  )
}

export interface MessageBranchProps extends Omit<React.ComponentProps<'div'>, 'onChange'> {
  /** 当前版本，从 1 开始 */
  current: number
  total: number
  onChange: (nextIndex: number) => void
}

export function MessageBranch({ current, total, onChange, className, ...props }: MessageBranchProps) {
  if (total <= 1) return null
  return (
    <div
      data-slot="message-branch"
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
```
