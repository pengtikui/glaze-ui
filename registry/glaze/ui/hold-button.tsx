import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CheckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export type HoldButtonVariant = 'primary' | 'danger' | 'secondary'
export type HoldButtonSize = 'sm' | 'md' | 'lg'
export type HoldButtonStatus = 'idle' | 'holding' | 'confirmed'

export interface HoldButtonProps
  extends Omit<React.ComponentProps<'button'>, 'onClick' | 'children'> {
  /** Hold duration (ms) */
  duration?: number
  /** Fired when the hold completes */
  onConfirm?: () => void
  /** Content at rest, or a function that gets the status and returns the content; `undefined` keeps the default */
  children?: React.ReactNode | ((status: HoldButtonStatus) => React.ReactNode)
  /** Color of the button and its hold fill */
  variant?: HoldButtonVariant
  /** Height and padding of the button */
  size?: HoldButtonSize
}

const SIZE_CLASSES: Record<HoldButtonSize, string> = {
  sm: 'h-8 px-3.5 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

const BASE_VARIANT: Record<HoldButtonVariant, string> = {
  primary: 'bg-glaze-n50 text-glaze-n900 hover:bg-glaze-n100',
  danger: 'bg-glaze-coral-100 text-glaze-coral-700 hover:bg-glaze-coral-100/90',
  secondary: 'bg-glaze-accent-100 text-glaze-accent-900',
}

const FILL_VARIANT: Record<HoldButtonVariant, string> = {
  primary: 'bg-glaze-inverse text-glaze-on-inverse',
  danger: 'bg-glaze-coral-700 text-glaze-on-inverse',
  secondary: 'bg-glaze-accent-700 text-glaze-on-inverse',
}

export function HoldButton({
  duration = 1000,
  onConfirm,
  variant = 'danger',
  size = 'md',
  disabled,
  className,
  children,
  ...props
}: HoldButtonProps) {
  const [holding, setHolding] = React.useState(false)
  const [confirmed, setConfirmed] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)
  const resetRef = React.useRef<number | null>(null)

  const clearTimers = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  React.useEffect(() => {
    return () => {
      clearTimers()
      if (resetRef.current !== null) window.clearTimeout(resetRef.current)
    }
  }, [clearTimers])

  const startHold = React.useCallback(() => {
    if (disabled || holding) return
    setConfirmed(false)
    setHolding(true)
    clearTimers()
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      setHolding(false)
      setConfirmed(true)
      onConfirm?.()
      if (resetRef.current !== null) window.clearTimeout(resetRef.current)
      resetRef.current = window.setTimeout(() => {
        setConfirmed(false)
        resetRef.current = null
      }, 1500)
    }, duration)
  }, [disabled, holding, clearTimers, duration, onConfirm])

  const cancelHold = React.useCallback(() => {
    clearTimers()
    setHolding(false)
  }, [clearTimers])

  React.useEffect(() => {
    if (!holding) return
    if (disabled) {
      cancelHold()
      return
    }
    const onVisibilityChange = () => {
      if (document.hidden) cancelHold()
    }
    window.addEventListener('blur', cancelHold)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      window.removeEventListener('blur', cancelHold)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [cancelHold, disabled, holding])

  const status: HoldButtonStatus = confirmed ? 'confirmed' : holding ? 'holding' : 'idle'
  const own = typeof children === 'function' ? children(status) : undefined
  const rest = (typeof children === 'function' ? children('idle') : children) ?? '长按确认'
  const activeContent =
    own !== undefined ? (
      own
    ) : confirmed ? (
      <>
        <CheckIcon size={15} weight="bold" />
        <span>已确认</span>
      </>
    ) : (
      // Holding keeps the resting content unless the function returns something for it
      rest
    )

  return (
    <button
      type="button"
      data-slot="hold-button"
      data-holding={holding ? '' : undefined}
      data-confirmed={confirmed ? '' : undefined}
      data-variant={variant}
      disabled={disabled}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full font-medium whitespace-nowrap select-none outline-none',
        PRESS_CLASS,
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-45',
        SIZE_CLASSES[size],
        BASE_VARIANT[variant],
        className,
      )}
      {...mergeProps<'button'>(
        {
          onPointerDown(event) {
            if (event.button === 0) startHold()
          },
          onBlur: cancelHold,
          onPointerUp: cancelHold,
          onPointerLeave: cancelHold,
          onPointerCancel: cancelHold,
          onKeyDown(event) {
            if (event.key === 'Escape') cancelHold()
            if ((event.key !== ' ' && event.key !== 'Enter') || event.repeat) return
            event.preventDefault()
            startHold()
          },
          onKeyUp(event) {
            if (event.key === ' ' || event.key === 'Enter') cancelHold()
          },
        },
        props,
      )}
    >
      <span className="relative z-0 inline-flex items-center gap-1.5">{activeContent}</span>

      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 z-10 inline-flex items-center justify-center gap-1.5 rounded-full',
          FILL_VARIANT[variant],
        )}
        style={{
          clipPath: confirmed || holding ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
          transition: confirmed
            ? 'clip-path 150ms cubic-bezier(0.2, 0, 0, 1)'
            : holding
              ? `clip-path ${duration}ms linear`
              : 'clip-path 180ms cubic-bezier(0.2, 0, 0, 1)',
        }}
      >
        {activeContent}
      </span>
    </button>
  )
}
