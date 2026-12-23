import * as React from 'react'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { Minus, Plus } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL, PRESS_CLASS } from '@/lib/motion'

export interface NumberFieldProps
  extends Omit<React.ComponentProps<typeof BaseNumberField.Root>, 'className'> {
  /** Label above the input; drag left or right on it to scrub the value */
  label?: React.ReactNode
  /** Unit after the value */
  unit?: React.ReactNode
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
  /** Goes on the pill holding the increment and decrement buttons */
  className?: string
}

/** Common structure; to change the buttons or layout, compose NumberFieldRoot, NumberFieldGroup and other parts. */
export function NumberField({
  label,
  unit,
  surface = 'soft',
  className,
  id: idProp,
  ...props
}: NumberFieldProps) {
  const generatedId = React.useId()
  const id = idProp ?? generatedId
  return (
    <NumberFieldRoot id={id} {...props}>
      {label != null && (
        <NumberFieldScrubArea>
          <NumberFieldLabel htmlFor={id}>{label}</NumberFieldLabel>
        </NumberFieldScrubArea>
      )}
      <NumberFieldGroup surface={surface} className={className}>
        <NumberFieldDecrement />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2.5">
          <NumberFieldInput />
          {unit != null && <NumberFieldUnit>{unit}</NumberFieldUnit>}
        </div>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberFieldRoot>
  )
}

export function NumberFieldRoot({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Root>) {
  return (
    <BaseNumberField.Root
      data-slot="number-field"
      className={cn('flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export function NumberFieldScrubArea({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.ScrubArea>) {
  return (
    <BaseNumberField.ScrubArea
      data-slot="number-field-scrub-area"
      className={cn('cursor-ew-resize select-none', className)}
      {...props}
    />
  )
}

export function NumberFieldLabel({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="number-field-label"
      className={cn('text-sm font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export interface NumberFieldGroupProps extends React.ComponentProps<typeof BaseNumberField.Group> {
  /** Background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

export function NumberFieldGroup({ surface = 'soft', className, ...props }: NumberFieldGroupProps) {
  return (
    <BaseNumberField.Group
      data-slot="number-field-group"
      className={cn(
        'inline-flex h-10 items-center p-1',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        className,
      )}
      {...props}
    />
  )
}

export function NumberFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Input>) {
  return (
    <BaseNumberField.Input
      data-slot="number-field-input"
      className={cn(
        'w-full max-w-20 min-w-10 bg-transparent text-center font-glaze-display text-base font-semibold text-glaze-n900 tabular-nums outline-none',
        className,
      )}
      {...props}
    />
  )
}

export function NumberFieldUnit({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="number-field-unit"
      className={cn('shrink-0 text-xs font-medium text-glaze-n600', className)}
      {...props}
    />
  )
}

const STEP_BUTTON =
  'glaze-hit-area inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-raised text-glaze-n900 shadow-glaze-subtle hover:bg-glaze-n50 disabled:opacity-40'

export function NumberFieldDecrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Decrement>) {
  return (
    <BaseNumberField.Decrement
      data-slot="number-field-decrement"
      className={cn(STEP_BUTTON, PRESS_CLASS, className)}
      {...props}
    >
      {children ?? <Minus size={14} weight="bold" />}
    </BaseNumberField.Decrement>
  )
}

export function NumberFieldIncrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Increment>) {
  return (
    <BaseNumberField.Increment
      data-slot="number-field-increment"
      className={cn(STEP_BUTTON, PRESS_CLASS, className)}
      {...props}
    >
      {children ?? <Plus size={14} weight="bold" />}
    </BaseNumberField.Increment>
  )
}
