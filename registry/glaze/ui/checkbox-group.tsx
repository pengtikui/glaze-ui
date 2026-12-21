import * as React from 'react'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { cn } from 'cn'

/** Checkbox group containing Checkboxes; a Checkbox with `parent` is the select-all box. */
export function CheckboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseCheckboxGroup>) {
  return (
    <BaseCheckboxGroup
      data-slot="checkbox-group"
      className={cn('flex flex-col gap-2.5', className)}
      {...props}
    />
  )
}
