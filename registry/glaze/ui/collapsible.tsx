import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { CaretDownIcon } from '@phosphor-icons/react'
import { cn } from 'cn'

export function Collapsible({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Root>) {
  return (
    <BaseCollapsible.Root
      data-slot="collapsible"
      className={cn('rounded-inner bg-glaze-n25 p-4', className)}
      {...props}
    />
  )
}

/** Header row with an expand chevron on the right. */
export function CollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Trigger>) {
  return (
    <BaseCollapsible.Trigger
      data-slot="collapsible-trigger"
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-start text-sm font-semibold text-glaze-n900 outline-none',
        className,
      )}
      {...props}
    >
      {children}
      <CaretDownIcon
        size={16}
        weight="bold"
        className="shrink-0 text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
      />
    </BaseCollapsible.Trigger>
  )
}

/** Expanded content. `className` goes on the inner content, so set spacing with `pt-*` directly. */
export function CollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="collapsible-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn('pt-3 text-sm leading-relaxed text-glaze-n900', className)}>
        {children}
      </div>
    </BaseCollapsible.Panel>
  )
}
