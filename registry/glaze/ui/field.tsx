import * as React from 'react'
import { Field as BaseField } from '@base-ui/react/field'
import { cn } from 'cn'

export interface FieldProps extends React.ComponentProps<typeof BaseField.Root> {
  /** 排布：vertical 标签在上，horizontal 标签与控件同行（复选框、开关） */
  orientation?: 'vertical' | 'horizontal'
}

export function Field({ orientation = 'vertical', className, ...props }: FieldProps) {
  return (
    <BaseField.Root
      data-slot="field"
      data-orientation={orientation}
      className={cn(
        'flex w-full gap-1.5',
        orientation === 'horizontal' ? 'flex-row items-center gap-3' : 'flex-col',
        className,
      )}
      {...props}
    />
  )
}

export function FieldLabel({ className, ...props }: React.ComponentProps<typeof BaseField.Label>) {
  return (
    <BaseField.Label
      data-slot="field-label"
      className={cn('text-[13px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function FieldDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseField.Description>) {
  return (
    <BaseField.Description
      data-slot="field-description"
      className={cn('text-[12px] text-glaze-n600', className)}
      {...props}
    />
  )
}

export function FieldError({ className, ...props }: React.ComponentProps<typeof BaseField.Error>) {
  return (
    <BaseField.Error
      data-slot="field-error"
      className={cn('text-[12px] font-medium text-glaze-coral-700', className)}
      {...props}
    />
  )
}

/** 不带样式的原生 input，接入 Field 的校验与无障碍关联；带样式时直接放 Glaze 的 Input。 */
export function FieldControl(props: React.ComponentProps<typeof BaseField.Control>) {
  return <BaseField.Control data-slot="field-control" {...props} />
}

/** 一组纵向排列的 Field。 */
export function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-group"
      className={cn('flex w-full flex-col gap-4', className)}
      {...props}
    />
  )
}

/** 横排 Field 里放标签和说明的一列。 */
export function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-content"
      className={cn('flex min-w-0 flex-1 flex-col gap-0.5', className)}
      {...props}
    />
  )
}

export function FieldSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-separator"
      role="separator"
      className={cn('h-px w-full bg-glaze-n150', className)}
      {...props}
    />
  )
}
