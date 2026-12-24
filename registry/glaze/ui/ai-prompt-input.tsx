import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import {
  ArrowUpIcon,
  FileTextIcon,
  ImageIcon,
  PaperclipIcon,
  StopIcon,
  WarningCircleIcon,
  XIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { useMergedRefs } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export type AiPromptInputStatus = 'ready' | 'submitted' | 'streaming' | 'error'

/** The page never reloads on submit: the default submission is prevented for you. */
export interface AiPromptInputProps extends React.ComponentProps<'form'> {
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
  surface = 'white',
  className,
  ...props
}: AiPromptInputProps) {
  return (
    <form
      data-slot="ai-prompt-input"
      data-surface={surface}
      className={cn(
        'flex w-full flex-col gap-2 rounded-tile p-3 transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:ring-2 focus-within:ring-glaze-accent-500',
        surface === 'white' ? 'bg-glaze-n0' : 'bg-glaze-n25 focus-within:bg-glaze-n0',
        className,
      )}
      {...mergeProps<'form'>({ onSubmit: (event) => event.preventDefault() }, props)}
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
  /** File name, also used in the label of the remove button */
  name: string
  /** File size text, e.g. `14 KB` */
  size?: string
  /** Picks the file or image icon */
  kind?: AiPromptAttachmentItem['kind']
  /** Chip color; lilac for images and sky for files when omitted */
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
          <FileTextIcon size={14} weight="duotone" />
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
          <XIcon size={14} weight="bold" />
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
  value,
  placeholder = '输入消息…',
  ...props
}: AiPromptInputTextareaProps) {
  const innerRef = React.useRef<HTMLTextAreaElement>(null)
  const mergedRef = useMergedRefs(innerRef, ref)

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
      ref={mergedRef}
      rows={rows}
      value={value}
      placeholder={placeholder}
      className={cn(
        'w-full resize-none border-0 bg-transparent px-2.5 py-1.5 text-sm leading-5.5 text-glaze-n900 outline-none placeholder:text-glaze-n500',
        className,
      )}
      {...mergeProps<'textarea'>(
        {
          onChange: resize,
          onKeyDown(event) {
            // A menu open over the textarea takes Enter for its highlighted item
            if (event.defaultPrevented || !submitOnEnter) return
            if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            event.currentTarget.form?.requestSubmit()
          },
        },
        props,
      )}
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
  /** Highlights the button as switched on */
  active?: boolean
  /** Color of the highlight when active */
  hue?: Hue
  /** Icon before the label; a paperclip when both icon and children are omitted */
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
        'glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium outline-none',
        PRESS_CLASS,
        active
          ? ACTIVE_HUE[hue]
          : 'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      {...props}
    >
      {icon ?? (children ? null : <PaperclipIcon size={14} weight="bold" />)}
      {children}
    </button>
  )
}

export interface AiPromptInputSubmitProps extends React.ComponentProps<'button'> {
  /** `submitted` and `streaming` turn it into a stop button, `error` shows a warning */
  status?: AiPromptInputStatus
  /** Called when the button is clicked while generating */
  onStop?: () => void
}

export function AiPromptInputSubmit({
  status = 'ready',
  onStop,
  disabled,
  className,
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
      className={cn(
        'glaze-hit-area inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none disabled:pointer-events-none disabled:opacity-40',
        PRESS_CLASS,
        isRunning && 'bg-glaze-sky-900 text-glaze-on-inverse hover:brightness-110',
        isError && 'bg-glaze-coral-100 text-glaze-coral-700 hover:bg-glaze-coral-300/70',
        !isRunning &&
          !isError &&
          'bg-glaze-inverse text-glaze-on-inverse hover:bg-glaze-inverse-hover',
        className,
      )}
      {...mergeProps<'button'>({ onClick: isRunning && onStop ? () => onStop() : undefined }, props)}
    >
      {children ??
        (isRunning ? (
          <StopIcon size={15} weight="fill" />
        ) : isError ? (
          <WarningCircleIcon size={16} weight="bold" />
        ) : (
          <ArrowUpIcon size={16} weight="bold" />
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
