# StatusPill

> Pill badge for 5 semantic states: normal, warning, error, info, and disabled.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/status-pill
```

- **Registry JSON**: `/r/status-pill.json`
- **Import Path**: `@/components/ui/status-pill`
- **Exports**: `StatusPill`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Represent 5 fixed semantic states: normal, warning, error, info, and inactive
- Inline semantic status badge for list rows, table status columns, or card headers

| Alternative | When to Choose It Instead |
| --- | --- |
| [HueTag](/llms/components/hue-tag.md) | Categories, tags, or brand themes without alert/success semantics |
| [StatusDot](/llms/components/status-dot.md) | Compact spaces where a single dot indicates online or alert state |
| [CountBadge](/llms/components/count-badge.md) | Displaying numeric counters or unread counts only |

## API Reference

### StatusPill

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `Status` | — | — |
| `showDot?` | `boolean` | `true` | Dot before the text |
| `size?` | `'sm' \| 'md'` | `'md'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-status` | Current status (normal | warning | error | info | disabled) |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { SEMANTIC_TOKENS, type Status } from '@/lib/tokens'

export interface StatusPillProps extends React.ComponentProps<'span'> {
  status: Status
  /** Dot before the text */
  showDot?: boolean
  size?: 'sm' | 'md'
}

const STATUS_CLASSES: Record<Status, { pill: string; dot: string }> = {
  normal: { pill: 'bg-glaze-mint-100 text-glaze-mint-700', dot: 'bg-glaze-mint-500' },
  warning: { pill: 'bg-glaze-peach-100 text-glaze-peach-700', dot: 'bg-glaze-peach-500' },
  error: { pill: 'bg-glaze-coral-100 text-glaze-coral-700', dot: 'bg-glaze-coral-500' },
  info: { pill: 'bg-glaze-sky-100 text-glaze-sky-700', dot: 'bg-glaze-sky-500' },
  disabled: { pill: 'bg-glaze-n50 text-glaze-n700', dot: 'bg-glaze-n300' },
}

/** Status pill. Shows the status's default label when children is omitted (Chinese labels for normal, warning, error, in progress, disabled). */
export function StatusPill({
  status,
  showDot = true,
  size = 'md',
  className,
  children,
  ...props
}: StatusPillProps) {
  const classes = STATUS_CLASSES[status]
  return (
    <span
      data-slot="status-pill"
      data-status={status}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold whitespace-nowrap select-none',
        size === 'sm' ? 'px-2.5 py-0.5 text-[12px] leading-4' : 'px-3 py-1 text-[12px] leading-4',
        classes.pill,
        className,
      )}
      {...props}
    >
      {showDot && (
        <span
          data-slot="status-pill-dot"
          className={cn('h-1.5 w-1.5 shrink-0 rounded-full', classes.dot)}
        />
      )}
      {children ?? SEMANTIC_TOKENS[status].label}
    </span>
  )
}
```
