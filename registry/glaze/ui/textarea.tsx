import * as React from 'react'
import { Field as BaseField } from '@base-ui/react/field'
import { cn } from 'cn'
import { BOX_CONTROL, CONTROL_SOFT, CONTROL_WHITE } from '@/lib/motion'

export interface TextareaProps extends React.ComponentProps<'textarea'> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

/** Grows with its text up to 320px, then scrolls. `rows` sets the starting height; override the limits with `min-h-*` / `max-h-*`. */
export function Textarea({ surface = 'soft', rows, className, style, id, name, value, defaultValue, disabled, required, ...props }: TextareaProps) {
  return (
    <BaseField.Control
      render={<textarea rows={rows} {...props} />}
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      required={required}
      data-slot="textarea"
      style={{ '--textarea-rows': rows, ...style } as React.CSSProperties}
      className={cn(
        'max-h-80 min-h-[max(6rem,calc(var(--textarea-rows,3)*1lh+1.5rem))] field-sizing-content w-full resize-y px-4 py-3 text-sm text-glaze-n900 placeholder:text-glaze-n600',
        BOX_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        'aria-invalid:ring-2 aria-invalid:ring-inset aria-invalid:ring-glaze-coral-500',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
    />
  )
}
