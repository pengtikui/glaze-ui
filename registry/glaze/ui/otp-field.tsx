import * as React from 'react'
import { OTPField as BaseOTPField } from '@base-ui/react/otp-field'
import { cn } from 'cn'

export interface OTPFieldProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseOTPField.Root>, 'className' | 'length'> {
  length?: number
  separatorAt?: number
  surface?: 'soft' | 'white'
  className?: string
}

export function OTPField({
  length = 6,
  separatorAt = 3,
  surface = 'soft',
  className,
  ...props
}: OTPFieldProps) {
  return (
    <BaseOTPField.Root
      length={length}
      className={cn('inline-flex items-center gap-2', className)}
      {...props}
    >
      {Array.from({ length }).map((_, index) => (
        <React.Fragment key={index}>
          <BaseOTPField.Input
            className={cn(
              'h-12 w-11 rounded-inner border-0 text-center font-glaze-display text-[18px] font-extrabold text-glaze-n900 tabular-nums outline-none',
              surface === 'white'
                ? 'bg-glaze-n0 shadow-[0_1px_2px_rgba(16,24,40,0.06)] hover:bg-glaze-n25'
                : 'bg-glaze-n25 hover:bg-glaze-n150',
              'transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              'focus:bg-glaze-n0 focus:ring-2 focus:ring-inset focus:ring-glaze-periwinkle-500',
              'data-filled:bg-glaze-periwinkle-100/60 data-filled:text-glaze-periwinkle-900',
              'data-disabled:opacity-45',
            )}
          />
          {separatorAt > 0 && index === separatorAt - 1 && index < length - 1 && (
            <BaseOTPField.Separator className="px-0.5 text-[16px] font-bold text-glaze-n300">
              ·
            </BaseOTPField.Separator>
          )}
        </React.Fragment>
      ))}
    </BaseOTPField.Root>
  )
}
