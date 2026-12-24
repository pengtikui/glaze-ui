# AiConfirmation

> Human-in-the-loop approval prompt before an agent runs sensitive actions.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-confirmation
```

- **Registry JSON**: `/r/ai-confirmation.json`
- **Import Path**: `@/components/ui/ai-confirmation`
- **Exports**: `AiConfirmation`, `AiConfirmationHeader`, `AiConfirmationTitle`, `AiConfirmationDescription`, `AiConfirmationCommand`, `AiConfirmationDetails`, `AiConfirmationDetail`, `AiConfirmationActions`, `AiConfirmationApprove`, `AiConfirmationApproveAlways`, `AiConfirmationReject`, `AiConfirmationResult`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Human-in-the-loop approval card inside chat for approving or rejecting writes, commands, or external actions

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiDiffReview](/llms/components/ai-diff-review.md) | Code or file patches requiring line-level diff inspection and per-file accept/reject |
| [AiClarifyingQuestion](/llms/components/ai-clarifying-question.md) | Collecting missing choices or context rather than approve/reject |
| [AlertDialog](/llms/components/alert-dialog.md) | Standard page-level delete confirmation modal outside chat |

## API Reference

### AiConfirmation

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `AiConfirmationState` | `'requested'` | — |
| `risk?` | `AiConfirmationRisk` | `'medium'` | — |
| `expiresIn?` | `string` | — | Approval expiry hint, e.g. `Times out in 5 min` |

### AiConfirmationHeader

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | Replaces the shield icon on the left |

### AiConfirmationTitle

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiConfirmationDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### AiConfirmationCommand

Extends: `React.ComponentProps<'pre'>`

Inherits standard Base UI / HTML element props.

### AiConfirmationDetails

Extends: `React.ComponentProps<'dl'>`

Inherits standard Base UI / HTML element props.

### AiConfirmationDetail

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | — |
| `mono?` | `boolean` | `false` | — |

### AiConfirmationActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiConfirmationApprove

Inherits standard Base UI / HTML element props.

### AiConfirmationApproveAlways

Inherits standard Base UI / HTML element props.

### AiConfirmationReject

Inherits standard Base UI / HTML element props.

### AiConfirmationResult

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiConfirmationContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `state` | `AiConfirmationState` | Yes |
| `risk` | `AiConfirmationRisk` | Yes |
| `hue` | `Hue` | Yes |
| `expiresIn` | `string` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-state` | Approval state (requested | approved | rejected) |
| `data-risk` | Action risk level (low | medium | high) |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Check, ShieldCheck, ShieldWarning, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type AiConfirmationState = 'requested' | 'approved' | 'rejected'
export type AiConfirmationRisk = 'low' | 'medium' | 'high'

export interface AiConfirmationProps extends React.ComponentProps<'div'> {
  state?: AiConfirmationState
  risk?: AiConfirmationRisk
  /** Approval expiry hint, e.g. `Times out in 5 min` */
  expiresIn?: string
}

const RISK_HUE: Record<AiConfirmationRisk, Hue> = {
  low: 'sky',
  medium: 'peach',
  high: 'coral',
}

const RISK_LABEL: Record<AiConfirmationRisk, string> = {
  low: '低风险',
  medium: '中风险',
  high: '高风险',
}

