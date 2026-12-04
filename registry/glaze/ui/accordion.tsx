import * as React from 'react'
import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'

export function Accordion({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Root>) {
  return (
    <BaseAccordion.Root
      className={cn('flex w-full flex-col gap-2', className)}
      {...props}
    />
  )
}

export interface AccordionItemProps {
  value: string
  title: React.ReactNode
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export function AccordionItem({
  value,
  title,
  subtitle,
  children,
  className,
}: AccordionItemProps) {
  return (
    <BaseAccordion.Item
      value={value}
      className={cn(
        'overflow-hidden rounded-inner bg-glaze-n25 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-open:bg-glaze-n150',
        className,
      )}
    >
      <BaseAccordion.Header>
        <BaseAccordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-periwinkle-500">
          <div className="flex min-w-0 flex-col">
            <span className="text-[14px] font-bold text-glaze-n900">{title}</span>
            {subtitle && (
              <span className="text-[12px] text-glaze-n600">{subtitle}</span>
            )}
          </div>
          <CaretDown
            size={16}
            weight="bold"
            className="shrink-0 text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
          />
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel className="h-(--accordion-panel-height) overflow-hidden text-[13px] leading-relaxed text-glaze-n700 transition-[height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0">
        <div className="px-4 pb-4">{children}</div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  )
}
