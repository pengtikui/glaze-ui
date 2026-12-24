# AiGuardrail

> Policy block alert, prompt injection warning, and monospace PII redaction.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-guardrail
```

- **Registry JSON**: `/r/ai-guardrail.json`
- **Import Path**: `@/components/ui/ai-guardrail`
- **Exports**: `AiGuardrail`, `AiGuardrailHeader`, `AiGuardrailTitle`, `AiGuardrailDescription`, `AiGuardrailExcerpt`, `AiGuardrailActions`, `AiRedactedText`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/controllable`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Surface content-safety, PII redaction, permission-block, or compliance check results on inputs and outputs

| Alternative | When to Choose It Instead |
| --- | --- |
| [Alert](/llms/components/alert.md) | General business notices or system warning banners |

## API Reference

### AiGuardrail

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `AiGuardrailKind` | `'policy'` | Interception type: policy blocked by a rule, injection prompt injection alert, pii privacy redaction |

### AiGuardrailHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiGuardrailTitle

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiGuardrailDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### AiGuardrailExcerpt

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiGuardrailActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiRedactedText

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `string` | `'敏感信息'` | Redaction category label, e.g. phone number, ID number, secret key |
| `revealable?` | `boolean` | `false` | Allows clicking to reveal the original text temporarily |
| `revealed?` | `boolean` | — | Whether the original text is shown (controlled) |
| `defaultRevealed?` | `boolean` | `false` | Whether it is shown at first (uncontrolled) |
| `onRevealedChange?` | `(revealed: boolean, eventDetails: AiRedactedTextChangeEventDetails) => void` | — | Called when the text is shown or covered again |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | Interception type (policy | injection | pii) |
| `data-revealed` | Present when redacted text is temporarily revealed |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Eye, EyeSlash, ShieldSlash, ShieldWarning } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type AiGuardrailKind = 'policy' | 'injection' | 'pii'

export interface AiGuardrailProps extends React.ComponentProps<'div'> {
  /** Interception type: policy blocked by a rule, injection prompt injection alert, pii privacy redaction */
  kind?: AiGuardrailKind
}

const KIND_META: Record<AiGuardrailKind, { hue: Hue; badge: string; status: 'error' | 'warning' }> = {
  policy: { hue: 'coral', badge: '策略拦截', status: 'error' },
  injection: { hue: 'rose', badge: '注入告警', status: 'error' },
  pii: { hue: 'peach', badge: '已脱敏', status: 'warning' },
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

const AiGuardrailContext = React.createContext<AiGuardrailKind>('policy')

export function AiGuardrail({ kind = 'policy', className, ...props }: AiGuardrailProps) {
  const meta = KIND_META[kind]
  return (
    <AiGuardrailContext.Provider value={kind}>
      <div
        data-slot="ai-guardrail"
        data-kind={kind}
        role="alert"
        className={cn('flex w-full flex-col gap-2.5 rounded-inner p-4', SURFACE[meta.hue], className)}
        {...props}
      />
    </AiGuardrailContext.Provider>
  )
}

export function AiGuardrailHeader({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const kind = React.useContext(AiGuardrailContext)
  const meta = KIND_META[kind]
  const palette = HUE_PALETTES[meta.hue]

  return (
    <div
      data-slot="ai-guardrail-header"
      className={cn('flex flex-wrap items-start justify-between gap-2', className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span
          className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-icon"
          style={{ backgroundColor: palette[100], color: palette[700] }}
        >
          {kind === 'policy' ? (
            <ShieldSlash size={17} weight="duotone" />
          ) : (
            <ShieldWarning size={17} weight="duotone" />
          )}
        </span>
        <div className="min-w-0">{children}</div>
      </div>
      <StatusPill status={meta.status} size="sm">
        {meta.badge}
      </StatusPill>
    </div>
  )
}

export function AiGuardrailTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-guardrail-title"
      className={cn('font-glaze-display text-sm font-semibold', className)}
      {...props}
    />
  )
}

export function AiGuardrailDescription({
  className,
  style,
  ...props
}: React.ComponentProps<'p'>) {
  const kind = React.useContext(AiGuardrailContext)
  const palette = HUE_PALETTES[KIND_META[kind].hue]
  return (
    <p
      data-slot="ai-guardrail-description"
      className={cn('m-0 mt-0.5 text-xs leading-relaxed', className)}
      style={{ color: palette[700], ...style }}
      {...props}
    />
  )
}

/** Shows the original snippet that was blocked or triggered the rule. */
export function AiGuardrailExcerpt({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-guardrail-excerpt"
      className={cn(
        'rounded-item glaze-glass-85 px-3 py-2 font-glaze-mono text-xs leading-relaxed text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export function AiGuardrailActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-guardrail-actions"
      className={cn('flex flex-wrap items-center justify-end gap-2', className)}
      {...props}
    />
  )
}

export type AiRedactedTextChangeEventDetails = ChangeEventDetails<'trigger-press'>

export interface AiRedactedTextProps extends React.ComponentProps<'span'> {
  /** Redaction category label, e.g. phone number, ID number, secret key */
  label?: string
  /** Allows clicking to reveal the original text temporarily */
  revealable?: boolean
  /** Whether the original text is shown (controlled) */
  revealed?: boolean
  /** Whether it is shown at first (uncontrolled) */
  defaultRevealed?: boolean
  /** Called when the text is shown or covered again */
  onRevealedChange?: (revealed: boolean, eventDetails: AiRedactedTextChangeEventDetails) => void
}

/** Monospace PII redaction mask; toggling visibility doesn't reflow the paragraph. */
export function AiRedactedText({
  label = '敏感信息',
  revealable = false,
  revealed: controlledRevealed,
  defaultRevealed = false,
  onRevealedChange,
  className,
  children,
  ...props
}: AiRedactedTextProps) {
  const [revealed, setRevealed] = useControllableState(
    controlledRevealed,
    defaultRevealed,
    onRevealedChange,
  )

  return (
    <span
      data-slot="ai-redacted-text"
      data-revealed={revealed ? '' : undefined}
      className={cn(
        'relative inline-flex items-center gap-1 rounded-[6px] px-1.5 py-0.5 align-baseline font-glaze-mono text-xs font-medium',
        revealed
          ? 'bg-glaze-peach-100 text-glaze-peach-900'
          : 'bg-glaze-n100 text-glaze-n700',
        className,
      )}
      {...props}
    >
      <span className={cn(!revealed && 'select-none blur-[4px]')}>{children}</span>
      {!revealed && (
        <span
          aria-label={`已脱敏：${label}`}
          className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[6px] bg-glaze-n100/90 text-2xs font-medium text-glaze-n700"
        >
          [{label}]
        </span>
      )}
      {revealable && (
        <button
          type="button"
          aria-label={revealed ? '重新遮蔽' : '临时查看'}
          onClick={(event) =>
            setRevealed(!revealed, createChangeEventDetails('trigger-press', event))
          }
          className="relative z-10 inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-glaze-n600 hover:text-glaze-n900"
        >
          {revealed ? <EyeSlash size={11} weight="bold" /> : <Eye size={11} weight="bold" />}
        </button>
      )}
    </span>
  )
}
```
