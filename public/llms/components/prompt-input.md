# PromptInput (智能体提示词输入)

> 支持多行自适应增高、附件胶囊、深度思考/联网开关、Enter 发送与流式停止按钮的 AI 提示词编排器。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/prompt-input
```

- **Registry JSON**: `/r/prompt-input.json`
- **Import Path**: `@/components/ui/prompt-input`
- **Exports**: `PromptInput`, `PromptInputAttachments`, `PromptInputTextarea`, `PromptInputToolbar`, `PromptInputTools`, `PromptInputAction`, `PromptInputSubmit`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## API Reference

### PromptInput

Extends: `Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit?` | `(event: React.FormEvent<HTMLFormElement>) => void` | — | — |
| `surface?` | `'white' \| 'soft'` | `'white'` | Visual surface: white (on var(--glaze-canvas) canvas) or soft (inside a white Tile) |

### PromptInputAttachments

Extends: `React.HTMLAttributes<HTMLDivElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `PromptAttachmentItem[]` | — | — |
| `onRemove?` | `(id: string) => void` | — | — |

### PromptInputTextarea

Extends: `React.TextareaHTMLAttributes<HTMLTextAreaElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `submitOnEnter?` | `boolean` | `true` | Submit parent form on Enter (Shift+Enter inserts newline) |
| `maxRows?` | `number` | `6` | — |

### PromptInputToolbar

Extends: `React.HTMLAttributes<HTMLDivElement>`

Inherits standard Base UI / HTML element props.

### PromptInputTools

Extends: `React.HTMLAttributes<HTMLDivElement>`

Inherits standard Base UI / HTML element props.

### PromptInputAction

Extends: `React.ButtonHTMLAttributes<HTMLButtonElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | — |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `icon?` | `React.ReactNode` | — | — |

### PromptInputSubmit

Extends: `React.ButtonHTMLAttributes<HTMLButtonElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `PromptInputStatus` | `'ready'` | — |
| `onStop?` | `() => void` | — | — |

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
| `data-active` | 工具栏能力开关处于激活态 |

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

export interface PromptAttachmentItem {
  id: string
  name: string
  size?: string
  kind?: 'file' | 'image' | 'code'
  hue?: Hue
}

export interface PromptInputProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void
  /** Visual surface: white (on var(--glaze-canvas) canvas) or soft (inside a white Tile) */
  surface?: 'white' | 'soft'
}

export function PromptInput({
  onSubmit,
  surface = 'white',
  className,
  children,
  ...props
}: PromptInputProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(e)
      }}
      className={cn(
        'flex w-full flex-col gap-2 rounded-tile p-3 transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        surface === 'white'
          ? 'bg-glaze-n0 focus-within:ring-2 focus-within:ring-glaze-periwinkle-500'
          : 'bg-glaze-n25 focus-within:bg-glaze-n0 focus-within:ring-2 focus-within:ring-glaze-periwinkle-500',
        className,
      )}
      {...props}
    >
      {children}
    </form>
  )
}

export interface PromptInputAttachmentsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: PromptAttachmentItem[]
  onRemove?: (id: string) => void
}

export function PromptInputAttachments({
  items,
  onRemove,
  className,
  ...props
}: PromptInputAttachmentsProps) {
  if (!items.length) return null
  return (
    <div className={cn('flex flex-wrap items-center gap-1.5 px-1.5 pt-0.5', className)} {...props}>
      {items.map((item) => {
        const palette = HUE_PALETTES[item.hue ?? (item.kind === 'image' ? 'lilac' : 'sky')]
        return (
          <div
            key={item.id}
            className="inline-flex max-w-[220px] items-center gap-1.5 rounded-full py-1 pr-2 pl-2.5 text-[12px] font-semibold"
            style={{ backgroundColor: palette[50], color: palette[900] }}
          >
            <span style={{ color: palette[700] }} className="shrink-0">
              {item.kind === 'image' ? (
                <ImageIcon size={13} weight="duotone" />
              ) : (
                <FileText size={13} weight="duotone" />
              )}
            </span>
            <span className="truncate">{item.name}</span>
            {item.size && (
              <span className="shrink-0 text-[10.5px] opacity-65">{item.size}</span>
            )}
            {onRemove && (
              <button
                type="button"
                aria-label={`移除附件 ${item.name}`}
                onClick={() => onRemove(item.id)}
                className="ml-0.5 inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/15"
              >
                <X size={10} weight="bold" />
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}

export interface PromptInputTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Submit parent form on Enter (Shift+Enter inserts newline) */
  submitOnEnter?: boolean
  maxRows?: number
}

export const PromptInputTextarea = React.forwardRef<HTMLTextAreaElement, PromptInputTextareaProps>(
  function PromptInputTextarea(
    {
      submitOnEnter = true,
      maxRows = 6,
      rows = 1,
      className,
      onKeyDown,
      onChange,
      value,
      placeholder = '向智能体提问，Enter 发送，Shift + Enter 换行…',
      ...props
    },
    ref,
  ) {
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
        ref={setRefs}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          resize()
          onChange?.(e)
        }}
        onKeyDown={(e) => {
          if (
            submitOnEnter &&
            e.key === 'Enter' &&
            !e.shiftKey &&
            !e.nativeEvent.isComposing
          ) {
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
  },
)

export interface PromptInputToolbarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function PromptInputToolbar({ className, ...props }: PromptInputToolbarProps) {
  return (
    <div
      className={cn('flex flex-wrap items-center justify-between gap-2 px-1', className)}
      {...props}
    />
  )
}

export interface PromptInputToolsProps extends React.HTMLAttributes<HTMLDivElement> {}

export function PromptInputTools({ className, ...props }: PromptInputToolsProps) {
  return <div className={cn('flex flex-wrap items-center gap-1.5', className)} {...props} />
}

export interface PromptInputActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
  const palette = HUE_PALETTES[hue]
  return (
    <button
      type="button"
      data-active={active ? '' : undefined}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold outline-none',
        PRESS_CLASS,
        !active && 'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      style={active ? { backgroundColor: palette[100], color: palette[700] } : undefined}
      {...props}
    >
      {icon ?? (children ? null : <Paperclip size={14} weight="bold" />)}
      {children}
    </button>
  )
}

export interface PromptInputSubmitProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  status?: PromptInputStatus
  onStop?: () => void
}

export function PromptInputSubmit({
  status = 'ready',
  onStop,
  disabled,
  className,
  onClick,
  ...props
}: PromptInputSubmitProps) {
  const isRunning = status === 'streaming' || status === 'submitted'
  const isError = status === 'error'

  return (
    <button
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
      {isRunning ? (
        <Stop size={15} weight="fill" />
      ) : isError ? (
        <WarningCircle size={16} weight="bold" />
      ) : (
        <ArrowUp size={16} weight="bold" />
      )}
    </button>
  )
}
```
