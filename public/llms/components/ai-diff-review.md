# AiDiffReview

> Review and accept or reject AI-generated code patches hunk by hunk.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-diff-review
```

- **Registry JSON**: `/r/ai-diff-review.json`
- **Import Path**: `@/components/ui/ai-diff-review`
- **Exports**: `AiDiffReview`, `AiDiffReviewHeader`, `AiDiffReviewHunk`, `AiDiffReviewActions`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/status-pill`, `@glaze/style`

## When to Use & Alternatives

- Line-by-line additions/deletions across multi-file coding agent edits with per-file or global accept/reject

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiCodeBlock](/llms/components/ai-code-block.md) | Read-only code snippets or terminal output without before/after diff review |
| [AiConfirmation](/llms/components/ai-confirmation.md) | Approving shell commands or API calls rather than file patches |

## API Reference

### AiDiffReview

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filePath` | `string` | — | Path of the changed file |
| `additions?` | `number` | — | Number of added lines |
| `deletions?` | `number` | — | Number of removed lines |

### AiDiffReviewHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewHunk

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `header?` | `React.ReactNode` | — | Hunk header or change note, e.g. `@@ -24,6 +24,9 @@` |
| `diff` | `string` | — | Code text in unified diff format (lines start with `+` / `-`) |
| `decision?` | `AiDiffDecision` | — | Current review state (controlled) |
| `defaultDecision?` | `AiDiffDecision` | `'pending'` | — |
| `onDecisionChange?` | `(decision: AiDiffDecision) => void` | — | — |

### AiDiffReviewActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiDiffReviewContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `filePath` | `string` | Yes |
| `additions` | `number` | No |
| `deletions` | `number` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-decision` | Hunk review decision (pending | accepted | rejected) |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Check, FileCode, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'

export type AiDiffDecision = 'pending' | 'accepted' | 'rejected'

export interface AiDiffReviewProps extends React.ComponentProps<'div'> {
  /** Path of the changed file */
  filePath: string
  /** Number of added lines */
  additions?: number
  /** Number of removed lines */
  deletions?: number
}

interface AiDiffReviewContextValue {
  filePath: string
  additions?: number
  deletions?: number
}

const AiDiffReviewContext = React.createContext<AiDiffReviewContextValue>({ filePath: '' })

export function AiDiffReview({
  filePath,
  additions,
  deletions,
  className,
  ...props
}: AiDiffReviewProps) {
  const ctx = React.useMemo(
    () => ({ filePath, additions, deletions }),
    [filePath, additions, deletions],
  )

  return (
    <AiDiffReviewContext.Provider value={ctx}>
      <div
        data-slot="ai-diff-review"
        className={cn(
          'flex w-full flex-col overflow-hidden rounded-inner bg-glaze-n25 text-glaze-n900',
          className,
        )}
        {...props}
      />
    </AiDiffReviewContext.Provider>
  )
}

export function AiDiffReviewHeader({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const { filePath, additions, deletions } = React.useContext(AiDiffReviewContext)

  return (
    <div
      data-slot="ai-diff-review-header"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-b border-glaze-n100 px-4 py-2.5',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <FileCode size={15} weight="duotone" className="shrink-0 text-glaze-periwinkle-700" />
        <span className="truncate font-glaze-mono text-[13px] font-semibold">{filePath}</span>
        {(additions !== undefined || deletions !== undefined) && (
          <span className="inline-flex items-center gap-1.5 font-glaze-mono text-[12px] font-semibold tabular-nums">
            {additions !== undefined && <span className="text-glaze-mint-700">+{additions}</span>}
            {deletions !== undefined && <span className="text-glaze-coral-700">-{deletions}</span>}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export interface AiDiffReviewHunkProps extends React.ComponentProps<'div'> {
  /** Hunk header or change note, e.g. `@@ -24,6 +24,9 @@` */
  header?: React.ReactNode
  /** Code text in unified diff format (lines start with `+` / `-`) */
  diff: string
  /** Current review state (controlled) */
  decision?: AiDiffDecision
  defaultDecision?: AiDiffDecision
  onDecisionChange?: (decision: AiDiffDecision) => void
}

export function AiDiffReviewHunk({
  header,
  diff,
  decision: controlledDecision,
  defaultDecision = 'pending',
  onDecisionChange,
  className,
  ...props
}: AiDiffReviewHunkProps) {
  const [uncontrolled, setUncontrolled] = React.useState<AiDiffDecision>(defaultDecision)
  const decision = controlledDecision !== undefined ? controlledDecision : uncontrolled

  const setDecision = (next: AiDiffDecision) => {
    if (controlledDecision === undefined) setUncontrolled(next)
    onDecisionChange?.(next)
  }

  const lines = React.useMemo(() => diff.replace(/\n$/, '').split('\n'), [diff])

  return (
    <div
      data-slot="ai-diff-review-hunk"
      data-decision={decision}
      className={cn('flex flex-col border-b border-glaze-n100 last:border-b-0', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-glaze-n50/70 px-4 py-2">
        <span className="truncate font-glaze-mono text-[12px] text-glaze-n600">
          {header ?? '变更区块'}
        </span>

        {decision === 'pending' ? (
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setDecision('rejected')}
              className="h-7 px-2.5"
            >
              <X size={13} weight="bold" />
              <span>拒绝</span>
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => setDecision('accepted')}
              className="h-7 px-2.5"
            >
              <Check size={13} weight="bold" />
              <span>采纳</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <StatusPill status={decision === 'accepted' ? 'normal' : 'error'} size="sm">
              {decision === 'accepted' ? '已采纳' : '已拒绝'}
            </StatusPill>
            <button
              type="button"
              onClick={() => setDecision('pending')}
              className="cursor-pointer rounded-full px-2 py-0.5 text-[12px] font-semibold text-glaze-n600 hover:bg-glaze-n100 hover:text-glaze-n900"
            >
              撤销
            </button>
          </div>
        )}
      </div>

      {decision === 'pending' && (
        <div className="overflow-x-auto bg-glaze-n0 px-3 py-2.5 font-glaze-mono text-[12px] leading-[1.6]">
          {lines.map((line, idx) => {
            const isAdd = line.startsWith('+') && !line.startsWith('+++')
            const isDel = line.startsWith('-') && !line.startsWith('---')
            return (
              <div
                key={idx}
                className={cn(
                  'rounded-[6px] px-2 whitespace-pre',
                  isAdd && 'bg-glaze-mint-100 text-glaze-mint-900',
                  isDel && 'bg-glaze-coral-100 text-glaze-coral-700',
                )}
              >
                {line || ' '}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function AiDiffReviewActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-diff-review-actions"
      className={cn('flex flex-wrap items-center justify-end gap-2 px-4 py-2.5', className)}
      {...props}
    />
  )
}
```
