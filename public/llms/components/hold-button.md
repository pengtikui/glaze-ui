# HoldButton

> Press-and-hold confirmation button to guard destructive actions.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/hold-button
```

- **Registry JSON**: `/r/hold-button.json`
- **Import Path**: `@/components/ui/hold-button`
- **Exports**: `HoldButton`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- High-risk or irreversible actions (purge environment, rollback production, revoke keys) with press-and-hold confirmation
- Replaces a confirmation modal when you want to avoid interrupting flow

| Alternative | When to Choose It Instead |
| --- | --- |
| [AlertDialog](/llms/components/alert-dialog.md) | When consequences require explanation or typing a confirmation phrase |
| [SwipeToConfirm](/llms/components/swipe-to-confirm.md) | Payments, transfers, and similar actions on phones |
| [Button](/llms/components/button.md) | Standard reversible actions |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Hold to confirm. Release early to cancel |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### HoldButton

Extends: `Omit<React.ComponentProps<'button'>, 'onClick'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `duration?` | `number` | `1000` | Hold duration (ms) |
| `onConfirm?` | `() => void` | — | Fired when the hold completes |
| `holdingLabel?` | `React.ReactNode` | — | Label shown while holding |
| `confirmedLabel?` | `React.ReactNode` | `'已确认'` | Brief label shown after completion |
| `variant?` | `HoldButtonVariant` | `'danger'` | — |
| `size?` | `HoldButtonSize` | `'md'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-holding` | Present while holding to charge confirmation |
| `data-confirmed` | Present once confirmation triggers |

### CSS Variables

- `--glaze-dur-fast`

## Source Code

```tsx
import * as React from 'react'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export type HoldButtonVariant = 'primary' | 'danger' | 'secondary'
export type HoldButtonSize = 'sm' | 'md' | 'lg'

export interface HoldButtonProps extends Omit<React.ComponentProps<'button'>, 'onClick'> {
  /** Hold duration (ms) */
  duration?: number
  /** Fired when the hold completes */
  onConfirm?: () => void
  /** Label shown while holding */
  holdingLabel?: React.ReactNode
  /** Brief label shown after completion */
  confirmedLabel?: React.ReactNode
  variant?: HoldButtonVariant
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
  holdingLabel,
  confirmedLabel = '已确认',
  variant = 'danger',
  size = 'md',
  disabled,
  className,
  children = '长按确认',
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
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

  const activeContent = confirmed ? (
    <>
      <Check size={15} weight="bold" />
      <span>{confirmedLabel}</span>
    </>
  ) : holding && holdingLabel ? (
    holdingLabel
  ) : (
    children
  )

  return (
    <button
      type="button"
      data-slot="hold-button"
      data-holding={holding ? '' : undefined}
      data-confirmed={confirmed ? '' : undefined}
      data-variant={variant}
      disabled={disabled}
      onPointerDown={(e) => {
        if (e.button === 0) startHold()
        onPointerDown?.(e)
      }}
      onPointerUp={(e) => {
        cancelHold()
        onPointerUp?.(e)
      }}
      onPointerLeave={(e) => {
        cancelHold()
        onPointerLeave?.(e)
      }}
      onPointerCancel={(e) => {
        cancelHold()
        onPointerCancel?.(e)
      }}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault()
          startHold()
        }
        onKeyDown?.(e)
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          cancelHold()
        }
        onKeyUp?.(e)
      }}
      className={cn(
        'relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full font-medium whitespace-nowrap select-none outline-none',
        PRESS_CLASS,
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-45',
        SIZE_CLASSES[size],
        BASE_VARIANT[variant],
        className,
      )}
      {...props}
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
```
