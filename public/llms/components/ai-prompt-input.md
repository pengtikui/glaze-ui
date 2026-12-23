# AiPromptInput

> AI prompt composer with attachments, connector bar, send, and stop controls.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-prompt-input
```

- **Registry JSON**: `/r/ai-prompt-input.json`
- **Import Path**: `@/components/ui/ai-prompt-input`
- **Exports**: `AiPromptInput`, `AiPromptInputAttachments`, `AiPromptInputAttachment`, `AiPromptInputTextarea`, `AiPromptInputToolbar`, `AiPromptInputTools`, `AiPromptInputAction`, `AiPromptInputSubmit`, `AiPromptInputFooter`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Composite chat composer combining multi-line input, attachments, mode switches, and send/stop controls

| Alternative | When to Choose It Instead |
| --- | --- |
| [Textarea](/llms/components/textarea.md) | Plain multi-line text field inside a regular form |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | Submit the form by default, except during IME composition. When submitOnEnter is false, insert a line break |
| `Shift + Enter` | Insert a line break |

## API Reference

### AiPromptInput

Extends: `Omit<React.ComponentProps<'form'>, 'onSubmit'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit?` | `(event: React.FormEvent<HTMLFormElement>) => void` | — | Default submission is already prevented, so the page won't reload |
| `surface?` | `'white' \| 'soft'` | `'white'` | white for the page background, soft inside a white card |

### AiPromptInputAttachments

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiPromptInputAttachment

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | — |
| `size?` | `string` | — | File size text, e.g. `14 KB` |
| `kind?` | `AiPromptAttachmentItem['kind']` | `'file'` | — |
| `hue?` | `Hue` | — | — |
| `onRemove?` | `() => void` | — | Remove button is shown only when passed |

### AiPromptInputTextarea

Extends: `React.ComponentProps<'textarea'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `submitOnEnter?` | `boolean` | `true` | Enter submits the enclosing form unless composing text. Set to false to insert a line break instead. Shift+Enter always inserts a line break |
| `maxRows?` | `number` | `6` | Max rows for auto-grow |

### AiPromptInputToolbar

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiPromptInputTools

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiPromptInputAction

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | — |
| `hue?` | `Hue` | `'accent'` | — |
| `icon?` | `React.ReactNode` | — | — |

### AiPromptInputSubmit

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `AiPromptInputStatus` | `'ready'` | — |
| `onStop?` | `() => void` | — | Called when the button is clicked while generating |

### AiPromptInputFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiPromptAttachmentItem`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `size` | `string` | No |
| `kind` | `'file' \| 'image' \| 'code'` | No |
| `hue` | `Hue` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-surface` | Composer background (white | soft) |
| `data-active` | Present when a toolbar capability toggle is active |
| `data-status` | Submit button state (ready | submitted | streaming | error) |

### CSS Variables

- `--radius-tile`

## Source Code

```tsx
import * as React from 'react'
import {
  ArrowUp,
  FileText,
  Image as ImageIcon,
  Paperclip,
  Stop,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export type AiPromptInputStatus = 'ready' | 'submitted' | 'streaming' | 'error'

export interface AiPromptInputProps extends Omit<React.ComponentProps<'form'>, 'onSubmit'> {
  /** Default submission is already prevented, so the page won't reload */
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void
  /** white for the page background, soft inside a white card */
  surface?: 'white' | 'soft'
}

export interface AiPromptAttachmentItem {
  id: string
  name: string
  size?: string
  kind?: 'file' | 'image' | 'code'
  hue?: Hue
}

const ACTIVE_HUE: Record<Hue, string> = {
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

const ATTACHMENT_HUE: Record<Hue, string> = {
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

export function AiPromptInput({
  onSubmit,
  surface = 'white',
  className,
  ...props
}: AiPromptInputProps) {
  return (
    <form
      data-slot="ai-prompt-input"
      data-surface={surface}
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(e)
      }}
      className={cn(
        'flex w-full flex-col gap-2 rounded-tile p-3 transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:ring-2 focus-within:ring-glaze-accent-500',
        surface === 'white' ? 'bg-glaze-n0' : 'bg-glaze-n25 focus-within:bg-glaze-n0',
        className,
      )}
      {...props}
    />
  )
}

export function AiPromptInputAttachments({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-prompt-input-attachments"
      className={cn('flex flex-wrap items-center gap-1.5 px-1.5 pt-0.5 empty:hidden', className)}
      {...props}
    />
  )
}

export interface AiPromptInputAttachmentProps
  extends Omit<React.ComponentProps<'div'>, 'children'> {
  name: string
  /** File size text, e.g. `14 KB` */
  size?: string
  kind?: AiPromptAttachmentItem['kind']
  hue?: Hue
  /** Remove button is shown only when passed */
  onRemove?: () => void
}

export function AiPromptInputAttachment({
  name,
  size,
  kind = 'file',
  hue,
  onRemove,
  className,
  ...props
}: AiPromptInputAttachmentProps) {
  const resolvedHue = hue ?? (kind === 'image' ? 'lilac' : 'sky')
  const palette = HUE_PALETTES[resolvedHue]
  return (
    <div
      data-slot="ai-prompt-input-attachment"
      data-kind={kind}
      className={cn(
        'inline-flex max-w-[220px] items-center gap-1.5 rounded-full py-1 pr-2 pl-2.5 text-xs font-medium',
        ATTACHMENT_HUE[resolvedHue],
        className,
      )}
      {...props}
    >
      <span style={{ color: palette[700] }} className="shrink-0">
        {kind === 'image' ? (
          <ImageIcon size={14} weight="duotone" />
        ) : (
          <FileText size={14} weight="duotone" />
        )}
      </span>
      <span className="truncate">{name}</span>
      {size && <span className="shrink-0 text-xs opacity-65">{size}</span>}
      {onRemove && (
        <button
          type="button"
          aria-label={`移除附件 ${name}`}
          onClick={onRemove}
          className="glaze-hit-area [--glaze-hit-size:32px] ml-0.5 inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-n900/10"
        >
          <X size={14} weight="bold" />
        </button>
      )}
    </div>
  )
}

export interface AiPromptInputTextareaProps extends React.ComponentProps<'textarea'> {
  /** Enter submits the enclosing form unless composing text. Set to false to insert a line break instead. Shift+Enter always inserts a line break */
  submitOnEnter?: boolean
  /** Max rows for auto-grow */
  maxRows?: number
}

export function AiPromptInputTextarea({
  ref,
  submitOnEnter = true,
  maxRows = 6,
  rows = 1,
  className,
  onKeyDown,
  onChange,
  value,
  placeholder = '输入消息…',
  ...props
}: AiPromptInputTextareaProps) {
  const innerRef = React.useRef<HTMLTextAreaElement | null>(null)
  const setRefs = React.useCallback(
    (node: HTMLTextAreaElement | null) => {
      innerRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    },
    [ref],
  )

  const resize = React.useCallback(() => {
    const el = innerRef.current
    if (!el) return
    el.style.height = 'auto'
    const lineHeight = 22
    const maxHeight = maxRows * lineHeight + 16
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
  }, [maxRows])

  React.useEffect(() => {
    resize()
  }, [value, resize])

  return (
    <textarea
      data-slot="ai-prompt-input-textarea"
      ref={setRefs}
      rows={rows}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        resize()
        onChange?.(e)
      }}
      onKeyDown={(e) => {
        // First, so a menu can take Enter for its highlighted item
        onKeyDown?.(e)
        if (e.defaultPrevented) return
        if (submitOnEnter && e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
          e.preventDefault()
          e.currentTarget.form?.requestSubmit()
        }
      }}
      className={cn(
        'w-full resize-none border-0 bg-transparent px-2.5 py-1.5 text-sm leading-5.5 text-glaze-n900 outline-none placeholder:text-glaze-n500',
        className,
      )}
      {...props}
    />
  )
}