const SURFACE: Record<Hue, string> = {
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

interface AiConfirmationContextValue {
  state: AiConfirmationState
  risk: AiConfirmationRisk
  hue: Hue
  expiresIn?: string
}

const AiConfirmationContext = React.createContext<AiConfirmationContextValue>({
  state: 'requested',
  risk: 'medium',
  hue: 'peach',
})

export function AiConfirmation({
  state = 'requested',
  risk = 'medium',
  expiresIn,
  className,
  ...props
}: AiConfirmationProps) {
  const hue: Hue = state === 'approved' ? 'mint' : state === 'rejected' ? 'rose' : RISK_HUE[risk]
  const value = React.useMemo(() => ({ state, risk, hue, expiresIn }), [state, risk, hue, expiresIn])

  return (
    <AiConfirmationContext.Provider value={value}>
      <div
        data-slot="ai-confirmation"
        data-state={state}
        data-risk={risk}
        className={cn('flex w-full flex-col gap-3 rounded-inner p-4', SURFACE[hue], className)}
        {...props}
      />
    </AiConfirmationContext.Provider>
  )
}

export interface AiConfirmationHeaderProps extends React.ComponentProps<'div'> {
  /** Replaces the shield icon on the left */
  icon?: React.ReactNode
}

/** Icon, title area and status tag on the right; put AiConfirmationTitle and AiConfirmationDescription in children. */
export function AiConfirmationHeader({
  icon,
  className,
  children,
  ...props
}: AiConfirmationHeaderProps) {
  const { state, hue, expiresIn } = React.useContext(AiConfirmationContext)
  const palette = HUE_PALETTES[hue]

  return (
    <div
      data-slot="ai-confirmation-header"
      className={cn('flex flex-wrap items-start justify-between gap-2', className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span
          className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-icon"
          style={{ backgroundColor: palette[100], color: palette[700] }}
        >
          {icon ??
            (state === 'approved' ? (
              <ShieldCheck size={17} weight="duotone" />
            ) : (
              <ShieldWarning size={17} weight="duotone" />
            ))}
        </span>
        <div className="min-w-0">{children}</div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {state === 'requested' && expiresIn && (
          <span
            className="font-glaze-mono text-xs font-medium tabular-nums"
            style={{ color: palette[700] }}
          >
            {expiresIn}
          </span>
        )}
        {state === 'approved' && <StatusPill status="normal" size="sm">已批准</StatusPill>}
        {state === 'rejected' && <StatusPill status="error" size="sm">已拒绝</StatusPill>}
        {state === 'requested' && <StatusPill status="warning" size="sm">等待确认</StatusPill>}
      </div>
    </div>
  )
}

/** Title, followed by the risk level tag. */
export function AiConfirmationTitle({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { risk, hue } = React.useContext(AiConfirmationContext)
  const palette = HUE_PALETTES[hue]

  return (
    <div
      data-slot="ai-confirmation-title"
      className={cn('flex flex-wrap items-center gap-2', className)}
      {...props}
    >
      <span className="font-glaze-display text-sm font-semibold">{children}</span>
      <span
        className="rounded-full px-2 py-0.5 text-xs font-medium"
        style={{ backgroundColor: palette[100], color: palette[700] }}
      >
        {RISK_LABEL[risk]}
      </span>
    </div>
  )
}

export function AiConfirmationDescription({
  className,
  style,
  ...props
}: React.ComponentProps<'p'>) {
  const { hue } = React.useContext(AiConfirmationContext)
  return (
    <p
      data-slot="ai-confirmation-description"
      className={cn('m-0 mt-0.5 text-xs leading-relaxed', className)}
      style={{ color: HUE_PALETTES[hue][700], ...style }}
      {...props}
    />
  )
}

/** Preview of the command or tool call to run. */
export function AiConfirmationCommand({
  className,
  children,
  ...props
}: React.ComponentProps<'pre'>) {
  return (
    <pre
      data-slot="ai-confirmation-command"
      className={cn(
        'm-0 overflow-x-auto whitespace-pre-wrap break-words rounded-item glaze-glass-85 px-3 py-2 font-glaze-mono text-xs leading-relaxed text-glaze-n900',
        className,
      )}
      {...props}
    >
      <code>{children}</code>
    </pre>
  )
}

/** Semantic key-value parameter list (e.g. tool name, scope, amount). */
export function AiConfirmationDetails({ className, ...props }: React.ComponentProps<'dl'>) {
  return (
    <dl
      data-slot="ai-confirmation-details"
      className={cn(
        'm-0 grid grid-cols-1 gap-x-4 gap-y-1.5 rounded-item glaze-glass-85 px-3 py-2.5 text-xs sm:grid-cols-2',
        className,
      )}
      {...props}
    />
  )
}

export interface AiConfirmationDetailProps extends React.ComponentProps<'div'> {
  label: React.ReactNode
  mono?: boolean
}

export function AiConfirmationDetail({
  label,
  mono = false,
  className,
  children,
  ...props
}: AiConfirmationDetailProps) {
  return (
    <div
      data-slot="ai-confirmation-detail"
      className={cn('flex min-w-0 items-baseline justify-between gap-2', className)}
      {...props}
    >
      <dt className="shrink-0 font-medium text-glaze-n600">{label}</dt>
      <dd
        className={cn(
          'm-0 truncate text-right font-semibold text-glaze-n900',
          mono && 'font-glaze-mono',
        )}
      >
        {children}
      </dd>
    </div>
  )
}

/** Approve / reject button area, shown only when state is requested. */
export function AiConfirmationActions({ className, ...props }: React.ComponentProps<'div'>) {
  const { state } = React.useContext(AiConfirmationContext)
  if (state !== 'requested') return null
  return (
    <div
      data-slot="ai-confirmation-actions"
      className={cn('flex flex-wrap items-center justify-end gap-2', className)}
      {...props}
    />
  )
}

export function AiConfirmationApprove({ children = '批准', ...props }: ButtonProps) {
  const { risk } = React.useContext(AiConfirmationContext)
  return (
    <Button
      data-slot="ai-confirmation-approve"
      size="sm"
      variant={risk === 'high' ? 'dark-on-coral' : 'primary'}
      {...props}
    >
      <Check size={14} weight="bold" />
      <span>{children}</span>
    </Button>
  )
}

/** "Always allow" button (Chinese label by default); hidden automatically when risk="high" so high-risk actions can't be silently allowed. */
export function AiConfirmationApproveAlways({
  children = '始终允许',
  ...props
}: ButtonProps) {
  const { risk } = React.useContext(AiConfirmationContext)
  if (risk === 'high') return null
  return (
    <Button data-slot="ai-confirmation-approve-always" size="sm" variant="secondary" {...props}>
      <span>{children}</span>
    </Button>
  )
}

export function AiConfirmationReject({ children = '拒绝', ...props }: ButtonProps) {
  return (
    <Button data-slot="ai-confirmation-reject" size="sm" variant="secondary" {...props}>
      <X size={14} weight="bold" />
      <span>{children}</span>
    </Button>
  )
}

/** Static result row shown in place after approval or rejection. */
export function AiConfirmationResult({
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const { state, hue } = React.useContext(AiConfirmationContext)
  if (state === 'requested') return null
  const palette = HUE_PALETTES[hue]

  return (
    <div
      data-slot="ai-confirmation-result"
      role="status"
      className={cn('flex items-center gap-2 text-xs font-medium', className)}
      style={{ color: palette[700], ...style }}
      {...props}
    >
      {children ?? (state === 'approved' ? '已批准执行' : '已拒绝此操作')}
    </div>
  )
}
```
