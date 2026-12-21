import * as React from 'react'
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import { cn } from 'cn'

/** Scroll container with a vertical scrollbar by default; for horizontal scrolling add `<ScrollBar orientation="horizontal" />` in children. */
export function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseScrollArea.Root>) {
  return (
    <BaseScrollArea.Root
      data-slot="scroll-area"
      className={cn('relative overflow-hidden', className)}
      {...props}
    >
      <BaseScrollArea.Viewport
        data-slot="scroll-area-viewport"
        className="h-full w-full overscroll-contain rounded-[inherit] outline-none"
      >
        <BaseScrollArea.Content data-slot="scroll-area-content">{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <ScrollBar />
    </BaseScrollArea.Root>
  )
}

export function ScrollBar({
  orientation = 'vertical',
  className,
  ...props
}: React.ComponentProps<typeof BaseScrollArea.Scrollbar>) {
  return (
    <BaseScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        'm-1 flex justify-center rounded-full bg-transparent opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-hovering:opacity-100 data-scrolling:opacity-100',
        orientation === 'vertical' ? 'w-1.5' : 'h-1.5 flex-col',
        className,
      )}
      {...props}
    >
      <BaseScrollArea.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          'rounded-full bg-glaze-n300',
          orientation === 'vertical' ? 'w-full' : 'h-full',
        )}
      />
    </BaseScrollArea.Scrollbar>
  )
}
