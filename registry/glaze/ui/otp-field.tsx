import * as React from 'react'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import { OTPField as BaseOTPField } from '@base-ui/react/otp-field'
import { cn } from 'cn'

export interface OTPFieldProps extends React.ComponentProps<typeof BaseOTPField.Root> {
  /** Slot background: soft on white cards, white on the page background */
  surface?: 'soft' | 'white'
}

const OTPFieldSurfaceContext = React.createContext<'soft' | 'white'>('soft')

/** One-time code input root; put one OTPFieldInput per digit inside, and OTPFieldSeparator where a separator is needed. */
export function OTPField({ surface = 'soft', dir = 'ltr', className, ...props }: OTPFieldProps) {
  return (
    <OTPFieldSurfaceContext.Provider value={surface}>
      <DirectionProvider direction={dir === 'rtl' ? 'rtl' : 'ltr'}>
        <BaseOTPField.Root
          data-slot="otp-field"
          aria-label="验证码"
          dir={dir}
          className={cn('inline-flex max-w-full items-center gap-2', className)}
          {...props}
        />
      </DirectionProvider>
    </OTPFieldSurfaceContext.Provider>
  )
}

export function OTPFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseOTPField.Input>) {
  const surface = React.useContext(OTPFieldSurfaceContext)
  return (
    <BaseOTPField.Input
      data-slot="otp-field-input"
      render={(input, state) => (
        <input
          {...input}
          aria-label={input['aria-label'] ?? props['aria-label'] ?? `第 ${state.index + 1} 位`}
        />
      )}
      className={cn(
        'h-12 w-11 min-w-0 rounded-inner border-0 text-center font-glaze-display text-base font-semibold text-glaze-n900 tabular-nums outline-none',
        surface === 'white'
          ? 'bg-glaze-n0 shadow-glaze-subtle hover:bg-glaze-n25'
          : 'bg-glaze-n25 hover:bg-glaze-n150',
        'transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'focus:bg-glaze-n0 focus:ring-2 focus:ring-inset focus:ring-glaze-accent-500',
        'data-filled:bg-glaze-accent-100/60 data-filled:text-glaze-accent-900',
        'data-disabled:opacity-45',
        className,
      )}
      {...props}
    />
  )
}

export function OTPFieldSeparator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseOTPField.Separator>) {
  return (
    <BaseOTPField.Separator
      data-slot="otp-field-separator"
      className={cn('px-0.5 text-base font-semibold text-glaze-n300', className)}
      {...props}
    >
      {children ?? '·'}
    </BaseOTPField.Separator>
  )
}
