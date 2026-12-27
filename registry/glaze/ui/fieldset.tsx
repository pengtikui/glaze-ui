import * as React from 'react'
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset'
import { cn } from 'cn'

export function FieldSet({ className, ...props }: React.ComponentProps<typeof BaseFieldset.Root>) {
  return (
    <BaseFieldset.Root
      data-slot="field-set"
      className={cn('flex w-full min-w-0 flex-col gap-4 rounded-inner bg-glaze-n25 p-5', className)}
      {...props}
    />
  )
}

export function FieldLegend({
  className,
  ...props
}: React.ComponentProps<typeof BaseFieldset.Legend>) {
  return (
    <BaseFieldset.Legend
      data-slot="field-legend"
      className={cn('text-base font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}
