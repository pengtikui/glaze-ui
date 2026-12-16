# StatusPill (状态标签)

> 正常、注意、异常、信息、停用 5 种状态的胶囊标签。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/status-pill
```

- **Registry JSON**: `/r/status-pill.json`
- **Import Path**: `@/components/ui/status-pill`
- **Exports**: `StatusPill`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## API Reference

### StatusPill

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `Status` | — | — |
| `showDot?` | `boolean` | `true` | 文字前的圆点 |
| `size?` | `'sm' \| 'md'` | `'md'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-status` | 当前状态（normal | warning | error | info | disabled） |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { SEMANTIC_TOKENS, type Status } from '@/lib/tokens'

export interface StatusPillProps extends React.ComponentProps<'span'> {
  status: Status
  /** 文字前的圆点 */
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

/** 状态胶囊。不传 children 时显示该状态的默认文字（正常、注意、异常、进行中、已停用）。 */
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
