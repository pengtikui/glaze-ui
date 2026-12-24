# Alert

> Inline status banner supporting 5 semantic states and action buttons.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/alert
```

- **Registry JSON**: `/r/alert.json`
- **Import Path**: `@/components/ui/alert`
- **Exports**: `Alert`, `AlertIcon`, `AlertContent`, `AlertTitle`, `AlertDescription`, `AlertAction`, `AlertClose`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Persistent banners for system notices, quota warnings, validation summaries, or upgrade prompts

| Alternative | When to Choose It Instead |
| --- | --- |
| [Toast](/llms/components/toast.md) | Brief floating action feedback that does not occupy layout space |
| [StatusPill](/llms/components/status-pill.md) | Compact inline one-word status badge |
| [EmptyState](/llms/components/empty-state.md) | Full-area placeholder when no data exists |

## API Reference

### Alert

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | `'info'` | Semantic status; sets the default color and icon |
| `hue?` | `Hue` | — | Overrides the default color |
| `variant?` | `AlertVariant` | `'soft'` | Surface strength: soft light pastel background, tinted slightly deeper pastel background |

### AlertIcon

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### AlertContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AlertTitle

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AlertDescription

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AlertAction

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AlertClose

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AlertContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `status` | `Status` | Yes |
| `hue` | `Hue` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-status` | Semantic status (normal | warning | error | info | disabled) |
| `data-variant` | Surface intensity (soft | tinted) |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { CheckCircle, Info, MinusCircle, Warning, X, XCircle } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_PALETTES, type Hue, type Status } from '@/lib/tokens'

export type AlertVariant = 'soft' | 'tinted'

export interface AlertProps extends React.ComponentProps<'div'> {
  /** Semantic status; sets the default color and icon */
  status?: Status
  /** Overrides the default color */
  hue?: Hue
  /** Surface strength: soft light pastel background, tinted slightly deeper pastel background */
  variant?: AlertVariant
}

const STATUS_TO_HUE: Record<Exclude<Status, 'disabled'>, Hue> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

const SOFT_SURFACE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-50 text-glaze-sky-900',
  mint: 'bg-glaze-mint-50 text-glaze-mint-900',
  peach: 'bg-glaze-peach-50 text-glaze-peach-900',
  lilac: 'bg-glaze-lilac-50 text-glaze-lilac-900',
  rose: 'bg-glaze-rose-50 text-glaze-rose-900',
  lemon: 'bg-glaze-lemon-50 text-glaze-lemon-900',
  aqua: 'bg-glaze-aqua-50 text-glaze-aqua-900',
  periwinkle: 'bg-glaze-periwinkle-50 text-glaze-periwinkle-900',
  accent: 'bg-glaze-accent-50 text-glaze-accent-900',
  coral: 'bg-glaze-coral-50 text-glaze-coral-900',
}

const TINTED_SURFACE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-900',
  mint: 'bg-glaze-mint-100 text-glaze-mint-900',
  peach: 'bg-glaze-peach-100 text-glaze-peach-900',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-900',
  rose: 'bg-glaze-rose-100 text-glaze-rose-900',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-900',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-900',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900',
  accent: 'bg-glaze-accent-100 text-glaze-accent-900',
  coral: 'bg-glaze-coral-100 text-glaze-coral-900',
}

interface AlertContextValue {
  status: Status
  hue?: Hue
}

const AlertContext = React.createContext<AlertContextValue>({
  status: 'info',
  hue: 'sky',
})

export function Alert({
  status = 'info',
  hue,
  variant = 'soft',
  className,
  ...props
}: AlertProps) {
  const resolvedHue = hue ?? (status === 'disabled' ? undefined : STATUS_TO_HUE[status])
  const value = React.useMemo(() => ({ status, hue: resolvedHue }), [status, resolvedHue])

  return (
    <AlertContext.Provider value={value}>
      <div
        data-slot="alert"
        data-status={status}
        data-variant={variant}
        role="alert"
        className={cn(
          'flex w-full items-start gap-3 rounded-inner px-4 py-3.5 text-sm',
          resolvedHue
            ? variant === 'tinted'
              ? TINTED_SURFACE[resolvedHue]
              : SOFT_SURFACE[resolvedHue]
            : variant === 'tinted'
              ? 'bg-glaze-n100 text-glaze-n900'
              : 'bg-glaze-n50 text-glaze-n900',
          className,
        )}
        {...props}
      />
    </AlertContext.Provider>
  )
}

function defaultStatusIcon(status: Status) {
  switch (status) {
    case 'normal':
      return <CheckCircle size={18} weight="duotone" />
    case 'warning':
      return <Warning size={18} weight="duotone" />
    case 'error':
      return <XCircle size={18} weight="duotone" />
    case 'disabled':
      return <MinusCircle size={18} weight="duotone" />
    default:
      return <Info size={18} weight="duotone" />
  }
}

export function AlertIcon({ className, style, children, ...props }: React.ComponentProps<'span'>) {
  const { status, hue } = React.useContext(AlertContext)
  return (
    <span
      data-slot="alert-icon"
      aria-hidden="true"
      className={cn(
        'mt-0.5 inline-flex shrink-0 items-center justify-center',
        !hue && 'text-glaze-n600',
        className,
      )}
      style={hue ? { color: HUE_PALETTES[hue][700], ...style } : style}
      {...props}
    >
      {children ?? defaultStatusIcon(status)}
    </span>
  )
}

export function AlertContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-content"
      className={cn('flex min-w-0 flex-1 flex-col gap-0.5', className)}
      {...props}
    />
  )
}

export function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn('font-glaze-display text-sm font-semibold', className)}
      {...props}
    />
  )
}

export function AlertDescription({ className, style, ...props }: React.ComponentProps<'div'>) {
  const { hue } = React.useContext(AlertContext)
  return (
    <div
      data-slot="alert-description"
      className={cn('text-sm leading-relaxed', !hue && 'text-glaze-n700', className)}
      style={hue ? { color: HUE_PALETTES[hue][700], ...style } : style}
      {...props}
    />
  )
}

export function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-action"
      className={cn('ml-auto flex shrink-0 items-center gap-1.5 self-center', className)}
      {...props}
    />
  )
}

export function AlertClose({
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { hue } = React.useContext(AlertContext)
  return (
    <button
      type="button"
      data-slot="alert-close"
      aria-label="关闭提示"
      className={cn(
        'glaze-hit-area ml-auto inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full opacity-70 outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
        PRESS_CLASS,
        className,
      )}
      style={{ ...(hue && { color: HUE_PALETTES[hue][700] }), ...style }}
      {...props}
    >
      {children ?? <X size={15} weight="bold" />}
    </button>
  )
}
```
