import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Command as CommandPrimitive } from 'cmdk'
import { Kbd, type KbdProps } from '@/components/ui/kbd'
import { PRESS_CLASS } from '@/lib/motion'

export interface CommandProps extends React.ComponentProps<typeof CommandPrimitive> {
  /** Background: white on the page background, soft inside a white card */
  surface?: 'white' | 'soft'
}

export function Command({ surface = 'white', className, ...props }: CommandProps) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        'flex h-full w-full flex-col overflow-hidden rounded-tile text-glaze-n900 outline-none',
        surface === 'white' ? 'bg-glaze-n0' : 'bg-glaze-n25',
        className,
      )}
      {...props}
    />
  )
}

/** Command palette in a dialog; renders no DOM. Put `<Command>` inside CommandDialogContent. */
export const CommandDialog = BaseDialog.Root

export function CommandDialogTrigger(props: React.ComponentProps<typeof BaseDialog.Trigger>) {
  return <BaseDialog.Trigger data-slot="command-dialog-trigger" {...props} />
}

export interface CommandDialogContentProps extends React.ComponentProps<typeof BaseDialog.Popup> {
  /** Close button in the top-right corner */
  showCloseButton?: boolean
}

/** The panel near the top of the window. Name it with a CommandDialogTitle. */
export function CommandDialogContent({
  showCloseButton = true,
  className,
  children,
  ...props
}: CommandDialogContentProps) {
  return (
    <BaseDialog.Portal dir={useDirection()}>
      <BaseDialog.Backdrop
        data-slot="command-dialog-overlay"
        className="glaze-dialog-backdrop fixed inset-0 z-50 bg-glaze-scrim"
      />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-4 pt-[12vh] pb-6">
        <BaseDialog.Popup
          data-slot="command-dialog-content"
          className={cn(
            'glaze-dialog-popup relative w-full max-w-[600px] overflow-hidden rounded-tile bg-glaze-n0 shadow-glaze-modal outline-none',
            '[&_[data-slot=command]]:rounded-none [&_[data-slot=command]]:bg-transparent',
            className,
          )}
          {...props}
        >
          {showCloseButton && <CommandDialogClose />}
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  )
}

/** Name of the dialog for screen readers, not displayed. */
export function CommandDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof BaseDialog.Title>) {
  return (
    <BaseDialog.Title
      data-slot="command-dialog-title"
      className={cn('sr-only', className)}
      {...props}
    />
  )
}

/** Description for screen readers, not displayed. */
export function CommandDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description
      data-slot="command-dialog-description"
      className={cn('sr-only', className)}
      {...props}
    />
  )
}

/** The X in the corner. */
export function CommandDialogClose({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseDialog.Close>) {
  return (
    <BaseDialog.Close
      data-slot="command-dialog-close"
      aria-label="关闭"
      className={cn(
        'glaze-hit-area absolute top-3 end-3.5 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
        PRESS_CLASS,
        className,
      )}
      {...props}
    >
      {children ?? <XIcon size={14} weight="bold" />}
    </BaseDialog.Close>
  )
}

/** Search input. `className` goes on the input; target the outer frame with `[&_[data-slot=command-input-wrapper]]:…`. */
export function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      cmdk-input-wrapper=""
      className="flex items-center gap-3 border-b border-glaze-n150 px-4 py-3.5"
    >
      <MagnifyingGlassIcon size={18} weight="bold" className="shrink-0 text-glaze-n500" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'flex h-6 w-full border-0 bg-transparent pe-8 text-base text-glaze-n900 outline-none placeholder:text-glaze-n600 disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  )
}

export function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        'max-h-[400px] scroll-py-2 overflow-x-hidden overflow-y-auto p-2',
        className,
      )}
      {...props}
    />
  )
}

export function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn('py-10 text-center text-sm text-glaze-n600', className)}
      {...props}
    />
  )
}

export function CommandLoading({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Loading>) {
  return (
    <CommandPrimitive.Loading
      data-slot="command-loading"
      className={cn('py-6 text-center text-sm text-glaze-n600', className)}
      {...props}
    />
  )
}

function scrollElementWithinCommandList(el: HTMLElement) {
  const list = el.closest('[cmdk-list]') as HTMLElement | null
  if (!list) return
  const listRect = list.getBoundingClientRect()
  const elRect = el.getBoundingClientRect()
  if (elRect.top < listRect.top) {
    list.scrollTop -= listRect.top - elRect.top + 4
  } else if (elRect.bottom > listRect.bottom) {
    list.scrollTop += elRect.bottom - listRect.bottom + 4
  }
}

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node)
  else if (ref) ref.current = node
}

export function CommandGroup({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  const innerRef = React.useRef<HTMLDivElement | null>(null)

  React.useLayoutEffect(() => {
    const heading = innerRef.current?.querySelector<HTMLElement>('[cmdk-group-heading]')
    if (!heading) return
    heading.scrollIntoView = () => scrollElementWithinCommandList(heading)
  }, [])

  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      ref={(node) => {
        innerRef.current = node
        assignRef(ref, node)
      }}
      className={cn(
        'overflow-hidden text-glaze-n900 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-glaze-n600 [&_[cmdk-group-heading]]:uppercase',
        className,
      )}
      {...props}
    />
  )
}

export function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      aria-hidden="true"
      className={cn('mx-2 my-1.5 h-px bg-glaze-n150', className)}
      {...props}
    />
  )
}

export function CommandItem({
  className,
  ref,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  const innerRef = React.useRef<HTMLDivElement | null>(null)

  React.useLayoutEffect(() => {
    const el = innerRef.current
    if (!el) return
    el.scrollIntoView = () => scrollElementWithinCommandList(el)
  }, [])

  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      ref={(node) => {
        innerRef.current = node
        assignRef(ref, node)
      }}
      className={cn(
        'relative flex cursor-pointer items-center gap-2.5 rounded-control px-3 py-2.5 text-sm font-medium text-glaze-n900 outline-none select-none transition-colors duration-150',
        'data-[selected=true]:bg-glaze-accent-50 data-[selected=true]:text-glaze-accent-900',
        'data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export function CommandShortcut({ className, ...props }: KbdProps) {
  return (
    <Kbd
      data-slot="command-shortcut"
      size="md"
      className={cn('ms-auto', className)}
      {...props}
    />
  )
}

export function CommandFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="command-footer"
      className={cn(
        'flex items-center justify-between gap-2 border-t border-glaze-n150 bg-glaze-n25 px-4 py-2 text-xs text-glaze-n600',
        className,
      )}
      {...props}
    />
  )
}
