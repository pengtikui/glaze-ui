import * as React from 'react'
import { cn } from 'cn'
import { BOX_CONTROL, CONTROL_SOFT, CONTROL_WHITE } from '@/lib/motion'

export interface TextareaProps extends React.ComponentProps<'textarea'> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

export function Textarea({ surface = 'soft', className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'min-h-24 w-full resize-y px-4 py-3 text-[14px] text-glaze-n900 placeholder:text-glaze-n500',
        BOX_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'aria-invalid:ring-2 aria-invalid:ring-inset aria-invalid:ring-glaze-coral-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
