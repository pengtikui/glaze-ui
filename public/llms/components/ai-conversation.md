# AiConversation

> Chat message list, bubbles, citations, and queued follow-up prompts.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-conversation
```

- **Registry JSON**: `/r/ai-conversation.json`
- **Import Path**: `@/components/ui/ai-conversation`
- **Exports**: `useAiConversation`, `AiConversation`, `AiConversationContent`, `AiConversationDivider`, `AiConversationScrollButton`, `AiMessage`, `AiMessageAvatar`, `AiMessageContent`, `AiMessageQuote`, `AiMessageActions`, `AiMessageAction`, `AiMessageQuickToolbar`, `AiMessageBranch`, `AiMessageBranchPrevious`, `AiMessageBranchLabel`, `AiMessageBranchNext`, `AiQueuedMessages`, `AiQueuedMessage`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/copy-button`, `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Primary message stream for AI chat or agent workspaces with auto-stick scrolling, scroll-to-bottom button, and branch switching

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiTraceWaterfall](/llms/components/ai-trace-waterfall.md) | Inspecting millisecond latency across multi-agent and tool-call spans |

## API Reference

### useAiConversation

Inherits standard Base UI / HTML element props.

### AiConversation

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoScroll?` | `boolean` | `true` | Scrolls to the bottom when content updates while the user is near the bottom |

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
| `forceVisible?` | `boolean` | `false` | Shown regardless of scroll position |

### AiMessage

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `AiMessageRole` | — | Sender; AiMessageAvatar and AiMessageContent pick their default styles from it |

### AiMessageAvatar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | — | — |
| `label?` | `string` | — | Shows the first two characters; also used as the accessible name |
| `icon?` | `React.ReactNode` | — | — |

### AiMessageContent

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'flat' \| 'bubble' \| 'tinted'` | — | bubble for user messages by default, flat for the rest |
| `hue?` | `Hue` | `'accent'` | — |

### AiMessageQuote

Extends: `React.ComponentProps<'blockquote'>`

Inherits standard Base UI / HTML element props.

### AiMessageActions

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `alwaysVisible?` | `boolean` | `true` | When off, shown only while hovering the message |

### AiMessageAction

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Tooltip and accessible name |
| `active?` | `boolean` | `false` | — |

### AiMessageQuickToolbar

Extends: `AiMessageActionsProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `textToCopy?` | `string` | — | Copy button is shown only when passed |
| `onRegenerate?` | `() => void` | — | — |
| `onFeedback?` | `(value: 'up' \| 'down' \| null) => void` | — | — |

### AiMessageBranch

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current version, starting from 1 (controlled) |
| `defaultValue?` | `number` | `1` | Initial version (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: AiMessageBranchChangeEventDetails) => void` | — | Called when another version is shown |
| `count` | `number` | — | Number of versions; nothing is shown for a single one |

### AiMessageBranchPrevious

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### AiMessageBranchLabel

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### AiMessageBranchNext

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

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

#### `AiMessageBranchContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `count` | `number` | Yes |
| `go` | `(value: number, event: React.SyntheticEvent) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-at-bottom` | Present when the conversation scroll view is at the bottom |
| `data-role` | Message sender role (user | assistant | system) |
| `data-variant` | Message surface style (flat | bubble | tinted) |
| `data-active` | Present when a quick message action button is active |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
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
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export interface AiConversationProps extends React.ComponentProps<'div'> {
  /** Scrolls to the bottom when content updates while the user is near the bottom */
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
  accent: 'bg-glaze-accent-100 text-glaze-accent-700',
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
  accent: 'bg-glaze-accent-50 text-glaze-accent-900',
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

/** Context compaction or phase divider within the conversation. */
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
      <span className="inline-flex items-center gap-1.5 rounded-full bg-glaze-n25 px-3 py-1 text-xs font-medium text-glaze-n600">
        {children}
      </span>
      <span className="h-px flex-1 bg-glaze-n100" />
    </div>
  )
}

export interface AiConversationScrollButtonProps extends React.ComponentProps<'button'> {
  /** Shown regardless of scroll position */
  forceVisible?: boolean
}