export function AiPromptInputToolbar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-prompt-input-toolbar"
      className={cn('flex flex-wrap items-center justify-between gap-2 px-1', className)}
      {...props}
    />
  )
}

export function AiPromptInputTools({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-prompt-input-tools"
      className={cn('flex flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  )
}

export interface AiPromptInputActionProps extends React.ComponentProps<'button'> {
  active?: boolean
  hue?: Hue
  icon?: React.ReactNode
}

export function AiPromptInputAction({
  active = false,
  hue = 'accent',
  icon,
  className,
  children,
  ...props
}: AiPromptInputActionProps) {
  return (
    <button
      data-slot="ai-prompt-input-action"
      type="button"
      data-active={active ? '' : undefined}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium outline-none',
        PRESS_CLASS,
        active
          ? ACTIVE_HUE[hue]
          : 'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      {...props}
    >
      {icon ?? (children ? null : <Paperclip size={14} weight="bold" />)}
      {children}
    </button>
  )
}

export interface AiPromptInputSubmitProps extends React.ComponentProps<'button'> {
  status?: AiPromptInputStatus
  /** Called when the button is clicked while generating */
  onStop?: () => void
}

export function AiPromptInputSubmit({
  status = 'ready',
  onStop,
  disabled,
  className,
  onClick,
  children,
  ...props
}: AiPromptInputSubmitProps) {
  const isRunning = status === 'streaming' || status === 'submitted'
  const isError = status === 'error'

  return (
    <button
      data-slot="ai-prompt-input-submit"
      data-status={status}
      type={isRunning ? 'button' : 'submit'}
      disabled={!isRunning && disabled}
      aria-label={isRunning ? '停止生成' : '发送消息'}
      onClick={(e) => {
        if (isRunning && onStop) {
          e.preventDefault()
          onStop()
          return
        }
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none disabled:pointer-events-none disabled:opacity-40',
        PRESS_CLASS,
        isRunning && 'bg-glaze-sky-900 text-glaze-on-inverse hover:brightness-110',
        isError && 'bg-glaze-coral-100 text-glaze-coral-700 hover:bg-glaze-coral-300/70',
        !isRunning &&
          !isError &&
          'bg-glaze-inverse text-glaze-on-inverse hover:bg-glaze-inverse-hover',
        className,
      )}
      {...props}
    >
      {children ??
        (isRunning ? (
          <Stop size={15} weight="fill" />
        ) : isError ? (
          <WarningCircle size={16} weight="bold" />
        ) : (
          <ArrowUp size={16} weight="bold" />
        ))}
    </button>
  )
}

/** Lightweight info bar at the bottom of the input, for connected tools / MCP status. */
export function AiPromptInputFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-prompt-input-footer"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-t border-glaze-n100 px-2 pt-2 text-xs text-glaze-n600',
        className,
      )}
      {...props}
    />
  )
}
```
