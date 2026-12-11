# PromptInput (提示词输入框)

> AI 对话的输入框，支持附件、发送和停止。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/prompt-input
```

- **Registry JSON**: `/r/prompt-input.json`
- **Import Path**: `@/components/ui/prompt-input`
- **Exports**: `PromptInput`, `PromptInputAttachments`, `PromptInputAttachment`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTools`, `PromptInputAction`, `PromptInputSubmit`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## API Reference

### PromptInput

Extends: `Omit<React.ComponentProps<'form'>, 'onSubmit'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit?` | `(event: React.FormEvent<HTMLFormElement>) => void` | — | 已阻止默认提交，不会刷新页面 |
| `surface?` | `'white' \| 'soft'` | `'white'` | white 放在页面背景上，soft 放在白色卡片里 |

### PromptInputAttachments

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### PromptInputAttachment

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | — |
| `size?` | `string` | — | 文件大小文字，如 `14 KB` |
| `kind?` | `PromptAttachmentItem['kind']` | `'file'` | — |
| `hue?` | `Hue` | — | — |
| `onRemove?` | `() => void` | — | 传了才显示移除按钮 |

### PromptInputTextarea

Extends: `React.ComponentProps<'textarea'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `submitOnEnter?` | `boolean` | `true` | Enter 提交所在表单，Shift+Enter 换行 |
| `maxRows?` | `number` | `6` | 自动增高的最大行数 |

### PromptInputToolbar

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### PromptInputTools

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### PromptInputAction

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | — |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `icon?` | `React.ReactNode` | — | — |

### PromptInputSubmit

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `PromptInputStatus` | `'ready'` | — |
| `onStop?` | `() => void` | — | 生成中点击按钮时调用 |

### Supporting Types

#### `PromptAttachmentItem`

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
| `data-surface` | 输入框底色（white | soft） |
| `data-active` | 工具栏能力开关处于激活态 |
| `data-status` | 发送按钮状态（ready | submitted | streaming | error） |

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

export type PromptInputStatus = 'ready' | 'submitted' | 'streaming' | 'error'

export interface PromptInputProps extends Omit<React.ComponentProps<'form'>, 'onSubmit'> {
  /** 已阻止默认提交，不会刷新页面 */
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void
  /** white 放在页面背景上，soft 放在白色卡片里 */
  surface?: 'white' | 'soft'
}

export interface PromptAttachmentItem {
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
  coral: 'bg-glaze-coral-50 text-glaze-coral-900',
}

export function PromptInput({ onSubmit, surface = 'white', className, ...props }: PromptInputProps) {
  return (
    <form
      data-slot="prompt-input"
      data-surface={surface}
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(e)
      }}
      className={cn(
        'flex w-full flex-col gap-2 rounded-tile p-3 transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:ring-2 focus-within:ring-glaze-periwinkle-500',
        surface === 'white' ? 'bg-glaze-n0' : 'bg-glaze-n25 focus-within:bg-glaze-n0',
        className,
      )}
      {...props}
    />
  )
}

export function PromptInputAttachments({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="prompt-input-attachments"
      className={cn('flex flex-wrap items-center gap-1.5 px-1.5 pt-0.5 empty:hidden', className)}
      {...props}
    />
  )
}

export interface PromptInputAttachmentProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  name: string
  /** 文件大小文字，如 `14 KB` */
  size?: string
  kind?: PromptAttachmentItem['kind']
  hue?: Hue
  /** 传了才显示移除按钮 */
  onRemove?: () => void
}

export function PromptInputAttachment({
  name,
  size,
  kind = 'file',
  hue,
  onRemove,
  className,
  ...props
}: PromptInputAttachmentProps) {
  const resolvedHue = hue ?? (kind === 'image' ? 'lilac' : 'sky')
  const palette = HUE_PALETTES[resolvedHue]
  return (
    <div
      data-slot="prompt-input-attachment"
      data-kind={kind}
      className={cn(
        'inline-flex max-w-[220px] items-center gap-1.5 rounded-full py-1 pr-2 pl-2.5 text-[12px] font-semibold',
        ATTACHMENT_HUE[resolvedHue],
        className,
      )}
      {...props}
    >
      <span style={{ color: palette[700] }} className="shrink-0">
        {kind === 'image' ? (
          <ImageIcon size={13} weight="duotone" />
        ) : (
          <FileText size={13} weight="duotone" />
        )}
      </span>
      <span className="truncate">{name}</span>
      {size && <span className="shrink-0 text-[10.5px] opacity-65">{size}</span>}
      {onRemove && (
        <button
          type="button"
          aria-label={`移除附件 ${name}`}
          onClick={onRemove}
          className="ml-0.5 inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-glaze-n900/10"
        >
          <X size={10} weight="bold" />
        </button>
      )}
    </div>
  )
}

export interface PromptInputTextareaProps extends React.ComponentProps<'textarea'> {
  /** Enter 提交所在表单，Shift+Enter 换行 */
  submitOnEnter?: boolean
  /** 自动增高的最大行数 */
  maxRows?: number
}

export function PromptInputTextarea({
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
}: PromptInputTextareaProps) {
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
      data-slot="prompt-input-textarea"
      ref={setRefs}
      rows={rows}
      value={value}
      placeholder={placeholder}
      onChange={(e) => {
        resize()
        onChange?.(e)
      }}
      onKeyDown={(e) => {
        if (submitOnEnter && e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
          e.preventDefault()
          e.currentTarget.form?.requestSubmit()
        }
        onKeyDown?.(e)
      }}
      className={cn(
        'w-full resize-none border-0 bg-transparent px-2.5 py-1.5 text-[14px] leading-[22px] text-glaze-n900 outline-none placeholder:text-glaze-n500',
        className,
      )}
      {...props}
    />
  )
}

export function PromptInputToolbar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="prompt-input-toolbar"
      className={cn('flex flex-wrap items-center justify-between gap-2 px-1', className)}
      {...props}
    />
  )
}

export function PromptInputTools({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="prompt-input-tools"
      className={cn('flex flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  )
}

export interface PromptInputActionProps extends React.ComponentProps<'button'> {
  active?: boolean
  hue?: Hue
  icon?: React.ReactNode
}

export function PromptInputAction({
  active = false,
  hue = 'periwinkle',
  icon,
  className,
  children,
  ...props
}: PromptInputActionProps) {
  return (
    <button
      data-slot="prompt-input-action"
      type="button"
      data-active={active ? '' : undefined}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold outline-none',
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

export interface PromptInputSubmitProps extends React.ComponentProps<'button'> {
  status?: PromptInputStatus
  /** 生成中点击按钮时调用 */
  onStop?: () => void
}

export function PromptInputSubmit({
  status = 'ready',
  onStop,
  disabled,
  className,
  onClick,
  children,
  ...props
}: PromptInputSubmitProps) {
  const isRunning = status === 'streaming' || status === 'submitted'
  const isError = status === 'error'

  return (
    <button
      data-slot="prompt-input-submit"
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
        !isRunning && !isError && 'bg-glaze-inverse text-glaze-on-inverse hover:bg-glaze-inverse-hover',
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
```