export function AiConversationScrollButton({
  forceVisible = false,
  className,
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
      className={cn(
        'absolute bottom-4 left-1/2 z-20 inline-flex h-9 -translate-x-1/2 cursor-pointer items-center gap-1.5 rounded-full border border-glaze-n100 bg-glaze-n0 px-3.5 text-xs font-medium text-glaze-n900 shadow-glaze-overlay outline-none hover:bg-glaze-n25',
        PRESS_CLASS,
        className,
      )}
      {...mergeProps<'button'>({ onClick: () => ctx?.scrollToBottom('smooth') }, props)}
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
  /** Sender; AiMessageAvatar and AiMessageContent pick their default styles from it */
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
  /** Shows the first two characters; also used as the accessible name */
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
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium select-none',
        isUser && !hue ? 'bg-glaze-sky-900 text-glaze-on-inverse' : AVATAR_HUE[hue ?? 'accent'],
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
  /** bubble for user messages by default, flat for the rest */
  variant?: 'flat' | 'bubble' | 'tinted'
  hue?: Hue
}

export function AiMessageContent({
  variant,
  hue = 'accent',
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
        'flex min-w-0 flex-col gap-2.5 text-sm leading-relaxed',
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

/** Quoted excerpt shown at the top of the message when replying to a text selection. */
export function AiMessageQuote({ className, children, ...props }: React.ComponentProps<'blockquote'>) {
  const from = React.useContext(AiMessageContext)
  return (
    <blockquote
      data-slot="ai-message-quote"
      className={cn(
        'm-0 flex items-start gap-2 rounded-control px-3 py-1.5 text-xs leading-relaxed',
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
  /** When off, shown only while hovering the message */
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
  /** Tooltip and accessible name */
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
        'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 text-xs font-medium outline-none',
        PRESS_CLASS,
        active
          ? 'bg-glaze-accent-100 text-glaze-accent-900'
          : 'bg-transparent text-glaze-n600 hover:bg-glaze-n50 hover:text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export interface AiMessageQuickToolbarProps extends AiMessageActionsProps {
  /** Copy button is shown only when passed */
  textToCopy?: string
  onRegenerate?: () => void
  onFeedback?: (value: 'up' | 'down' | null) => void
}

/** Common set of copy, retry, thumbs up and thumbs down; to change buttons use AiMessageActions + AiMessageAction. */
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
          className="h-7 gap-1 px-2 [--glaze-hit-size:32px] text-xs font-medium text-glaze-n600 data-copied:bg-glaze-accent-100 data-copied:text-glaze-accent-900"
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

export type AiMessageBranchChangeEventDetails = ChangeEventDetails<'trigger-press'>

export interface AiMessageBranchProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Current version, starting from 1 (controlled) */
  value?: number
  /** Initial version (uncontrolled) */
  defaultValue?: number
  /** Called when another version is shown */
  onValueChange?: (value: number, eventDetails: AiMessageBranchChangeEventDetails) => void
  /** Number of versions; nothing is shown for a single one */
  count: number
}

interface AiMessageBranchContextValue {
  value: number
  count: number
  go: (value: number, event: React.SyntheticEvent) => void
}

const AiMessageBranchContext = React.createContext<AiMessageBranchContextValue>({
  value: 1,
  count: 1,
  go: () => {},
})

/** Goes through the versions of an answer. Shows both buttons and the position when children is omitted. */
export function AiMessageBranch({
  value: controlledValue,
  defaultValue = 1,
  onValueChange,
  count,
  className,
  children,
  ...props
}: AiMessageBranchProps) {
  const [value, setValue] = useControllableState(controlledValue, defaultValue, onValueChange)
  const context = React.useMemo<AiMessageBranchContextValue>(
    () => ({
      value,
      count,
      go: (next, event) => setValue(next, createChangeEventDetails('trigger-press', event)),
    }),
    [value, count, setValue],
  )
  if (count <= 1) return null

  return (
    <AiMessageBranchContext.Provider value={context}>
      <div
        data-slot="ai-message-branch"
        className={cn(
          'inline-flex items-center gap-0.5 rounded-full bg-glaze-n25 px-1 py-0.5 text-xs font-medium text-glaze-n700',
          className,
        )}
        {...props}
      >
        {children ?? (
          <>
            <AiMessageBranchPrevious />
            <AiMessageBranchLabel />
            <AiMessageBranchNext />
          </>
        )}
      </div>
    </AiMessageBranchContext.Provider>
  )
}

const BRANCH_BUTTON =
  'glaze-focus glaze-hit-area [--glaze-hit-size:32px] inline-flex size-5 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-raised disabled:pointer-events-none disabled:opacity-40'

export function AiMessageBranchPrevious({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { value, go } = React.useContext(AiMessageBranchContext)
  return (
    <button
      type="button"
      data-slot="ai-message-branch-previous"
      aria-label="上一版本"
      disabled={value <= 1}
      className={cn(BRANCH_BUTTON, className)}
      {...mergeProps<'button'>({ onClick: (event) => go(value - 1, event) }, props)}
    >
      {children ?? <CaretLeft size={14} weight="bold" />}
    </button>
  )
}

/** Position, such as `2 / 3`. */
export function AiMessageBranchLabel({ className, children, ...props }: React.ComponentProps<'span'>) {
  const { value, count } = React.useContext(AiMessageBranchContext)
  return (
    <span data-slot="ai-message-branch-label" className={cn('px-1', className)} {...props}>
      {children ?? `${value} / ${count}`}
    </span>
  )
}

export function AiMessageBranchNext({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { value, count, go } = React.useContext(AiMessageBranchContext)
  return (
    <button
      type="button"
      data-slot="ai-message-branch-next"
      aria-label="下一版本"
      disabled={value >= count}
      className={cn(BRANCH_BUTTON, className)}
      {...mergeProps<'button'>({ onClick: (event) => go(value + 1, event) }, props)}
    >
      {children ?? <CaretRight size={14} weight="bold" />}
    </button>
  )
}

/** Container for the queue of follow-up prompts waiting to be sent while an answer streams. */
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
        'flex items-center justify-between gap-2 rounded-control bg-glaze-accent-50 px-3 py-1.5 text-xs font-medium text-glaze-accent-900',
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
          className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-accent-700 hover:bg-glaze-accent-100"
        >
          <X size={12} weight="bold" />
        </button>
      )}
    </div>
  )
}
```
